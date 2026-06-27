from __future__ import annotations

from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile
import html


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "deliverables" / "多源信息核验助手-展示PPT.pptx"

CX = 12192000
CY = 6858000


def esc(value: str) -> str:
    return html.escape(value, quote=True)


def emu(px: int) -> int:
    return int(px * 9525)


def color(hex_value: str) -> str:
    return hex_value.replace("#", "").upper()


def text_runs(text: str, size: int = 24, bold: bool = False, fill: str = "1C2421") -> str:
    lines = text.split("\n")
    parts = []
    for line in lines:
        parts.append(
            f"""
            <a:p>
              <a:r>
                <a:rPr lang="zh-CN" sz="{size * 100}" b="{1 if bold else 0}">
                  <a:solidFill><a:srgbClr val="{color(fill)}"/></a:solidFill>
                  <a:latin typeface="Microsoft YaHei"/>
                  <a:ea typeface="Microsoft YaHei"/>
                </a:rPr>
                <a:t>{esc(line)}</a:t>
              </a:r>
              <a:endParaRPr lang="zh-CN" sz="{size * 100}"/>
            </a:p>
            """
        )
    return "".join(parts)


def shape(idx: int, x: int, y: int, w: int, h: int, fill: str, line: str = "D8D0C3", radius: bool = False) -> str:
    prst = "roundRect" if radius else "rect"
    return f"""
    <p:sp>
      <p:nvSpPr><p:cNvPr id="{idx}" name="shape-{idx}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
      <p:spPr>
        <a:xfrm><a:off x="{x}" y="{y}"/><a:ext cx="{w}" cy="{h}"/></a:xfrm>
        <a:prstGeom prst="{prst}"><a:avLst/></a:prstGeom>
        <a:solidFill><a:srgbClr val="{color(fill)}"/></a:solidFill>
        <a:ln w="9525"><a:solidFill><a:srgbClr val="{color(line)}"/></a:solidFill></a:ln>
      </p:spPr>
      <p:txBody><a:bodyPr/><a:lstStyle/><a:p/></p:txBody>
    </p:sp>
    """


def textbox(idx: int, x: int, y: int, w: int, h: int, text: str, size: int = 24, bold: bool = False, fill: str = "1C2421") -> str:
    return f"""
    <p:sp>
      <p:nvSpPr><p:cNvPr id="{idx}" name="text-{idx}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
      <p:spPr>
        <a:xfrm><a:off x="{x}" y="{y}"/><a:ext cx="{w}" cy="{h}"/></a:xfrm>
        <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
        <a:noFill/>
        <a:ln><a:noFill/></a:ln>
      </p:spPr>
      <p:txBody>
        <a:bodyPr wrap="square" lIns="0" tIns="0" rIns="0" bIns="0"/>
        <a:lstStyle/>
        {text_runs(text, size=size, bold=bold, fill=fill)}
      </p:txBody>
    </p:sp>
    """


def footer(slide_no: int) -> str:
    return textbox(900 + slide_no, emu(54), emu(686), emu(1160), emu(24), f"多源信息核验助手  |  Coding 测试任务 3  |  {slide_no:02d}", 9, False, "65706A")


def slide_xml(slide_no: int, title: str, kicker: str, body: list[str], accent: str = "116B5F", layout: str = "default") -> str:
    items = []
    sid = 20
    items.append(shape(2, 0, 0, CX, CY, "F4F1EC", "F4F1EC"))
    items.append(shape(3, emu(40), emu(38), emu(42), emu(14), accent, accent))
    items.append(textbox(4, emu(92), emu(30), emu(450), emu(30), kicker, 12, True, accent))
    items.append(textbox(5, emu(54), emu(74), emu(1080), emu(112), title, 33, True, "1C2421"))

    if layout == "cover":
        items.append(shape(6, emu(54), emu(252), emu(420), emu(250), "1C2421", "1C2421"))
        items.append(textbox(7, emu(82), emu(282), emu(360), emu(150), "断言抽取\n证据组织\n可信报告", 29, True, "FFFFFF"))
        items.append(textbox(8, emu(548), emu(254), emu(590), emu(220), "\n".join(body), 20, False, "1C2421"))
    elif layout == "flow":
        x = 64
        for index, item in enumerate(body):
            items.append(shape(sid, emu(x), emu(270), emu(224), emu(150), "FFFDF8", "D8D0C3", True))
            items.append(textbox(sid + 1, emu(x + 18), emu(294), emu(186), emu(96), item, 18, True, "1C2421"))
            if index < len(body) - 1:
                items.append(textbox(sid + 2, emu(x + 236), emu(322), emu(54), emu(40), "→", 26, True, accent))
            x += 286
            sid += 4
    elif layout == "matrix":
        x_positions = [64, 438, 812]
        for index, item in enumerate(body):
            items.append(shape(sid, emu(x_positions[index % 3]), emu(238 + (index // 3) * 170), emu(320), emu(126), "FFFDF8", "D8D0C3", True))
            items.append(textbox(sid + 1, emu(x_positions[index % 3] + 18), emu(256 + (index // 3) * 170), emu(280), emu(82), item, 16, False, "1C2421"))
            sid += 3
    elif layout == "score":
        labels = ["来源质量", "时效性", "语义相关性"]
        values = [86, 79, 91]
        for index, label in enumerate(labels):
            y = 246 + index * 94
            items.append(textbox(sid, emu(78), emu(y), emu(170), emu(34), label, 18, True, "1C2421"))
            items.append(shape(sid + 1, emu(268), emu(y + 6), emu(620), emu(20), "E8DFD2", "E8DFD2", True))
            items.append(shape(sid + 2, emu(268), emu(y + 6), emu(int(620 * values[index] / 100)), emu(20), accent, accent, True))
            items.append(textbox(sid + 3, emu(910), emu(y - 2), emu(90), emu(32), str(values[index]), 20, True, accent))
            sid += 5
        items.append(textbox(60, emu(78), emu(552), emu(950), emu(58), body[0], 18, False, "65706A"))
    else:
        y = 226
        for item in body:
            items.append(shape(sid, emu(72), emu(y + 8), emu(9), emu(9), accent, accent))
            items.append(textbox(sid + 1, emu(100), emu(y), emu(1040), emu(62), item, 18, False, "1C2421"))
            y += 82
            sid += 3

    items.append(footer(slide_no))
    return f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
       xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
       xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="{CX}" cy="{CY}"/><a:chOff x="0" y="0"/><a:chExt cx="{CX}" cy="{CY}"/></a:xfrm></p:grpSpPr>
      {''.join(items)}
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sld>"""


SLIDES = [
    ("把“事实是否可靠”拆到断言和证据层", "PROJECT THESIS", [
        "面向研究、新闻和报告文本的核验工作台",
        "输入一段文本，输出可解释、可追溯、可反馈的核验报告",
        "离线内置证据库保证 Demo 稳定，接口保留真实检索扩展"
    ], "116B5F", "cover"),
    ("为什么选择任务 3，而不是任务 1", "TASK CHOICE", [
        "任务 3 的输入输出闭环更清晰：文本 → 断言 → 证据 → 结论 → 报告",
        "更贴合中文信息处理：信息抽取、证据组织、可信度评估、解释生成",
        "比科研雷达更少依赖实时外部数据源，三天内更容易做出稳定 Demo",
        "展示亮点具体：冲突证据、断言评分、引用报告、用户反馈闭环"
    ], "B74F2A", "default"),
    ("系统流程用四步完成可追溯核验", "WORKFLOW", [
        "断言抽取\n定位待核验语句",
        "证据检索\n匹配多源材料",
        "质量评估\n计算可信度",
        "报告生成\n输出引用结论"
    ], "116B5F", "flow"),
    ("界面围绕核验员的工作台组织", "INTERACTION", [
        "左侧输入文本与场景，保证演示路径稳定",
        "中间展示断言列表、状态和三项评分",
        "右侧展开证据链，区分支持、反驳和谨慎证据",
        "底部生成报告，并同步用户反馈后的新评分"
    ], "2D5D90", "default"),
    ("结论不是一句话，而是一组可解释分数", "SCORING", [
        "评分机制同时考虑来源是否可靠、材料是否足够新、证据是否真正回答断言。绝对化表达会被标记为高风险。"
    ], "116B5F", "score"),
    ("内置证据库覆盖三类高频核验场景", "EVIDENCE BANK", [
        "AI 技术进展：识别“超过人类”“广泛采用”等过强断言",
        "论文结论转述：检查 RAG、微调等技术结论是否被夸大",
        "调研报告数据：核验比例、盈利、算力成本等商业判断",
        "每条证据包含来源类型、日期、摘要、质量分和引用占位",
        "后续可替换为搜索 API、论文库、新闻源和网页抓取"
    ], "B74F2A", "matrix"),
    ("用户反馈让核验过程可校正", "FEEDBACK LOOP", [
        "标记证据不相关：降低相关性和断言可信度",
        "提高证据权重：重新计算来源质量和总分",
        "报告生成后仍能同步更新，保留人机协作轨迹",
        "Agent 轨迹记录抽取、检索、评估、反馈和报告生成过程"
    ], "2D5D90", "default"),
    ("迭代过程从稳定交付倒推功能边界", "ITERATION", [
        "第一版计划：优先做任务 5，因前端展示风险最低",
        "重新权衡任务 1 和 3 后，选择更贴近 NLP 的任务 3",
        "实现取舍：先做离线高保真 Demo，再预留真实检索接口",
        "展示取舍：突出断言级核验和证据冲突，而非泛泛聊天问答"
    ], "116B5F", "default"),
    ("交付包支持本地一键演示和后续扩展", "DELIVERY", [
        "运行：python -m http.server 8000，访问 /app/",
        "代码：纯 HTML/CSS/JavaScript，无外部网络和包依赖",
        "材料：展示 PPT、运行说明、交付说明、Codex 交互轨迹",
        "扩展：真实检索、文件上传、来源去重、引用格式化、批量报告"
    ], "B74F2A", "default"),
]


def content_types(slide_count: int) -> str:
    overrides = [
        '<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>',
        '<Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>',
        '<Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>',
        '<Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>',
    ]
    for i in range(1, slide_count + 1):
        overrides.append(f'<Override PartName="/ppt/slides/slide{i}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>')
    return f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  {''.join(overrides)}
</Types>"""


def rels() -> str:
    return """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>"""


def presentation(slide_count: int) -> str:
    sld_ids = "".join([f'<p:sldId id="{255 + i}" r:id="rId{i}"/>' for i in range(1, slide_count + 1)])
    return f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
                xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
                xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId{slide_count + 1}"/></p:sldMasterIdLst>
  <p:sldIdLst>{sld_ids}</p:sldIdLst>
  <p:sldSz cx="{CX}" cy="{CY}" type="wide"/>
  <p:notesSz cx="6858000" cy="9144000"/>
  <p:defaultTextStyle/>
</p:presentation>"""


def presentation_rels(slide_count: int) -> str:
    entries = [f'<Relationship Id="rId{i}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide{i}.xml"/>' for i in range(1, slide_count + 1)]
    entries.append(f'<Relationship Id="rId{slide_count + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>')
    return f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  {''.join(entries)}
</Relationships>"""


def slide_master() -> str:
    return f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
             xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
             xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="{CX}" cy="{CY}"/><a:chOff x="0" y="0"/><a:chExt cx="{CX}" cy="{CY}"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld>
  <p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
  <p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst>
  <p:txStyles><p:titleStyle/><p:bodyStyle/><p:otherStyle/></p:txStyles>
</p:sldMaster>"""


def slide_master_rels() -> str:
    return """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>"""


def slide_layout() -> str:
    return f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
             xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
             xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1">
  <p:cSld name="Blank"><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="{CX}" cy="{CY}"/><a:chOff x="0" y="0"/><a:chExt cx="{CX}" cy="{CY}"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sldLayout>"""


def slide_layout_rels() -> str:
    return """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>"""


def theme() -> str:
    return """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Evidence Theme">
  <a:themeElements>
    <a:clrScheme name="Evidence"><a:dk1><a:srgbClr val="1C2421"/></a:dk1><a:lt1><a:srgbClr val="F4F1EC"/></a:lt1><a:dk2><a:srgbClr val="65706A"/></a:dk2><a:lt2><a:srgbClr val="FFFDF8"/></a:lt2><a:accent1><a:srgbClr val="116B5F"/></a:accent1><a:accent2><a:srgbClr val="B74F2A"/></a:accent2><a:accent3><a:srgbClr val="2D5D90"/></a:accent3><a:accent4><a:srgbClr val="9C6B1D"/></a:accent4><a:accent5><a:srgbClr val="23704D"/></a:accent5><a:accent6><a:srgbClr val="A43E3E"/></a:accent6><a:hlink><a:srgbClr val="2D5D90"/></a:hlink><a:folHlink><a:srgbClr val="65706A"/></a:folHlink></a:clrScheme>
    <a:fontScheme name="Evidence"><a:majorFont><a:latin typeface="Microsoft YaHei"/><a:ea typeface="Microsoft YaHei"/></a:majorFont><a:minorFont><a:latin typeface="Microsoft YaHei"/><a:ea typeface="Microsoft YaHei"/></a:minorFont></a:fontScheme>
    <a:fmtScheme name="Evidence"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst><a:lnStyleLst><a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme>
  </a:themeElements>
</a:theme>"""


def build() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    slide_count = len(SLIDES)
    with ZipFile(OUT, "w", ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml", content_types(slide_count))
        z.writestr("_rels/.rels", rels())
        z.writestr("ppt/presentation.xml", presentation(slide_count))
        z.writestr("ppt/_rels/presentation.xml.rels", presentation_rels(slide_count))
        z.writestr("ppt/slideMasters/slideMaster1.xml", slide_master())
        z.writestr("ppt/slideMasters/_rels/slideMaster1.xml.rels", slide_master_rels())
        z.writestr("ppt/slideLayouts/slideLayout1.xml", slide_layout())
        z.writestr("ppt/slideLayouts/_rels/slideLayout1.xml.rels", slide_layout_rels())
        z.writestr("ppt/theme/theme1.xml", theme())
        for index, (title, kicker, body, accent, layout) in enumerate(SLIDES, start=1):
            z.writestr(f"ppt/slides/slide{index}.xml", slide_xml(index, title, kicker, body, accent, layout))
    print(OUT)


if __name__ == "__main__":
    build()
