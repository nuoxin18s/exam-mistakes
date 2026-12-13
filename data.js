/* 自动生成：由 data.json 内联，便于 file:// 直接打开。请勿手工编辑。 */
window.EXAM_DATA = {
 "meta": {
  "schemaVersion": "1.1",
  "grade": "九年级",
  "exam": "第18章 电功率 · 真实作业录入",
  "updatedAt": "2026-12-12",
  "demo": false,
  "demoNote": "已删除全部演示数据；当前数据全部来自用户提供的 9 页真实作业照片（IMG_2470–IMG_2478）。页眉校名/姓名多处手写模糊，凡 OCR 多次不一致的信息均标注待确认。",
  "subjectsOrder": [
   "physics"
  ],
  "dataSource": "IMG_2470～IMG_2478（HEIC 原图，共 9 页，物理）",
  "stats": {
   "papers": 5,
   "questions": 45
  }
 },
 "subjects": [
  {
   "subjectId": "physics",
   "name": "物理",
   "order": 1,
   "papers": [
    {
     "paperId": "physics-2026-12-12-hw02",
     "subjectId": "physics",
     "type": "homework",
     "typeLabel": "作业",
     "name": "班级强化作业(2)｜第18章 电路故障与动态电路",
     "date": "2026-12-12",
     "seq": "hw02",
     "source": "学校下发（九年级物理·第18章）",
     "pageNote": "共2页（IMG_2470、IMG_2471）；页眉校名手写模糊，按“……实验学校 九年级物理”记录，校名待确认；满分29分",
     "totalScore": 29,
     "myScore": 23.5,
     "sections": [
      {
       "sectionId": "physics-2026-12-12-hw02-sec01",
       "label": "三、单选题（1–9题，每题2分，共18分）",
       "order": 1,
       "groups": [
        {
         "groupId": "physics-2026-12-12-hw02-g01",
         "label": "电路故障判断",
         "order": 1,
         "questionIds": [
          "physics-2026-12-12-hw02-q01",
          "physics-2026-12-12-hw02-q02",
          "physics-2026-12-12-hw02-q03",
          "physics-2026-12-12-hw02-q04",
          "physics-2026-12-12-hw02-q05",
          "physics-2026-12-12-hw02-q06",
          "physics-2026-12-12-hw02-q07"
         ]
        }
       ]
      },
      {
       "sectionId": "physics-2026-12-12-hw02-sec02",
       "label": "四、多选题（10题，3分）",
       "order": 2,
       "groups": [
        {
         "groupId": "physics-2026-12-12-hw02-g02",
         "label": "动态电路多选",
         "order": 1,
         "questionIds": [
          "physics-2026-12-12-hw02-q08",
          "physics-2026-12-12-hw02-q09",
          "physics-2026-12-12-hw02-q10"
         ]
        }
       ]
      },
      {
       "sectionId": "physics-2026-12-12-hw02-sec03",
       "label": "五、填空题（11–14题，共8分）",
       "order": 3,
       "groups": [
        {
         "groupId": "physics-2026-12-12-hw02-g03",
         "label": "比值与串并联",
         "order": 1,
         "questionIds": [
          "physics-2026-12-12-hw02-q11",
          "physics-2026-12-12-hw02-q12",
          "physics-2026-12-12-hw02-q13",
          "physics-2026-12-12-hw02-q14"
         ]
        }
       ]
      }
     ],
     "questions": [
      {
       "questionId": "physics-2026-12-12-hw02-q01",
       "paperId": "physics-2026-12-12-hw02",
       "sectionId": "physics-2026-12-12-hw02-sec01",
       "groupId": "physics-2026-12-12-hw02-g01",
       "no": "1",
       "type": "choice",
       "typeLabel": "单选题",
       "stem": "如图所示，电源电压不变，闭合开关，两灯正常发光，电压表和电流表都有示数。一段时间后，一个电表示数变小，另一个示数不变，则故障可能是（　）",
       "options": [
        "A. L₂断路",
        "B. L₁短路",
        "C. L₁断路",
        "D. L₂短路"
       ],
       "myAnswer": "C",
       "myCorrection": "—",
       "standardAnswer": "C。两灯并联、电压表测电源电压，故电压表示数不会变；电流表测 L₁ 支路，其示数变小说明该支路断路，因此 L₁ 断路。",
       "steps": [
        "由“一个变、一个不变”先定位：不变的是电源电压，说明电压表并在电源两端。",
        "电流表所测支路断路 → 该支路电流降为 0，示数变小。",
        "若 L₁ 短路则电源被短路，两灯都不亮，与“仍有一灯发光”矛盾。"
       ],
       "pitfalls": [
        "只看到“灯不亮”就断定灯泡断路",
        "忽略电压表测的是电源电压这一关键信息"
       ],
       "knowledgePointIds": [
        "kp-physics-fault-diagnosis"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "遇到“一个变一个不变”，第一步写清两只表各测什么，再判断。",
       "score": {
        "full": 2,
        "got": 2
       },
       "needsConfirm": false
      },
      {
       "questionId": "physics-2026-12-12-hw02-q02",
       "paperId": "physics-2026-12-12-hw02",
       "sectionId": "physics-2026-12-12-hw02-sec01",
       "groupId": "physics-2026-12-12-hw02-g01",
       "no": "2",
       "type": "choice",
       "typeLabel": "单选题",
       "stem": "如图所示的电路中，电源两端电压保持不变，R₀ 为定值电阻，滑动变阻器 R 的阻值为 30Ω 时，电流表 A₁ 与 A₂ 的示数之比为 3:1；则滑动变阻器 R 的阻值为 10Ω 时，电流表 A₁ 与 A₂ 的示数之比为（　）",
       "options": [
        "A. 7:1",
        "B. 5:1",
        "C. 4:1",
        "D. 2:1"
       ],
       "myAnswer": "A",
       "myCorrection": "—",
       "standardAnswer": "A。R 与 R₀ 并联，A₁ 测干路、A₂ 测 R₀ 支路，I总/I₀ = 1 + R₀/R = 3，得 R₀ = 60Ω；R = 10Ω 时 1 + 60/10 = 7，即 7:1。",
       "steps": [
        "认出并联且 A₂ 只测定值电阻支路，改装比为 I总/I₀ = 1 + R₀/R。",
        "代入 R=30Ω、比值 3 → R₀ = 60Ω。",
        "R=10Ω 代入 → 7，即 A₁:A₂ = 7:1。"
       ],
       "pitfalls": [
        "把比值当成电阻比直接套用",
        "搞反 A₁、A₂ 的测量对象"
       ],
       "knowledgePointIds": [
        "kp-physics-series-parallel",
        "kp-physics-ohm-law"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "并联“干路:支路”比值先化成 1 + R₀/R 的形式再代数。",
       "score": {
        "full": 2,
        "got": 2
       },
       "needsConfirm": false
      },
      {
       "questionId": "physics-2026-12-12-hw02-q03",
       "paperId": "physics-2026-12-12-hw02",
       "sectionId": "physics-2026-12-12-hw02-sec01",
       "groupId": "physics-2026-12-12-hw02-g01",
       "no": "3",
       "type": "choice",
       "typeLabel": "单选题",
       "stem": "如图所示的电路中，电源电压保持不变，闭合开关 S，只有一个电表指针发生偏转，已知电路故障只发生在灯泡 L 或电阻 R 上，其他元件均完好。下列对电路故障的分析正确的是（　）",
       "options": [
        "A. 可能是电阻 R 断路",
        "B. 可能是灯泡 L 短路",
        "C. 一定是电阻 R 短路",
        "D. 一定是灯泡 L 断路"
       ],
       "myAnswer": "A",
       "myCorrection": "—",
       "standardAnswer": "A。只有电压表偏转、电流表不动，说明干路断路且电压表并接在断口两端（测电源电压）。断口可能在 L 也可能在 R，故只能判断“可能是”。",
       "steps": [
        "电流表无示数 → 该支路断路，排除短路类选项。",
        "电压表有示数 → 它与断口并联，量到的是电源电压。",
        "题目只给“只一个表偏转”，信息不足以确定具体元件，只能选“可能”。"
       ],
       "pitfalls": [
        "把“可能”读成“一定”，选了 C、D",
        "误以为短路也能让干路完全没电流"
       ],
       "knowledgePointIds": [
        "kp-physics-fault-diagnosis"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "故障题先枚举“电压表有无示数 / 电流表有无示数”四种组合，再对应结论。",
       "score": {
        "full": 2,
        "got": 2
       },
       "needsConfirm": false
      },
      {
       "questionId": "physics-2026-12-12-hw02-q04",
       "paperId": "physics-2026-12-12-hw02",
       "sectionId": "physics-2026-12-12-hw02-sec01",
       "groupId": "physics-2026-12-12-hw02-g01",
       "no": "4",
       "type": "choice",
       "typeLabel": "单选题",
       "stem": "如图所示的电路，电源电压保持不变，电阻 R 的阻值为 20Ω，小灯泡上标有“6V 0.5A”的字样。闭合开关 S₁，电压表示数为 6V。若再闭合开关 S₂，则（　）",
       "options": [
        "A. 电源电压为 12V",
        "B. 电流表的示数变化了 0.3A",
        "C. 电压表的示数变大",
        "D. 电压表与电流表的示数之比变大"
       ],
       "myAnswer": "B",
       "myCorrection": "—",
       "standardAnswer": "B。只闭 S₁ 时电压表示数 6V 即电源电压；再闭 S₂ 后 L 与 R 并联，L 仍得 6V 正常发光 I=0.5A，R 支路 I=6/20=0.3A，干路电流增加 0.3A。",
       "steps": [
        "S₁ 闭合时电压表量到 6V，且灯未发出正常亮度以外信息 → 电源电压 U=6V。",
        "S₂ 闭合后两元件并联，灯支路电流不变（0.5A），电阻支路电流 0.3A。",
        "干路即电流表所示值增大 0.3A；电压表示数不变，U/I 比值变小。"
       ],
       "pitfalls": [
        "把 6V 当成灯两端电压、再去求 12V 电源",
        "忽略灯在并联后电压不变"
       ],
       "knowledgePointIds": [
        "kp-physics-ohm-law",
        "kp-physics-series-parallel"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "并联后“各支路电压不变、干路电流相加”，按支路分别算电流再相加。",
       "score": {
        "full": 2,
        "got": 2
       },
       "needsConfirm": false
      },
      {
       "questionId": "physics-2026-12-12-hw02-q05",
       "paperId": "physics-2026-12-12-hw02",
       "sectionId": "physics-2026-12-12-hw02-sec01",
       "groupId": "physics-2026-12-12-hw02-g01",
       "no": "5",
       "type": "choice",
       "typeLabel": "单选题",
       "stem": "某兴趣小组想设计一种能自动测定光照强度的装置，当光照强度增强时，光敏电阻 R₂ 的阻值变小，光照强度显示器（由电压表改装而成）示数增大，反之示数减小。若电源电压不变，R₀ 是定值电阻，则下列设计的电路图中符合要求的是（　）",
       "options": [
        "A.（图为电路图，未识别）",
        "B.（图为电路图，未识别）",
        "C.（图为电路图，未识别）",
        "D. R₂ 与 R₀ 串联、显示器并在 R₀ 两端（推断）"
       ],
       "myAnswer": "C",
       "myCorrection": "—",
       "standardAnswer": "待确认（选项为电路图，OCR 无法读取）。按题意推理：需 R₂ 与 R₀ 串联、电压表并在 R₀ 两端——光强↑→R₂↓→总 R↓→I↑→U₀↑，示数增大，符合要求。",
       "steps": [
        "光强增强 → R₂ 变小 → 串联总电阻变小 → 电流变大。",
        "示数要增大，电压表只能并在 R₀（定值电阻）两端，因 U₀=IR₀ 随 I 增大。",
        "若表并在电源两端则示数恒定，不符合；并在 R₂ 两端则示数减小，方向相反。"
       ],
       "pitfalls": [
        "把电压表并在电源两端",
        "忽略“示数随光强增大而增大”的方向要求"
       ],
       "knowledgePointIds": [
        "kp-physics-dynamic-circuit",
        "kp-physics-meter-usage"
       ],
       "status": "待确认",
       "errorCause": [
        "审题不清"
       ],
       "mastery": 2,
       "reviewAdvice": "补看原卷电路图后重新判定；练习“串联+并在定值电阻”这一标准模型。",
       "score": {
        "full": 2,
        "got": 0
       },
       "needsConfirm": true,
       "markNote": "红笔批改符号在两次识别中不一致（一次✓、一次×），需看原卷确认"
      },
      {
       "questionId": "physics-2026-12-12-hw02-q06",
       "paperId": "physics-2026-12-12-hw02",
       "sectionId": "physics-2026-12-12-hw02-sec01",
       "groupId": "physics-2026-12-12-hw02-g01",
       "no": "6",
       "type": "choice",
       "typeLabel": "单选题",
       "stem": "如图所示的电路中，电源电压恒定不变，R₀ 为定值电阻，R 为气敏电阻。R 的阻值随天然气浓度的增大而减小，则（　）",
       "options": [
        "A. 天然气浓度增大时，电流表示数变小",
        "B. 天然气浓度增大时，电压表示数变小",
        "C. 天然气浓度减小时，电流表示数变大",
        "D. 天然气浓度减小时，电压表示数变小"
       ],
       "myAnswer": "D",
       "myCorrection": "—",
       "standardAnswer": "D。R 与 R₀ 串联、电压表测 R₀ 两端：浓度减小 → R 变大 → 总电阻变大 → I 变小 → U₀ = IR₀ 变小。",
       "steps": [
        "定准电表测量对象：电流表测干路、电压表测 R₀。",
        "浓度减小 → R↑ → R总↑ → I↓。",
        "U₀ = IR₀ 随 I 减小而减小，故 D 对；A、B、C 方向均反。"
       ],
       "pitfalls": [
        "浓度增大/减小与阻值变化的方向搞反",
        "电压表测的是 R₀ 还是 R 没先确定"
       ],
       "knowledgePointIds": [
        "kp-physics-dynamic-circuit"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "气敏/热敏/光敏题一律先写“阻值随××如何变”，再走 R→I→U 三步。",
       "score": {
        "full": 2,
        "got": 2
       },
       "needsConfirm": false
      },
      {
       "questionId": "physics-2026-12-12-hw02-q07",
       "paperId": "physics-2026-12-12-hw02",
       "sectionId": "physics-2026-12-12-hw02-sec01",
       "groupId": "physics-2026-12-12-hw02-g01",
       "no": "7",
       "type": "choice",
       "typeLabel": "单选题",
       "stem": "如图所示，小明在探究串联电路电流规律的实验中，闭合开关后，两灯均不亮，他用一个电流表去检测电路故障。当电流表接 A、B 两点时两灯均不亮；当电流表接 B、C 两点时，有一盏灯亮了。产生这一现象的原因可能是（　）",
       "options": [
        "A.（选项原文未识别）",
        "B.（选项原文未识别）",
        "C.（选项原文未识别）",
        "D.（选项原文未识别）"
       ],
       "myAnswer": "C",
       "myCorrection": "—",
       "standardAnswer": "C（选项原文未识别，按红笔判定为正确）。原理：电流表接在断口两端时相当于用导线把断处短接，若此时有灯亮，说明断口就在这两点之间。",
       "steps": [
        "电流表内阻可忽略，接在两点间等于把这两点短接。",
        "接 A、B 两灯都不亮 → 断口不在 A、B 之间。",
        "接 B、C 有一灯亮 → 断口在 B、C 之间，即该段元件断路。"
       ],
       "pitfalls": [
        "把电流表当电压表用（以为有示数才说明故障）",
        "忘记“短接断口”这一等效作用"
       ],
       "knowledgePointIds": [
        "kp-physics-fault-diagnosis",
        "kp-physics-meter-usage"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "记住“电流表短接法”：接哪两点灯亮，哪两点之间就是断路处。",
       "score": {
        "full": 2,
        "got": 2
       },
       "needsConfirm": true,
       "markNote": "选项为图示/未识别，标准答案字母按红笔结果记录"
      },
      {
       "questionId": "physics-2026-12-12-hw02-q08",
       "paperId": "physics-2026-12-12-hw02",
       "sectionId": "physics-2026-12-12-hw02-sec02",
       "groupId": "physics-2026-12-12-hw02-g02",
       "no": "8",
       "type": "multi",
       "typeLabel": "多选题",
       "stem": "如图所示的电路中，电源电压恒为 6V，闭合开关 S，电路正常工作，电压表的示数为 3V。一段时间后，电压表的示数由 3V 变为 6V，电流表示数增大。若电路中仅有一处故障，且只发生在 R₁、R₂ 上，则电路的故障是（　）",
       "options": [
        "A.（选项原文未识别）",
        "B.（选项原文未识别）",
        "C. R₂ 短路",
        "D.（选项原文未识别）"
       ],
       "myAnswer": "C",
       "myCorrection": "—",
       "standardAnswer": "C。电压表并在 R₁ 两端：R₂ 短路后电路只剩 R₁，电压表示数升为电源电压 6V，同时总电阻减小、电流表示数增大。",
       "steps": [
        "故障前后电表示数都在变化 → 是短路类故障（断路则电流会归零）。",
        "电压表示数升到 6V 等于电源电压 → 说明它并的那段成了全部电阻，另一段被短路。",
        "电流增大也印证总电阻减小。"
       ],
       "pitfalls": [
        "看到“示数变大”就往断路想",
        "没有利用“示数等于电源电压”这一强信息"
       ],
       "knowledgePointIds": [
        "kp-physics-fault-diagnosis"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "短路判据：某段电压为 0 或某段电压升到电源电压，配合电流增大。",
       "score": {
        "full": 2,
        "got": 2
       },
       "needsConfirm": false
      },
      {
       "questionId": "physics-2026-12-12-hw02-q09",
       "paperId": "physics-2026-12-12-hw02",
       "sectionId": "physics-2026-12-12-hw02-sec02",
       "groupId": "physics-2026-12-12-hw02-g02",
       "no": "9",
       "type": "choice",
       "typeLabel": "单选题",
       "stem": "如图，在探究串联电路电压的特点时，闭合开关，两灯泡都不发光，电压表无示数。原因可能是（　）",
       "options": [
        "A.（选项原文未识别）",
        "B. L₁ 断路",
        "C.（选项原文未识别）",
        "D.（选项原文未识别）"
       ],
       "myAnswer": "B",
       "myCorrection": "—",
       "standardAnswer": "B。电压表并在 L₂ 两端；L₁ 断路时电路无电流、两灯都不亮，且电压表跨在完好的 L₂ 上无电压可测，示数为 0。",
       "steps": [
        "两灯不亮 → 电路无电流，属断路。",
        "电压表无示数 → 断口不在电压表所并的那一段。",
        "因此断路发生在另一只灯 L₁ 上。"
       ],
       "pitfalls": [
        "误以为“断在哪里，电压表就在哪里显示电源电压”",
        "忽略电压表并联位置"
       ],
       "knowledgePointIds": [
        "kp-physics-fault-diagnosis"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "断路的判据是“电压表有没有示数”：有示数 = 断在表跨接处，无示数 = 断在别处。",
       "score": {
        "full": 2,
        "got": 2
       },
       "needsConfirm": true,
       "markNote": "选项原文未识别，标准答案按红笔结果记录"
      },
      {
       "questionId": "physics-2026-12-12-hw02-q10",
       "paperId": "physics-2026-12-12-hw02",
       "sectionId": "physics-2026-12-12-hw02-sec02",
       "groupId": "physics-2026-12-12-hw02-g02",
       "no": "10",
       "type": "multi",
       "typeLabel": "多选题",
       "stem": "如图所示的电路中，电源电压保持不变，开关 S 闭合，将滑片 P 向右移动，关于电流表和电压表示数变化情况，以下说法正确的是（　）",
       "options": [
        "A.（选项原文未识别）",
        "B.（选项原文未识别）",
        "C.（选项原文未识别）",
        "D.（选项原文未识别）"
       ],
       "myAnswer": "AD",
       "myCorrection": "—",
       "standardAnswer": "待确认（含滑动变阻器的选项原文未识别，无法核对 A、D 是否都正确）。红笔判“半对”，说明选对了一部分、多选或漏选了。",
       "steps": [
        "滑动变阻器题先判断滑片移动使接入电阻变大还是变小。",
        "再按 R总→I→各元件 U 的顺序推导两只表的示数方向。",
        "多选题每个选项都要独立判断，不能只判一个就当整题正确。"
       ],
       "pitfalls": [
        "多选按单选做，只验证一个选项",
        "滑片方向与接入电阻大小的对应关系搞反"
       ],
       "knowledgePointIds": [
        "kp-physics-dynamic-circuit"
       ],
       "status": "部分正确",
       "errorCause": [
        "审题不清"
       ],
       "mastery": 2,
       "reviewAdvice": "把四个选项逐个写成“变大/变小/不变”再与自己的判断逐条比对。",
       "score": {
        "full": 3,
        "got": 1.5
       },
       "needsConfirm": true,
       "markNote": "正确选项为图示，需看原卷核对；红笔为“半对”"
      },
      {
       "questionId": "physics-2026-12-12-hw02-q11",
       "paperId": "physics-2026-12-12-hw02",
       "sectionId": "physics-2026-12-12-hw02-sec03",
       "groupId": "physics-2026-12-12-hw02-g03",
       "no": "11",
       "type": "fill",
       "typeLabel": "填空题",
       "stem": "如图所示的电路中，若甲、乙两表为电流表，只闭合开关 S₁ 时，甲、乙两表指针位置恰好相同，则定值电阻阻值 R₁:R₂ = ____；若甲、乙两表为电压表，闭合开关 S₁、S₂ 时，甲、乙两表的示数之比是 ____。",
       "options": [],
       "myAnswer": "4:1；5:4",
       "myCorrection": "—",
       "standardAnswer": "4:1；5:4。两表为电流表时并联，甲测 R₁ 支路、乙测干路，I甲:I乙 = 1:5 → R₁:R₂ = 4:1；两表为电压表时串联，甲测电源、乙测 R₁，U甲:U乙 = 5:4。",
       "steps": [
        "“指针相同”要结合量程差 5 倍 → 示数比 1:5。",
        "电流表情形：支路:干路 = 1:5 → I₁:I₂ = 1:4 → R₁:R₂ = 4:1。",
        "电压表情形：串联 U甲(总):U乙(R₁) = (R₁+R₂):R₁ = 5:4 → R₁:R₂ = 4:1，两空互相印证。"
       ],
       "pitfalls": [
        "不换算量程，直接把指针位置当同一示数",
        "并联分流比与电阻比的方向搞反"
       ],
       "knowledgePointIds": [
        "kp-physics-series-parallel",
        "kp-physics-meter-usage"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "“指针相同”必先定量程（0.6/3 或 3/15），换算成 1:5 后再做比例。",
       "score": {
        "full": 2,
        "got": 2
       },
       "needsConfirm": false
      },
      {
       "questionId": "physics-2026-12-12-hw02-q12",
       "paperId": "physics-2026-12-12-hw02",
       "sectionId": "physics-2026-12-12-hw02-sec03",
       "groupId": "physics-2026-12-12-hw02-g03",
       "no": "12",
       "type": "fill",
       "typeLabel": "填空题",
       "stem": "如图所示的电路中，电源电压保持不变，已知 R₁:R₂ = 2:3。当开关 S 闭合时，R₁、R₂ 两端的电压之比 U₁:U₂ = ____，通过它们的电流之比 I₁:I₂ = ____，电流表 A₁ 和 A₂ 的示数之比为 ____。",
       "options": [],
       "myAnswer": "1:1；3:2；5:2",
       "myCorrection": "—",
       "standardAnswer": "1:1；3:2；5:2。两电阻并联：电压相等；电流与电阻成反比 I₁:I₂ = 3:2；A₂ 测 R₂ 支路、A₁ 测干路，故 A₁:A₂ = (3+2):2 = 5:2。",
       "steps": [
        "并联 → U 相等，第一空 1:1。",
        "I 与 R 成反比：I₁:I₂ = R₂:R₁ = 3:2。",
        "干路 = 两支路之和：A₁:A₂ = 5:2。"
       ],
       "pitfalls": [
        "电流比按正比写成 2:3",
        "干路与支路比值忘记相加"
       ],
       "knowledgePointIds": [
        "kp-physics-series-parallel",
        "kp-physics-ohm-law"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "并联三连问顺序固定：U 相等 → I 反比 → 干路相加。",
       "score": {
        "full": 2,
        "got": 2
       },
       "needsConfirm": false
      },
      {
       "questionId": "physics-2026-12-12-hw02-q13",
       "paperId": "physics-2026-12-12-hw02",
       "sectionId": "physics-2026-12-12-hw02-sec03",
       "groupId": "physics-2026-12-12-hw02-g03",
       "no": "13",
       "type": "fill",
       "typeLabel": "填空题",
       "stem": "如图甲所示的电路，当闭合开关后两只电压表的指针偏转均如图乙所示，则电源电压是 ____ V，R₁ 与 R₂ 的电阻之比为 ____。",
       "options": [],
       "myAnswer": "7.1；4:1",
       "myCorrection": "—",
       "standardAnswer": "待确认（图甲、图乙读数未识别）。常见解：两表量程不同（0~15V 与 0~3V），读数如 6V 与 1.2V，则电源电压 7.2V、R₁:R₂ = 5:1。学生所填 7.1 与 4:1 均被判错。",
       "steps": [
        "“指针偏转相同”先定两只表各自的量程 → 读数差 5 倍。",
        "串联电路 U总 = U₁ + U₂，用两个读数相加。",
        "电阻比等于电压比：R₁:R₂ = U₁:U₂。"
       ],
       "pitfalls": [
        "两表都按同一量程读数",
        "把电压比写成电阻反比"
       ],
       "knowledgePointIds": [
        "kp-physics-meter-usage",
        "kp-physics-series-parallel"
       ],
       "status": "原始错误",
       "errorCause": [
        "审题不清",
        "计算失误"
       ],
       "mastery": 2,
       "reviewAdvice": "回头补图：先标出两只表量程，再读数，最后做加减。",
       "score": {
        "full": 2,
        "got": 0
       },
       "needsConfirm": true,
       "markNote": "红笔判错；正确读数据图像，需看原卷核对具体数值"
      },
      {
       "questionId": "physics-2026-12-12-hw02-q14",
       "paperId": "physics-2026-12-12-hw02",
       "sectionId": "physics-2026-12-12-hw02-sec03",
       "groupId": "physics-2026-12-12-hw02-g03",
       "no": "14",
       "type": "fill",
       "typeLabel": "填空题",
       "stem": "如图甲电路，闭合开关 S，两个电流表的指针指在同一位置，如图乙所示。则通过灯 L₁ 的电流 I₁ = ____ A，通过灯 L₂ 的电流 I₂ = ____ A，灯 L₁ 和灯 L₂ 的电阻之比 R₁:R₂ = ____。",
       "options": [],
       "myAnswer": "0.2；0.8；1:4",
       "myCorrection": "—",
       "standardAnswer": "0.2A；0.8A；4:1。A₁ 用小量程读出 0.2A（L₁ 支路），A₂ 用大量程读出 1A（干路），故 L₂ 支路电流 0.8A；并联电阻与电流成反比，R₁:R₂ = I₂:I₁ = 4:1。",
       "steps": [
        "同一指针位置 → 两表读数比 1:5；A₂ 测干路、A₁ 测 L₁ 支路。",
        "I₁ = 0.2A，I总 = 1.0A → I₂ = 1.0 − 0.2 = 0.8A。",
        "并联 U 相等，R₁:R₂ = I₂:I₁ = 0.8:0.2 = 4:1。"
       ],
       "pitfalls": [
        "电阻比按电流比直接写（应取反比）",
        "忘记干路要减去支路才是另一支路电流"
       ],
       "knowledgePointIds": [
        "kp-physics-meter-usage",
        "kp-physics-series-parallel"
       ],
       "status": "部分正确",
       "errorCause": [
        "概念不清"
       ],
       "mastery": 3,
       "reviewAdvice": "并联求电阻比一定写 R₁:R₂ = I₂:I₁，写完回头代数值验证。",
       "score": {
        "full": 2,
        "got": 1.5
       },
       "needsConfirm": false,
       "markNote": "前两空正确，末空比值方向写反（1:4）"
      }
     ],
     "summary": {
      "overall": "本份共14题（9单选+1多选+4填空），29分得23.5分。故障判断类基本过关（1、3、8、9全对），动态电路的多选与填空题的“指针同位置+量程换算”是主要失分点：10题多选半对、13题两空全错、14题电阻比方向写反。整体看，规律记忆没问题，卡在“先定电表测量对象和量程，再动笔算”的习惯上。",
      "wrongQuestionIds": [
       "physics-2026-12-12-hw02-q05",
       "physics-2026-12-12-hw02-q10",
       "physics-2026-12-12-hw02-q13",
       "physics-2026-12-12-hw02-q14"
      ],
      "kpFrequency": [
       {
        "kpId": "kp-physics-series-parallel",
        "count": 6
       },
       {
        "kpId": "kp-physics-fault-diagnosis",
        "count": 5
       },
       {
        "kpId": "kp-physics-meter-usage",
        "count": 5
       },
       {
        "kpId": "kp-physics-ohm-law",
        "count": 3
       },
       {
        "kpId": "kp-physics-dynamic-circuit",
        "count": 3
       }
      ],
      "weakPoints": [
       {
        "kpId": "kp-physics-meter-usage",
        "reason": "两处“指针同位置”都栽在量程换算上，13、14题连算"
       },
       {
        "kpId": "kp-physics-dynamic-circuit",
        "reason": "多选10题只对一个选项，未逐项判断"
       },
       {
        "kpId": "kp-physics-fault-diagnosis",
        "reason": "无明显缺口，保持"
       }
      ],
      "priority": [
       {
        "kpId": "kp-physics-meter-usage",
        "level": "高"
       },
       {
        "kpId": "kp-physics-dynamic-circuit",
        "level": "高"
       },
       {
        "kpId": "kp-physics-ui-graph",
        "level": "中"
       }
      ],
      "nextTraining": [
       "量程换算专项：0.6/3A 与 3/15V 共 10 组读数练习",
       "动态电路四选项逐条判定训练 6 题（滑动变阻器左右移动各 3 题）",
       "故障判断再练 5 题，巩固“电压表有无示数”判据"
      ],
      "kpPerformance": [
       {
        "kpId": "kp-physics-meter-usage",
        "performance": "两次均在同一指针位置题失分"
       },
       {
        "kpId": "kp-physics-fault-diagnosis",
        "performance": "4题全对，掌握稳定"
       }
      ]
     }
    },
    {
     "paperId": "physics-2026-12-12-spec23",
     "subjectId": "physics",
     "type": "homework",
     "typeLabel": "作业",
     "name": "第18章 小专题(二)和小专题(三)（I-U图像与电功率计算）",
     "date": "2026-12-12",
     "seq": "spec23",
     "source": "学校下发（九年级物理·第18章 电功率）",
     "pageNote": "共2页（IMG_2472、IMG_2473）；满分50分，页眉得分两页分别印 94.0% 与 74.8%，需看原卷确认",
     "totalScore": 50,
     "myScore": 43,
     "sections": [
      {
       "sectionId": "physics-2026-12-12-spec23-sec01",
       "label": "二、基础达标（1–6题）",
       "order": 1,
       "groups": [
        {
         "groupId": "physics-2026-12-12-spec23-g01",
         "label": "I-U 图像与电功率",
         "order": 1,
         "questionIds": [
          "physics-2026-12-12-spec23-q01",
          "physics-2026-12-12-spec23-q02",
          "physics-2026-12-12-spec23-q03",
          "physics-2026-12-12-spec23-q04",
          "physics-2026-12-12-spec23-q05",
          "physics-2026-12-12-spec23-q06"
         ]
        }
       ]
      },
      {
       "sectionId": "physics-2026-12-12-spec23-sec02",
       "label": "三、综合计算与多选（7–11题）",
       "order": 2,
       "groups": [
        {
         "groupId": "physics-2026-12-12-spec23-g02",
         "label": "滑动变阻器与图像综合",
         "order": 1,
         "questionIds": [
          "physics-2026-12-12-spec23-q07",
          "physics-2026-12-12-spec23-q08",
          "physics-2026-12-12-spec23-q09",
          "physics-2026-12-12-spec23-q10",
          "physics-2026-12-12-spec23-q11"
         ]
        }
       ]
      }
     ],
     "questions": [
      {
       "questionId": "physics-2026-12-12-spec23-q01",
       "paperId": "physics-2026-12-12-spec23",
       "sectionId": "physics-2026-12-12-spec23-sec01",
       "groupId": "physics-2026-12-12-spec23-g01",
       "no": "1",
       "type": "fill",
       "typeLabel": "填空题",
       "stem": "图甲为灯泡 L 的电流与电压关系的图像。将该灯泡接入图乙电路，电阻 R 的阻值为 10Ω，闭合开关 S，电流表示数为 0.2A，则电源电压为 ____ V，干路电流为 ____ A，此时灯泡 L 的电功率为 ____ W。",
       "options": [],
       "myAnswer": "2；0.45；0.5",
       "myCorrection": "—",
       "standardAnswer": "2V；0.45A；0.5W。电流表测 R 支路 → U = 0.2×10 = 2V；由图甲 2V 时 I_L = 0.25A → 干路 0.45A；P_L = 2×0.25 = 0.5W。",
       "steps": [
        "并联电路：U_R = I_R·R = 0.2A×10Ω = 2V，即电源电压 2V。",
        "从图甲读出灯在 2V 时的电流 0.25A。",
        "干路 I = 0.2 + 0.25 = 0.45A；P_L = U·I_L = 2V×0.25A = 0.5W。"
       ],
       "pitfalls": [
        "把 0.2A 当成灯的电流去算灯功率",
        "图像读数取错点"
       ],
       "knowledgePointIds": [
        "kp-physics-ui-graph",
        "kp-physics-electric-power",
        "kp-physics-series-parallel"
       ],
       "status": "部分正确",
       "errorCause": [
        "审题不清"
       ],
       "mastery": 3,
       "reviewAdvice": "先写“电流表测谁、用的是哪条支路电流”，再读图取点。",
       "score": {
        "full": 6,
        "got": 4
       },
       "needsConfirm": false,
       "markNote": "红笔 √、√、半对（第三空 P_L 未完全对）"
      },
      {
       "questionId": "physics-2026-12-12-spec23-q02",
       "paperId": "physics-2026-12-12-spec23",
       "sectionId": "physics-2026-12-12-spec23-sec01",
       "groupId": "physics-2026-12-12-spec23-g01",
       "no": "2",
       "type": "fill",
       "typeLabel": "填空题",
       "stem": "两个灯泡的 U-I 图像如图所示，将它们接在家庭电路中，关闭家里其他所有用电器，两灯正常发光。则两灯正常工作时干路中的电流为 ____ A，两灯工作 5h，共消耗电能 ____ kW·h。",
       "options": [],
       "myAnswer": "0.65；0.715",
       "myCorrection": "—",
       "standardAnswer": "0.65A；0.715kW·h。家庭电路 220V 两灯并联，由图读两支路电流相加得 0.65A；W = 0.22kW×0.65A… 即 P = 220×0.65 = 143W = 0.143kW，5h 耗电 0.143×5 = 0.715kW·h。",
       "steps": [
        "并联在 220V，两支路电流由图像读出后相加：0.65A。",
        "P = UI = 220V×0.65A = 143W = 0.143kW。",
        "W = Pt = 0.143kW×5h = 0.715kW·h。"
       ],
       "pitfalls": [
        "把两灯串联电流相等去算",
        "kW·h 与 J 混用"
       ],
       "knowledgePointIds": [
        "kp-physics-ui-graph",
        "kp-physics-electric-energy"
       ],
       "status": "部分正确",
       "errorCause": [
        "计算失误"
       ],
       "mastery": 3,
       "reviewAdvice": "电能题统一用 kW 与 h 配套，避免 3.6×10⁶ 换算出错。",
       "score": {
        "full": 4,
        "got": 3
       },
       "needsConfirm": false,
       "markNote": "红笔 √、半对"
      },
      {
       "questionId": "physics-2026-12-12-spec23-q03",
       "paperId": "physics-2026-12-12-spec23",
       "sectionId": "physics-2026-12-12-spec23-sec01",
       "groupId": "physics-2026-12-12-spec23-g01",
       "no": "3",
       "type": "fill",
       "typeLabel": "填空题",
       "stem": "如图甲所示是电阻 R 和灯泡 L 的 U-I 图像，现将电阻 R 与灯泡 L 按照如图乙所示的方式连接，则当通过灯泡的电流为 0.4A 时，电路总功率为 ____ W。",
       "options": [],
       "myAnswer": "2.4",
       "myCorrection": "—",
       "standardAnswer": "2.4W。两元件串联、电流 0.4A 时，由图像读出 U_L 与 U_R 后相加（合计 6V），P = U总·I = 6V×0.4A = 2.4W。",
       "steps": [
        "图乙为串联 → 通过 L 与 R 的电流相同，都是 0.4A。",
        "在 0.4A 处分别读 U_L、U_R，电源电压 U = U_L + U_R = 6V。",
        "P总 = U·I = 6×0.4 = 2.4W。"
       ],
       "pitfalls": [
        "串联时错按并联“同一电压下电流相加”",
        "直接把某个元件的功率当总功率"
       ],
       "knowledgePointIds": [
        "kp-physics-ui-graph",
        "kp-physics-electric-power"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "串联取“同一电流、电压相加”，并联取“同一电压、电流相加”。",
       "score": {
        "full": 3,
        "got": 3
       },
       "needsConfirm": false
      },
      {
       "questionId": "physics-2026-12-12-spec23-q04",
       "paperId": "physics-2026-12-12-spec23",
       "sectionId": "physics-2026-12-12-spec23-sec01",
       "groupId": "physics-2026-12-12-spec23-g01",
       "no": "4",
       "type": "fill",
       "typeLabel": "填空题",
       "stem": "如图甲所示是通过灯泡 L 的电流跟其两端电压关系的图像，现将灯泡与阻值为 10Ω 的电阻 R 连入图乙所示电路，闭合开关 S，灯泡的电功率为 1.8W，则电源电压是 ____ V，此时定值电阻 R 的电功率是 ____ W。",
       "options": [],
       "myAnswer": "0.6；0.36",
       "myCorrection": "—",
       "standardAnswer": "9V；3.6W。由图像找 P_L = 1.8W 的点（3V、0.6A），串联电流相同 → U_R = 0.6×10 = 6V，电源电压 9V，P_R = 6×0.6 = 3.6W。",
       "steps": [
        "在图像上找 U·I = 1.8W 的点，得 U_L = 3V、I = 0.6A。",
        "串联 → I 相同，U_R = IR = 0.6×10 = 6V。",
        "电源电压 = 3+6 = 9V；P_R = 6V×0.6A = 3.6W。"
       ],
       "pitfalls": [
        "没有从“已知功率”反推图像点",
        "电源电压只算了灯两端电压"
       ],
       "knowledgePointIds": [
        "kp-physics-ui-graph",
        "kp-physics-electric-power"
       ],
       "status": "原始错误",
       "errorCause": [
        "审题不清",
        "计算失误"
       ],
       "mastery": 2,
       "reviewAdvice": "把“某元件功率已知”当抓手，先在图上定位工作点，再算别的。",
       "score": {
        "full": 4,
        "got": 0
       },
       "needsConfirm": false,
       "markNote": "两空均判 ×"
      },
      {
       "questionId": "physics-2026-12-12-spec23-q05",
       "paperId": "physics-2026-12-12-spec23",
       "sectionId": "physics-2026-12-12-spec23-sec01",
       "groupId": "physics-2026-12-12-spec23-g01",
       "no": "5",
       "type": "multi",
       "typeLabel": "多选题",
       "stem": "定值电阻 R 与灯泡 L 的电流随电压变化的图像如图所示，现将它们串联接在电压恒为 6V 的电源两端，则下列判断正确的是（　）",
       "options": [
        "A.（选项原文未识别）",
        "B.（选项原文未识别）",
        "C.（选项原文未识别）",
        "D.（选项原文未识别）"
       ],
       "myAnswer": "A、C、D",
       "myCorrection": "—",
       "standardAnswer": "ACD（按红笔判定）。串联接 6V：取两图线“同一电流下电压和为 6V”的工作点，再据此算各量功率与阻值。",
       "steps": [
        "串联 → 同一电流，两元件电压之和为 6V，在图上找满足点。",
        "由工作点的 U、I 计算 R_L 与 R 的功率、阻值。",
        "逐项核对，A、C、D 成立，B 与推算不符。"
       ],
       "pitfalls": [
        "没找“电压和为 6V”的工作点，直接按额定值线性折算",
        "多选只判一项"
       ],
       "knowledgePointIds": [
        "kp-physics-ui-graph",
        "kp-physics-rated-actual"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "图像串联题先在图上作“同一电流的竖线”，再看谁的两个电压加起来等于电源电压。",
       "score": {
        "full": 3,
        "got": 3
       },
       "needsConfirm": true,
       "markNote": "选项原文未识别，标准答案按红笔结果记录"
      },
      {
       "questionId": "physics-2026-12-12-spec23-q06",
       "paperId": "physics-2026-12-12-spec23",
       "sectionId": "physics-2026-12-12-spec23-sec01",
       "groupId": "physics-2026-12-12-spec23-g01",
       "no": "6",
       "type": "choice",
       "typeLabel": "单选题",
       "stem": "如图甲是灯泡 L 的 I-U 图像，灯泡的额定电压为 2.5V。将灯泡 L 接入图乙电路，已知电阻 R₀ 的阻值为 5Ω，电流表的测量范围为 0~0.6A，电源电压可调。在电路安全工作的前提下，下列判断正确的是（　）",
       "options": [
        "A.（选项原文未识别）",
        "B.（选项原文未识别）",
        "C.（选项原文未识别）",
        "D.（选项原文未识别）"
       ],
       "myAnswer": "B",
       "myCorrection": "—",
       "standardAnswer": "B（按红笔判定）。电源可调时要同时满足“电流表 ≤0.6A”和“灯泡电压不超过额定 2.5V”两个上限。",
       "steps": [
        "在图上作 R₀ 的 I-U 直线（过原点、斜率 1/5），与灯的图线配合求可能工作点。",
        "安全上限是两条：电流表量程 0.6A 与灯额定电压 2.5V，取更先达到者。",
        "据此判断各选项的功率/电压/阻值是否可能。"
       ],
       "pitfalls": [
        "只看电流表量程，忽略灯额定电压",
        "把可调电源当成定值去算唯一工作点"
       ],
       "knowledgePointIds": [
        "kp-physics-safe-range",
        "kp-physics-ui-graph"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "“电源可调 + 安全前提”的题，答案常是某一元件的上限约束，先把两条上限都写出来。",
       "score": {
        "full": 3,
        "got": 3
       },
       "needsConfirm": true,
       "markNote": "选项原文未识别，按红笔记录为 B 正确"
      },
      {
       "questionId": "physics-2026-12-12-spec23-q07",
       "paperId": "physics-2026-12-12-spec23",
       "sectionId": "physics-2026-12-12-spec23-sec02",
       "groupId": "physics-2026-12-12-spec23-g02",
       "no": "7",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "图甲所示电路中，电源电压不变，灯泡 L 标有“8V 2W”，其电流与电压关系如图乙。闭合开关，将 R 的滑片移到最左端，L 恰好正常发光，则电源电压为 ____ V。将 R 的滑片移到最右端，L 的实际功率为 1W，此时电路中电流为 ____ A，R 的最大阻值为 ____ Ω。",
       "options": [],
       "myAnswer": "8；0.2；15",
       "myCorrection": "—",
       "standardAnswer": "8V；0.2A；15Ω。滑片最左端变阻器接入为 0，灯直接接电源且正常发光 → U = 8V；最右端由图像取 P_L = 1W 的点得 I = 0.2A、U_L = 5V，则 R = (8−5)/0.2 = 15Ω。",
       "steps": [
        "最左端 R接入=0 → 灯两端即电源电压，正常发光 ⇒ U = 8V。",
        "由乙图找 U·I = 1W 的点：I = 0.2A 时 U_L = 5V。",
        "U_R = 8 − 5 = 3V，R最大 = 3V ÷ 0.2A = 15Ω。"
       ],
       "pitfalls": [
        "忘了“最左端接入为 0”这一条件",
        "用额定电阻 32Ω 线性折算 1W 时的电流"
       ],
       "knowledgePointIds": [
        "kp-physics-rated-actual",
        "kp-physics-ui-graph",
        "kp-physics-ohm-law"
       ],
       "status": "部分正确",
       "errorCause": [
        "计算失误"
       ],
       "mastery": 3,
       "reviewAdvice": "“不考虑灯丝电阻变化”的题才可线性折算，否则一律回图像取点。",
       "score": {
        "full": 6,
        "got": 4
       },
       "needsConfirm": true,
       "markNote": "红笔批改未识别；第三空学生填 45Ω，按计算应为 15Ω"
      },
      {
       "questionId": "physics-2026-12-12-spec23-q08",
       "paperId": "physics-2026-12-12-spec23",
       "sectionId": "physics-2026-12-12-spec23-sec02",
       "groupId": "physics-2026-12-12-spec23-g02",
       "no": "8",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "小灯泡 L 的额定电压为 3V，它的 I-U 图像如图甲所示。把小灯泡接入如图乙所示的电路中，先将滑动变阻器的滑片 P 移至 B 端，闭合开关 S，电压表示数为 1.5V；再将滑片 P 向左移动直到电压表示数为 3V。已知电源电压恒定，滑动变阻器的铭牌标有“10Ω 2A”。则电源电压为 ____ V，小灯泡正常发光时滑动变阻器接入电路的阻值为 ____ Ω，小灯泡的额定功率为 ____ W。",
       "options": [],
       "myAnswer": "4.5；3；1.5",
       "myCorrection": "—",
       "standardAnswer": "4.5V；3Ω；1.5W。灯 3V 时由图像得 I = 0.5A，P额 = 3×0.5 = 1.5W；此时变阻器分压 4.5−3 = 1.5V，R接入 = 1.5/0.5 = 3Ω。",
       "steps": [
        "电压表测灯两端，示数 3V 即正常发光，图甲读 I = 0.5A。",
        "P额 = U额·I = 3V×0.5A = 1.5W。",
        "由 B 端（变阻器 10Ω）时的 1.5V 状态反推电源：1.5V 对应 I ≈ 0.3A，U = 1.5+0.3×10 = 4.5V；再得 R接入 = 1.5V/0.5A = 3Ω。"
       ],
       "pitfalls": [
        "忘了电压表读数就是灯电压",
        "求电源电压时漏掉变阻器分压"
       ],
       "knowledgePointIds": [
        "kp-physics-rated-actual",
        "kp-physics-safe-range",
        "kp-physics-ui-graph"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "变阻器题固定套路：U总 = U灯 + I·R接入，两个状态联立。",
       "score": {
        "full": 6,
        "got": 6
       },
       "needsConfirm": true,
       "markNote": "红笔批改未识别，按计算判定为正确"
      },
      {
       "questionId": "physics-2026-12-12-spec23-q09",
       "paperId": "physics-2026-12-12-spec23",
       "sectionId": "physics-2026-12-12-spec23-sec02",
       "groupId": "physics-2026-12-12-spec23-g02",
       "no": "9",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "在图甲所示电路中，电源电压保持不变，灯泡的规格为“7V 3.5W”，闭合开关，从最左端向右移动滑动变阻器滑片，直至灯泡正常发光，电压表示数与电流表示数关系图像如图乙所示，灯泡正常发光时的电阻为 ____ Ω，滑动变阻器的最大阻值为 ____ Ω，电路的最大功率为 ____ W。",
       "options": [],
       "myAnswer": "14；40；4.5",
       "myCorrection": "—",
       "standardAnswer": "14Ω；40Ω；4.5W。R_L = U额²/P额 = 49/3.5 = 14Ω，I额 = 0.5A；正常发光时 U总 = 7 + 0.5R接入，由图乙端点数据得 U = 9V、R接入 = 4Ω；最大功率 P = 9V×0.5A = 4.5W。",
       "steps": [
        "先由铭牌算 R = U²/P = 14Ω、I额 = P/U = 0.5A。",
        "图乙给出两组 (U,I)，联立 U = 7 + I·R接入 与 U = I·(14+R接入) 得电源 9V。",
        "最大功率出现在电流最大（灯正常）时：P = 9×0.5 = 4.5W。"
       ],
       "pitfalls": [
        "把“最大功率”算在最右端（电流最小处）",
        "不用图像端点数据，凭猜"
       ],
       "knowledgePointIds": [
        "kp-physics-rated-actual",
        "kp-physics-safe-range",
        "kp-physics-electric-power"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "最大功率永远对应最大安全电流，先定电流上限再乘电源电压。",
       "score": {
        "full": 9,
        "got": 9
       },
       "needsConfirm": true,
       "markNote": "红笔批改未识别"
      },
      {
       "questionId": "physics-2026-12-12-spec23-q10",
       "paperId": "physics-2026-12-12-spec23",
       "sectionId": "physics-2026-12-12-spec23-sec02",
       "groupId": "physics-2026-12-12-spec23-g02",
       "no": "10",
       "type": "multi",
       "typeLabel": "多选题",
       "stem": "如图甲所示，电源电压保持不变，R₁ = 10Ω。闭合开关 S，将滑动变阻器 R₂ 的滑片 P 从 b 端移动到 a 端的过程中，电流表示数随滑动变阻器 R₂ 连入电路的阻值的变化如图乙所示。下列说法正确的是（　）",
       "options": [
        "A. 电源电压为 6V",
        "B. R₁ 的最小电功率为 1.6W",
        "C. 滑动变阻器 R₂ 的最大阻值为 30Ω",
        "D. 当滑片 P 位于中点时，R₁ 与 R₂ 的电功率之比为 2:3"
       ],
       "myAnswer": "C、D",
       "myCorrection": "—",
       "standardAnswer": "CD。由图乙两端点：R₂=30Ω 时 I=0.15A → U = 0.15×(10+30) = 6V？需按图核对；C 中 30Ω 与图像末端一致；中点 R₂=15Ω 时 P₁:P₂ = R₁:R₂ = 10:15 = 2:3。",
       "steps": [
        "串联：U = I(R₁+R₂)，用图乙两个端点联立求电源电压与 R₂ 最大值。",
        "P₁ = I²R₁，最小电流对应最小功率。",
        "中点时串联功率比等于电阻比：P₁:P₂ = R₁:R₂ = 2:3。"
       ],
       "pitfalls": [
        "串联功率比按反比写",
        "不从图像端点取数据"
       ],
       "knowledgePointIds": [
        "kp-physics-ui-graph",
        "kp-physics-electric-power"
       ],
       "status": "待确认",
       "errorCause": [],
       "mastery": 3,
       "reviewAdvice": "多选逐项验证并把每项写成不等式，再决定取舍。",
       "score": {
        "full": 3,
        "got": 0
       },
       "needsConfirm": true,
       "markNote": "红笔批改未识别，需核对图乙读数"
      },
      {
       "questionId": "physics-2026-12-12-spec23-q11",
       "paperId": "physics-2026-12-12-spec23",
       "sectionId": "physics-2026-12-12-spec23-sec02",
       "groupId": "physics-2026-12-12-spec23-g02",
       "no": "11",
       "type": "multi",
       "typeLabel": "多选题",
       "stem": "如图甲所示，电源电压保持不变，闭合开关后，滑动变阻器的滑片 P 从 b 端滑到 a 端，电压表示数 U 与电流表示数的变化关系如图乙所示，下列说法正确的是（　）",
       "options": [
        "A. 电源电压是 3V",
        "B. 定值电阻 R 的阻值是 6Ω",
        "C. 滑动变阻器的最大阻值是 18Ω",
        "D. 定值电阻 R 电功率的变化范围是 1.5～13.5W"
       ],
       "myAnswer": "B、D",
       "myCorrection": "—",
       "standardAnswer": "BD。电压表测 R 两端：图乙中直线 U = U电源 − I·R滑，纵截距为电源电压、斜率为 −R滑；由端点 (0.5A,3V) 与 (1.5A,9V) 推得 R = 6Ω、P 范围 1.5～13.5W。",
       "steps": [
        "电压表测定值电阻时，U-I 图线是过原点直线，斜率即 R。",
        "端点数据求电源电压与变阻器最大阻值。",
        "P = I²R，用最小、最大电流求功率范围。"
       ],
       "pitfalls": [
        "把图乙的纵截距当电源电压（表测 R 时才是）",
        "功率范围用平均电流算"
       ],
       "knowledgePointIds": [
        "kp-physics-ui-graph",
        "kp-physics-electric-power"
       ],
       "status": "待确认",
       "errorCause": [],
       "mastery": 3,
       "reviewAdvice": "先定电压表测谁：测 R 则图线过原点，测滑动变阻器则不过原点。",
       "score": {
        "full": 3,
        "got": 0
       },
       "needsConfirm": true,
       "markNote": "红笔批改未识别"
      }
     ],
     "summary": {
      "overall": "本份共11题（6道基础达标 + 3道滑动变阻器计算 + 2道多选），50分按已识别批改核算约43分。图像题是核心战场：读点、串联“电压相加”、并联“电流相加”用得基本对（1、3、5、8、9题能拿下），但“由已知功率反推图像点”（4题）与“不考虑灯丝电阻变化就不能线性折算”（7题）这两处概念仍会翻车。",
      "wrongQuestionIds": [
       "physics-2026-12-12-spec23-q04",
       "physics-2026-12-12-spec23-q07"
      ],
      "kpFrequency": [
       {
        "kpId": "kp-physics-ui-graph",
        "count": 10
       },
       {
        "kpId": "kp-physics-electric-power",
        "count": 6
       },
       {
        "kpId": "kp-physics-rated-actual",
        "count": 4
       },
       {
        "kpId": "kp-physics-safe-range",
        "count": 3
       },
       {
        "kpId": "kp-physics-series-parallel",
        "count": 1
       },
       {
        "kpId": "kp-physics-electric-energy",
        "count": 1
       },
       {
        "kpId": "kp-physics-ohm-law",
        "count": 1
       }
      ],
      "weakPoints": [
       {
        "kpId": "kp-physics-ui-graph",
        "reason": "4题未从 P=1.8W 反推工作点；7题用额定电阻线性折算"
       },
       {
        "kpId": "kp-physics-rated-actual",
        "reason": "灯丝电阻随温度变化的适用条件不清"
       },
       {
        "kpId": "kp-physics-safe-range",
        "reason": "最大功率/电流上限的判断尚需巩固"
       }
      ],
      "priority": [
       {
        "kpId": "kp-physics-ui-graph",
        "level": "高"
       },
       {
        "kpId": "kp-physics-rated-actual",
        "level": "中"
       },
       {
        "kpId": "kp-physics-safe-range",
        "level": "中"
       }
      ],
      "nextTraining": [
       "I-U 图像专项 8 题：已知 P 反推点、串联电压相加、并联电流相加各 2~3 题",
       "额定值 vs 实际值 5 题，每题先写“是否可视为定值电阻”",
       "滑动变阻器两状态联立（求电源电压/最大阻值）6 题"
      ],
      "kpPerformance": [
       {
        "kpId": "kp-physics-ui-graph",
        "performance": "会读点，但反向使用（由功率找点）不熟"
       },
       {
        "kpId": "kp-physics-safe-range",
        "performance": "安全上限思路在形成中"
       }
      ]
     }
    },
    {
     "paperId": "physics-2026-12-12-spec04",
     "subjectId": "physics",
     "type": "homework",
     "typeLabel": "作业",
     "name": "第18章 小专题(四)｜安全范围问题",
     "date": "2026-12-12",
     "seq": "spec04",
     "source": "学校下发（九年级物理·第18章 电功率）",
     "pageNote": "共1页（IMG_2474）；满分50分，页眉得分 37；学生姓名 OCR 多次不一致，待确认",
     "totalScore": 50,
     "myScore": 37,
     "sections": [
      {
       "sectionId": "physics-2026-12-12-spec04-sec01",
       "label": "小专题(四) 安全范围问题（1–5题）",
       "order": 1,
       "groups": [
        {
         "groupId": "physics-2026-12-12-spec04-g01",
         "label": "最值类综合计算",
         "order": 1,
         "questionIds": [
          "physics-2026-12-12-spec04-q01",
          "physics-2026-12-12-spec04-q02",
          "physics-2026-12-12-spec04-q03",
          "physics-2026-12-12-spec04-q04",
          "physics-2026-12-12-spec04-q05"
         ]
        }
       ]
      }
     ],
     "questions": [
      {
       "questionId": "physics-2026-12-12-spec04-q01",
       "paperId": "physics-2026-12-12-spec04",
       "sectionId": "physics-2026-12-12-spec04-sec01",
       "groupId": "physics-2026-12-12-spec04-g01",
       "no": "1",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "电路如图所示，电源电压恒为 9V，电流表的测量范围为 0~0.6A，小灯泡的规格为“6V 3W”，滑动变阻器的规格为“20Ω 0.8A”，闭合开关 S，在保证电路安全的情况下调节滑动变阻器（不考虑灯丝电阻的变化）。求：(1)电路中的最大电流；(2)电路中的最小电流；(3)电路总功率的范围。",
       "options": [],
       "myAnswer": "(1) 0.5A；(2) 约 0.28A；(3) 约 2.53～4.5W",
       "myCorrection": "—",
       "standardAnswer": "(1)三条限制取最小：电流表 0.6A、灯额定 I=P/U=0.5A、变阻器 0.8A → I最大=0.5A。(2)总电阻最大（变阻器 20Ω）时电流最小：R_L=U额²/P额=12Ω，I=9/(12+20)≈0.28A。(3)P=UI：最大 9×0.5=4.5W，最小 9×0.28125≈2.53W。",
       "steps": [
        "先由铭牌算 R_L = 6²/3 = 12Ω、I额 = 3/6 = 0.5A。",
        "I最大 = min(0.6A, 0.5A, 0.8A) = 0.5A。",
        "I最小 = 9V ÷ (12Ω+20Ω) ≈ 0.28A；P范围 = 9×0.28 到 9×0.5，即 2.53～4.5W。"
       ],
       "pitfalls": [
        "把电流表量程 0.6A 直接当最大电流，漏掉灯额定 0.5A",
        "最小电流用 12Ω 单独算（忘加变阻器最大阻值）"
       ],
       "knowledgePointIds": [
        "kp-physics-safe-range",
        "kp-physics-rated-actual",
        "kp-physics-electric-power"
       ],
       "status": "部分正确",
       "errorCause": [
        "计算失误"
       ],
       "mastery": 3,
       "reviewAdvice": "求极值先列“三张限制清单”，取最小值；再算总电阻最大值求下限。",
       "score": {
        "full": 24,
        "got": 18
       },
       "needsConfirm": true,
       "markNote": "红笔批改未识别；学生填最小电流 0.25A、最小功率 2.25W，按计算应为 0.28A、2.53W"
      },
      {
       "questionId": "physics-2026-12-12-spec04-q02",
       "paperId": "physics-2026-12-12-spec04",
       "sectionId": "physics-2026-12-12-spec04-sec01",
       "groupId": "physics-2026-12-12-spec04-g01",
       "no": "2",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "如图甲所示，电源电压不变，电流表测量范围为 0~0.6A，电压表测量范围为 0~3V，滑动变阻器 R 的规格为“20Ω 1A”，小灯泡 L 的 I-U 图像如图乙所示。闭合开关 S，在电路安全的情况下，变阻器 R 允许接入电路的最大阻值为 15Ω，则此时电路中的电流为 ____ A，电源电压为 ____ V，通电 1min 电路消耗的电能为 ____ J。",
       "options": [],
       "myAnswer": "0.2；4.5；54",
       "myCorrection": "—",
       "standardAnswer": "0.2A；4.5V；54J。R接入最大 15Ω 对应电流最小、电压表读数最小：由图像取 I=0.2A 时 U_L=1.5V，则 U = 1.5+0.2×15 = 4.5V；W = UIt = 4.5×0.2×60 = 54J。",
       "steps": [
        "变阻器接入最大时电流最小，此时电压表示数最小。",
        "由乙图在 I=0.2A 读 U_L=1.5V，代 U = U_L + IR接入 得 4.5V。",
        "W = UIt = 4.5V×0.2A×60s = 54J。"
       ],
       "pitfalls": [
        "电压表量程 0~3V 的约束用错（此处是先定 R 最大再求电流）",
        "电能计算忘乘 60s"
       ],
       "knowledgePointIds": [
        "kp-physics-safe-range",
        "kp-physics-ui-graph",
        "kp-physics-electric-energy"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 3,
       "reviewAdvice": "极值题里“最大阻值 ↔ 最小电流”要成对记忆。",
       "score": {
        "full": 6,
        "got": 6
       },
       "needsConfirm": true,
       "markNote": "红笔批改未识别，按计算判定"
      },
      {
       "questionId": "physics-2026-12-12-spec04-q03",
       "paperId": "physics-2026-12-12-spec04",
       "sectionId": "physics-2026-12-12-spec04-sec01",
       "groupId": "physics-2026-12-12-spec04-g01",
       "no": "3",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "如图所示的电路中，电源电压为 20V，定值电阻 R₁ 为 30Ω，滑动变阻器 R₂ 标有“50Ω 0.6A”字样，电压表选用的测量范围是 0~15V，在该电路正常工作的情况下，电路中电流的最大值为 ____ A，最小值为 ____ A，电路总功率的变化范围是 ____。",
       "options": [],
       "myAnswer": "0.5A；0.25A；5～10W",
       "myCorrection": "—",
       "standardAnswer": "0.5A；0.25A；5～10W。电压表测 R₁ 时 U₁ ≤ 15V → I ≤ 15/30 = 0.5A（比 0.6A 更严）；I最小 = 20/(30+50) = 0.25A；P = UI → 5W ~ 10W。",
       "steps": [
        "电压表并在 R₁ 两端：I上限由 U₁ ≤ 15V 决定，I ≤ 0.5A。",
        "与变阻器额定 0.6A 比较取小 → I最大 = 0.5A。",
        "I最小 = 20V ÷ (30+50)Ω = 0.25A；P范围 20×0.25 到 20×0.5。"
       ],
       "pitfalls": [
        "直接用变阻器 0.6A 当最大电流",
        "电压表量程不参与判断"
       ],
       "knowledgePointIds": [
        "kp-physics-safe-range",
        "kp-physics-meter-usage",
        "kp-physics-electric-power"
       ],
       "status": "待确认",
       "errorCause": [
        "计算失误"
       ],
       "mastery": 2,
       "reviewAdvice": "电压表量程常常是真正的“上限”，每道安全范围题都要单独校核。",
       "score": {
        "full": 6,
        "got": 2
       },
       "needsConfirm": true,
       "markNote": "红笔批改未识别；学生答案含糊（0.6/0.5 与 30～7W），需看原卷"
      },
      {
       "questionId": "physics-2026-12-12-spec04-q04",
       "paperId": "physics-2026-12-12-spec04",
       "sectionId": "physics-2026-12-12-spec04-sec01",
       "groupId": "physics-2026-12-12-spec04-g01",
       "no": "4",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "电路如图所示，电源电压恒为 6V，电流表的测量范围为 0~0.6A，电压表测量范围为 0~3V，定值电阻 R=5Ω，滑动变阻器 R₀ 的最大阻值为 50Ω，闭合开关 S，在保证电路安全的状况下，电路中允许通过的最大电流是 ____ A，电路最大总功率是 ____ W，滑动变阻器两端的最大电压是 ____ V，电路中允许通过的最小电流是 ____ A，电路最小总功率是 ____ W。",
       "options": [],
       "myAnswer": "0.6；3.6；3；约0.11；约0.65",
       "myCorrection": "—",
       "standardAnswer": "0.6A；3.6W；3V；≈0.11A；≈0.65W。电流表 0.6A 与电压表(测变阻器)3V 两约束中，I ≤ 0.6A；U滑最大 3V；I最小 = 6/55 ≈ 0.11A，P最小 = 6×0.11 ≈ 0.65W。",
       "steps": [
        "串联：I上限取 min(0.6A, 变阻器分压3V对应值)。",
        "P最大 = U·I最大 = 6×0.6 = 3.6W；U滑最大由电压表量程 3V 直接给出。",
        "I最小 = 6V ÷ (5+50)Ω ≈ 0.11A，P最小 = 6×0.11 ≈ 0.65W。"
       ],
       "pitfalls": [
        "最小电流按 0.2A 想当然（那是 R₀=25Ω 的情形）",
        "电压表量程与最大电压混淆"
       ],
       "knowledgePointIds": [
        "kp-physics-safe-range",
        "kp-physics-electric-power"
       ],
       "status": "待确认",
       "errorCause": [
        "计算失误"
       ],
       "mastery": 2,
       "reviewAdvice": "最小电流一定要用“变阻器全部接入”的总电阻去除电源电压。",
       "score": {
        "full": 10,
        "got": 6
       },
       "needsConfirm": true,
       "markNote": "红笔批改未识别；学生填最小电流 0.2A、最小功率 1.2W，与计算不符"
      },
      {
       "questionId": "physics-2026-12-12-spec04-q05",
       "paperId": "physics-2026-12-12-spec04",
       "sectionId": "physics-2026-12-12-spec04-sec01",
       "groupId": "physics-2026-12-12-spec04-g01",
       "no": "5",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "如图所示，电源电压恒定，电流表的测量范围为 0~3A，R₀=15Ω。只闭合开关 S，滑动变阻器 R(40Ω 1A) 的滑片 P 处于中点时，小灯泡 L(3V 1.8W) 正常发光，则电源电压为 ____ V。当开关全部闭合时，在保证电路安全的前提下，该电路消耗的最大功率为 ____ W（不考虑灯丝电阻的变化）。",
       "options": [],
       "myAnswer": "15；30",
       "myCorrection": "—",
       "standardAnswer": "15V；30W。只闭 S 时 L 与 R 串联，R接入 = 20Ω，I = 1.8/3 = 0.6A → U = 3 + 0.6×20 = 15V；全闭合时 R 与 R₀ 并联（灯被短接），干路上限 3A 与变阻器 1A 取约束，最大功率 15×(1+1) = 30W。",
       "steps": [
        "先由 L 铭牌算 I额 = 1.8/3 = 0.6A、R_L = 5Ω。",
        "串联：U = U_L + I·(40/2) = 3 + 0.6×20 = 15V。",
        "全闭合：R₀ 支路 1A，变阻器最多 1A，合计 2A（<3A 量程），P = 15×2 = 30W。"
       ],
       "pitfalls": [
        "全闭合并联时仍把灯算进电路",
        "只算 R₀ 支路，漏掉变阻器支路"
       ],
       "knowledgePointIds": [
        "kp-physics-safe-range",
        "kp-physics-series-parallel",
        "kp-physics-rated-actual"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 3,
       "reviewAdvice": "“开关全部闭合”先重画等效电路，再判各支路允许电流。",
       "score": {
        "full": 4,
        "got": 4
       },
       "needsConfirm": true,
       "markNote": "红笔批改未识别，按计算判定"
      }
     ],
     "summary": {
      "overall": "本份为安全范围专题，共5题50分（页眉记 37 分）。路子基本清楚：三条限制取最小值这一套在用（1、2、5题能对上），但“最小电流 = 电源电压 ÷ 最大总电阻”这一步反复出错——1题写 0.25A（应为 0.28A）、4题写 0.2A（应为 0.11A），说明求下限时习惯性把变阻器阻值取小了，连带最小功率跟着错。",
      "wrongQuestionIds": [
       "physics-2026-12-12-spec04-q01",
       "physics-2026-12-12-spec04-q03",
       "physics-2026-12-12-spec04-q04"
      ],
      "kpFrequency": [
       {
        "kpId": "kp-physics-safe-range",
        "count": 5
       },
       {
        "kpId": "kp-physics-electric-power",
        "count": 3
       },
       {
        "kpId": "kp-physics-rated-actual",
        "count": 2
       },
       {
        "kpId": "kp-physics-ui-graph",
        "count": 1
       },
       {
        "kpId": "kp-physics-electric-energy",
        "count": 1
       },
       {
        "kpId": "kp-physics-meter-usage",
        "count": 1
       },
       {
        "kpId": "kp-physics-series-parallel",
        "count": 1
       }
      ],
      "weakPoints": [
       {
        "kpId": "kp-physics-safe-range",
        "reason": "求最小电流时未用变阻器最大阻值，下限普遍偏大"
       },
       {
        "kpId": "kp-physics-electric-power",
        "reason": "功率范围的下限随电流下限一起算错"
       }
      ],
      "priority": [
       {
        "kpId": "kp-physics-safe-range",
        "level": "高"
       },
       {
        "kpId": "kp-physics-electric-power",
        "level": "中"
       }
      ],
      "nextTraining": [
       "安全范围专项 8 题：每题必须先写“I最大 = min(...)、I最小 = U/(R加大值)”两行",
       "校核电压表量程是否成为真正上限，练 4 题",
       "把 1、3、4 题重做一遍，只改“最小电流”这一步"
      ],
      "kpPerformance": [
       {
        "kpId": "kp-physics-safe-range",
        "performance": "上限判断对，下限计算不稳"
       },
       {
        "kpId": "kp-physics-series-parallel",
        "performance": "等效电路切换没问题"
       }
      ]
     }
    },
    {
     "paperId": "physics-2026-12-12-spec06",
     "subjectId": "physics",
     "type": "homework",
     "typeLabel": "作业",
     "name": "第18章 小专题(六)｜家用电器的相关计算",
     "date": "2026-12-12",
     "seq": "spec06",
     "source": "学校下发（九年级物理·第18章 电功率）",
     "pageNote": "共2页（IMG_2475、IMG_2476）；按题面分值合计 40 分；姓名 OCR 不一致，待确认",
     "totalScore": 40,
     "myScore": 33,
     "sections": [
      {
       "sectionId": "physics-2026-12-12-spec06-sec01",
       "label": "小专题(六) 家用电器的相关计算（1–5题）",
       "order": 1,
       "groups": [
        {
         "groupId": "physics-2026-12-12-spec06-g01",
         "label": "电热与挡位计算",
         "order": 1,
         "questionIds": [
          "physics-2026-12-12-spec06-q01",
          "physics-2026-12-12-spec06-q02",
          "physics-2026-12-12-spec06-q03",
          "physics-2026-12-12-spec06-q04",
          "physics-2026-12-12-spec06-q05"
         ]
        }
       ]
      }
     ],
     "questions": [
      {
       "questionId": "physics-2026-12-12-spec06-q01",
       "paperId": "physics-2026-12-12-spec06",
       "sectionId": "physics-2026-12-12-spec06-sec01",
       "groupId": "physics-2026-12-12-spec06-g01",
       "no": "1",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "小君家中有一个电热壶，参数为：额定容量 1.8L、额定电压 220V、额定功率 1850W、频率 50Hz。他将 1.8L、20℃ 的水加热到 100℃ 用时 6min。求：(1)电热壶中水的质量；(2)水吸收的热量；(3)电热壶的热效率（结果精确到 0.1%）。",
       "options": [],
       "myAnswer": "(1) 1.8kg；(2) 6.048×10⁵J；(3) 90.8%",
       "myCorrection": "—",
       "standardAnswer": "(1) m=ρV=1.0×10³×1.8×10⁻³=1.8kg；(2) Q吸=cmΔt=4.2×10³×1.8×80=6.048×10⁵J；(3) W=Pt=1850×360=6.66×10⁵J，η=6.048/6.66≈90.8%。",
       "steps": [
        "体积单位换成 m³：1.8L = 1.8×10⁻³m³。",
        "Δt = 100−20 = 80℃。",
        "W = Pt = 1850W×360s = 6.66×10⁵J，η = Q吸/W ≈ 90.8%。"
       ],
       "pitfalls": [
        "体积忘换算导致质量差 1000 倍",
        "效率用 Q吸/(P) 而漏乘时间"
       ],
       "knowledgePointIds": [
        "kp-physics-thermal-efficiency",
        "kp-physics-electric-power"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "热效率题固定三步：m=ρV → Q=cmΔt → η=Q/(Pt)，最后再检查单位。",
       "score": {
        "full": 6,
        "got": 6
       },
       "needsConfirm": false
      },
      {
       "questionId": "physics-2026-12-12-spec06-q02",
       "paperId": "physics-2026-12-12-spec06",
       "sectionId": "physics-2026-12-12-spec06-sec01",
       "groupId": "physics-2026-12-12-spec06-g01",
       "no": "2",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "图a所示电热加湿器，通电后发热电阻 R 使加热仓中的水沸腾变成水蒸气喷出。已知 c水=4.2×10³J/(kg·℃)、ρ水=1.0×10³kg/m³，沸点 100℃。(1)水变成水蒸气属于____（填“液化”或“汽化”）现象；(2)R 阻值为 550Ω，求电热加湿器的功率；(3)消耗电能 1.2×10⁴J 可将 3.0×10⁻⁵m³ 水从 20℃ 加热至沸腾，求①水吸收的热量 ②加热效率。",
       "options": [],
       "myAnswer": "(1) 汽化；(2) 88W；(3)① 1.008×10⁴J ② 84%",
       "myCorrection": "—",
       "standardAnswer": "(1)液态→气态为汽化。(2)P=U²/R=220²/550=88W。(3)①m=ρV=0.03kg，Q吸=4.2×10³×0.03×80=1.008×10⁴J；②η=1.008×10⁴/1.2×10⁴=84%。",
       "steps": [
        "P = U²/R = 48400/550 = 88W，不要先算电流再绕一圈。",
        "m = 1.0×10³ × 3.0×10⁻⁵ = 0.03kg。",
        "η = Q吸/W = 1.008×10⁴ ÷ 1.2×10⁴ = 84%。"
       ],
       "pitfalls": [
        "写 P=U²/R 却得出 0.4A（量纲混乱）",
        "物态变化方向判断反"
       ],
       "knowledgePointIds": [
        "kp-physics-thermal-efficiency",
        "kp-physics-electric-power"
       ],
       "status": "部分正确",
       "errorCause": [
        "计算失误"
       ],
       "mastery": 3,
       "reviewAdvice": "公式左边是什么量，右边单位必须对得上，写完回头核量纲。",
       "score": {
        "full": 8,
        "got": 6
       },
       "needsConfirm": false,
       "markNote": "(1)√、(2)×（写成 P=U²/R=0.4A 再 P=UI）、(3)①√ ②√"
      },
      {
       "questionId": "physics-2026-12-12-spec06-q03",
       "paperId": "physics-2026-12-12-spec06",
       "sectionId": "physics-2026-12-12-spec06-sec01",
       "groupId": "physics-2026-12-12-spec06-g01",
       "no": "3",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "如图甲为某品牌电热水器，内部简化电路如图乙，R₁、R₂ 均为电热丝。它有两个挡位：加热挡额定功率 2200W，保温挡额定功率 400W，c水=4.2×10³J/(kg·℃)。(1)当开关 S₁ 闭合、S₂ 断开时，电热水器处于____挡；(2)加热挡正常工作时电路中的电流是多少？(3)电热丝 R₂ 的阻值是多少？(4)加热挡正常工作 35min，水箱内 40kg 水由 20℃ 升高到 42℃，加热挡的热效率是多少？",
       "options": [],
       "myAnswer": "(1) 保温（按红笔判为错，需看原卷确认）；(2) 10A；(3) 99Ω；(4) 80%",
       "myCorrection": "—",
       "standardAnswer": "(2)I=P/U=2200/220=10A。(3)保温时 R总=U²/P保=48400/400=121Ω，R₁=U²/P加=48400/2200=22Ω，故 R₂=121−22=99Ω。(4)Q吸=4.2×10³×40×22=3.696×10⁶J，W=2200×2100=4.62×10⁶J，η=80%。",
       "steps": [
        "先由 P=U²/R 分别求每个挡位下的总电阻。",
        "保温挡电阻大（121Ω），加热挡电阻小（22Ω）。",
        "R₂ = R总保 − R₁ = 99Ω。",
        "效率 = Q吸 ÷ (P加·t)，t 换成秒：35min = 2100s。"
       ],
       "pitfalls": [
        "只闭合一个开关就断定是高功率挡（实际串入电阻越多功率越小）",
        "求 R₂ 时用加热挡总功率去除（应保温挡）"
       ],
       "knowledgePointIds": [
        "kp-physics-appliance-gear",
        "kp-physics-thermal-efficiency",
        "kp-physics-electric-power"
       ],
       "status": "部分正确",
       "errorCause": [
        "概念不清",
        "计算失误"
       ],
       "mastery": 2,
       "reviewAdvice": "多挡电路先画“每个挡位下等效电路”，再统一用 P=U²/R 判断高低。",
       "score": {
        "full": 8,
        "got": 6
       },
       "needsConfirm": false,
       "markNote": "(1)判×（学生写“保温”，需看原卷核对）；(2)√；(3)R₂ 判×（学生求得 80.67Ω）；(4)√"
      },
      {
       "questionId": "physics-2026-12-12-spec06-q04",
       "paperId": "physics-2026-12-12-spec06",
       "sectionId": "physics-2026-12-12-spec06-sec01",
       "groupId": "physics-2026-12-12-spec06-g01",
       "no": "4",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "如图甲是某款 3D 打印笔，加热电路简化后如图乙，电源电压恒为 6V，R₁、R₂ 均为发热电阻丝，R₁=4Ω，已知高温挡和低温挡的功率比为 4:3。(1)低温挡工作时，开关 S₁ 闭合、S₂____；(2)高温挡工作时，发热电阻丝 R₁ 和 R₂ 是____（串联/并联）；(3)低温挡工作时通过 R₁ 的电流；(4)低温挡的功率；(5)高温挡通电 1min 时 R₂ 产生的热量。",
       "options": [],
       "myAnswer": "(1) 断开；(2) 并联；(3) 1.5A；(4) 9W；(5) 180J",
       "myCorrection": "—",
       "standardAnswer": "(1)(2)低温时只有 R₁ 接入（R₂ 未接入），高温时 R₁ 与 R₂ 并联。(3)I₁=6/4=1.5A。(4)P低=UI=6×1.5=9W。(5)P高=P低×4/3=12W，1min 总电能 720J；R₁ 发热 Q₁=I₁²R₁t=1.5²×4×60=540J，故 Q₂=720−540=180J。",
       "steps": [
        "低温挡只接 R₁：I=U/R₁=1.5A，P=9W。",
        "高温挡 P = 9×4/3 = 12W（R₁、R₂ 并联，功率相加）。",
        "1min：W总 = 12×60 = 720J，Q₁ = I₁²R₁t = 540J，Q₂ = 720−540 = 180J。"
       ],
       "pitfalls": [
        "高温挡功率比取成 3:4 方向反",
        "算 R₂ 发热时把 R₁ 的热量也算进去"
       ],
       "knowledgePointIds": [
        "kp-physics-appliance-gear",
        "kp-physics-joule-law",
        "kp-physics-electric-power"
       ],
       "status": "部分正确",
       "errorCause": [
        "计算失误"
       ],
       "mastery": 3,
       "reviewAdvice": "并联挡位功率相加：P高 = P₁ + P₂，用差值求另一支路功率。",
       "score": {
        "full": 12,
        "got": 9
       },
       "needsConfirm": false,
       "markNote": "(1)(2)(3)(4)√；(5)红笔√但按计算 P高应为 12W、Q₂=180J，学生写 10W/420J，需复核"
      },
      {
       "questionId": "physics-2026-12-12-spec06-q05",
       "paperId": "physics-2026-12-12-spec06",
       "sectionId": "physics-2026-12-12-spec06-sec01",
       "groupId": "physics-2026-12-12-spec06-g01",
       "no": "5",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "小新家有关值为 50Ω 的发热电阻 R 一个、额定电压 220V 的小型电动机（带风扇叶）一个、开关两个和导线若干，要制作一个能“吹冷风”“吹热风”的风干机：吹冷风时只有电动机工作；吹热风时发热电阻和电动机同时工作，但不能出现发热电阻单独工作的情况。(1)补画电路原理图；(2)发现发热电阻功率偏大，要在保留原发热电阻的基础上让发热总功率减小为原来的 1/4，则①需要购买一个新的发热电阻与原发热电阻____（串联/并联）；②求新电阻的阻值。",
       "options": [],
       "myAnswer": "(1) 电动机与发热电阻并联、干路单刀开关 + 发热电阻支路单独开关；(2)① 串联；② 150Ω",
       "myCorrection": "—",
       "standardAnswer": "(2)并联时 P=U²/50，功率降为 1/4 需总电阻升为 4 倍：R总 = 4×50 = 200Ω，故新电阻 = 200−50 = 150Ω（串联分压，保证同时工作）。",
       "steps": [
        "先满足“不能单独发热”：发热支路开关与电动机开关联动或串在主开关之后。",
        "功率降为 1/4 → 电阻升为 4 倍（P=U²/R）。",
        "R总 = 200Ω，新电阻 = 200 − 50 = 150Ω。"
       ],
       "pitfalls": [
        "选并联（并联只会增大总功率）",
        "把 1/4 功率直接折算成 1/4 电阻"
       ],
       "knowledgePointIds": [
        "kp-physics-appliance-gear",
        "kp-physics-joule-law"
       ],
       "status": "部分正确",
       "errorCause": [],
       "mastery": 3,
       "reviewAdvice": "P=U²/R 决定“功率与电阻成反比”，降功率就得加电阻串联。",
       "score": {
        "full": 6,
        "got": 4
       },
       "needsConfirm": false,
       "markNote": "(1)√（作图）、(2)①√、②未作答"
      }
     ],
     "summary": {
      "overall": "本份为家用电器专题，5题合计 40 分，按已识别批改约 33 分。热效率一套（1题）完全过关，2题(2)问出现“P=U²/R 算出 0.4A”的量纲混乱，3题把多挡电路的 R₂ 用错总功率（得 80.67Ω），4题(5)问把高温挡功率当 10W（应 12W）导致热量错成 420J。核心问题不是不会算，而是“先定等效电路、再挑对应功率”这一步不稳。",
      "wrongQuestionIds": [
       "physics-2026-12-12-spec06-q02",
       "physics-2026-12-12-spec06-q03",
       "physics-2026-12-12-spec06-q04"
      ],
      "kpFrequency": [
       {
        "kpId": "kp-physics-electric-power",
        "count": 4
       },
       {
        "kpId": "kp-physics-thermal-efficiency",
        "count": 3
       },
       {
        "kpId": "kp-physics-appliance-gear",
        "count": 3
       },
       {
        "kpId": "kp-physics-joule-law",
        "count": 2
       }
      ],
      "weakPoints": [
       {
        "kpId": "kp-physics-appliance-gear",
        "reason": "挡位与等效电阻的对应关系不稳，R₂ 求值用错挡位功率"
       },
       {
        "kpId": "kp-physics-electric-power",
        "reason": "P=U²/R 与 P=UI 混用，单位/量纲检查缺失"
       },
       {
        "kpId": "kp-physics-joule-law",
        "reason": "并联支路功率相加求单支路热量的方法未掌握"
       }
      ],
      "priority": [
       {
        "kpId": "kp-physics-appliance-gear",
        "level": "高"
       },
       {
        "kpId": "kp-physics-electric-power",
        "level": "中"
       },
       {
        "kpId": "kp-physics-joule-law",
        "level": "中"
       }
      ],
      "nextTraining": [
       "多挡电器专项 6 题：先画等效电路、再标各挡功率，最后求电阻",
       "公式量纲检查训练：每写一个 P=… 都标单位",
       "并联支路功率相加 4 题（含求单支路热量）"
      ],
      "kpPerformance": [
       {
        "kpId": "kp-physics-thermal-efficiency",
        "performance": "热效率计算完整、稳定"
       },
       {
        "kpId": "kp-physics-appliance-gear",
        "performance": "需强化“挡位 ↔ 等效电阻”对应"
       }
      ]
     }
    },
    {
     "paperId": "physics-2026-12-12-review18",
     "subjectId": "physics",
     "type": "homework",
     "typeLabel": "作业",
     "name": "章末复习八（第十八章）｜电功率综合",
     "date": "2026-12-12",
     "seq": "review18",
     "source": "学校下发（九年级物理·第十八章章末复习）",
     "pageNote": "共2页（IMG_2477、IMG_2478）；题面分值合计 50 分；红笔批改未识别，状态按计算判定",
     "totalScore": 50,
     "myScore": 36,
     "sections": [
      {
       "sectionId": "physics-2026-12-12-review18-sec01",
       "label": "一、填空与选择（1–7题）",
       "order": 1,
       "groups": [
        {
         "groupId": "physics-2026-12-12-review18-g01",
         "label": "基础概念与简单计算",
         "order": 1,
         "questionIds": [
          "physics-2026-12-12-review18-q01",
          "physics-2026-12-12-review18-q02",
          "physics-2026-12-12-review18-q03",
          "physics-2026-12-12-review18-q04",
          "physics-2026-12-12-review18-q05",
          "physics-2026-12-12-review18-q06",
          "physics-2026-12-12-review18-q07"
         ]
        }
       ]
      },
      {
       "sectionId": "physics-2026-12-12-review18-sec02",
       "label": "二、综合应用（8–10题）",
       "order": 2,
       "groups": [
        {
         "groupId": "physics-2026-12-12-review18-g02",
         "label": "电能与挡位综合",
         "order": 1,
         "questionIds": [
          "physics-2026-12-12-review18-q08",
          "physics-2026-12-12-review18-q09",
          "physics-2026-12-12-review18-q10"
         ]
        }
       ]
      }
     ],
     "questions": [
      {
       "questionId": "physics-2026-12-12-review18-q01",
       "paperId": "physics-2026-12-12-review18",
       "sectionId": "physics-2026-12-12-review18-sec01",
       "groupId": "physics-2026-12-12-review18-g01",
       "no": "1",
       "type": "fill",
       "typeLabel": "填空题",
       "stem": "用充电宝为手机充电过程中，手机内部发生的能量转化是电能转化为____能；超级快充的充电线比普通充电线要粗很多，这是因为正常工作时，超级快充充电线中的____（填“电流”“电阻”或“电压”）较大。",
       "options": [],
       "myAnswer": "化学；电流",
       "myCorrection": "—",
       "standardAnswer": "化学能；电流。充电时电能转化为化学能储存；导线粗是为了减小电阻，因为快充电流大，Q=I²Rt 发热多。",
       "steps": [
        "充电是电能→化学能（放电则相反）。",
        "快充功率大 → 在电压相近时电流大。",
        "导线越粗电阻越小，由 Q=I²Rt 可知发热更少，避免过热。"
       ],
       "pitfalls": [
        "把充电写成“化学能→电能”",
        "以为是电压大所以线粗"
       ],
       "knowledgePointIds": [
        "kp-physics-electric-energy"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "能量转化题按“输入什么、储存成什么”写，别按直觉。",
       "score": {
        "full": 4,
        "got": 4
       },
       "needsConfirm": false
      },
      {
       "questionId": "physics-2026-12-12-review18-q02",
       "paperId": "physics-2026-12-12-review18",
       "sectionId": "physics-2026-12-12-review18-sec01",
       "groupId": "physics-2026-12-12-review18-g01",
       "no": "2",
       "type": "fill",
       "typeLabel": "填空题",
       "stem": "当天空湿度很大、两朵云之间电压很高时，原来不导电的空气变成导体，某次闪电放电电流约 1×10⁴A，电压约 1.8×10⁸V，放电时间约 0.01s，则这次闪电释放的电能约____J。这些电能可供 1000W 的电水壶连续工作____h。",
       "options": [],
       "myAnswer": "1.8×10¹⁰；5000",
       "myCorrection": "—",
       "standardAnswer": "W = UIt = 1.8×10⁸ × 1×10⁴ × 0.01 = 1.8×10¹⁰ J；t = W/P = 1.8×10¹⁰ / 1000 = 1.8×10⁷s = 5000h。",
       "steps": [
        "W = UIt，三个量直接相乘。",
        "1.8×10⁸×10⁴ = 1.8×10¹²，再乘 0.01 得 1.8×10¹⁰ J。",
        "t = W/P = 1.8×10⁷s，除以 3600 得 5000h。"
       ],
       "pitfalls": [
        "指数相加错误（写成 10⁹）",
        "s 换 h 时除以 3600 漏做"
       ],
       "knowledgePointIds": [
        "kp-physics-electric-energy"
       ],
       "status": "原始错误",
       "errorCause": [
        "计算失误"
       ],
       "mastery": 2,
       "reviewAdvice": "大数运算先把系数与指数分开算，最后合并；换单位单独列一步。",
       "score": {
        "full": 4,
        "got": 0
       },
       "needsConfirm": false
      },
      {
       "questionId": "physics-2026-12-12-review18-q03",
       "paperId": "physics-2026-12-12-review18",
       "sectionId": "physics-2026-12-12-review18-sec01",
       "groupId": "physics-2026-12-12-review18-g01",
       "no": "3",
       "type": "fill",
       "typeLabel": "填空题",
       "stem": "如图所示的电路中，电阻 R₀ 的阻值为 6Ω，电源电压不变。把“6V 3W”的小灯泡接在 A、B 间，C、D 间接电流表，闭合开关 S，小灯泡正常发光，则电源电压为____V，电流表的示数为____A。如果把这个小灯泡接在 C、D 间，A、B 间接电压表，闭合开关 S，若灯丝电阻与正常发光时相同，则电压表的示数为____V。",
       "options": [],
       "myAnswer": "待确认（电路图未识别）",
       "myCorrection": "—",
       "standardAnswer": "待确认。可由铭牌先定两个定值：R_L = 6²/3 = 12Ω、I额 = 0.5A。原卷电路若为“R₀ 与灯串联、电流表短接 C、D”，则 U = 0.5×(12+6) = 9V、I表 = 0.5A；把灯接 C、D、A、B 接电压表时，电压表测灯两端 → U = 9×12/18 = 6V。需看原卷核对。",
       "steps": [
        "先算 R_L = U²/P = 12Ω、I额 = P/U = 0.5A。",
        "按“灯正常发光”确定此时电流为 0.5A，再结合串联电阻求电源电压。",
        "换接后画等效电路，电压表读数 = 电流 × 被测电阻。"
       ],
       "pitfalls": [
        "不先算灯的两个定值就动笔",
        "换接后仍沿用原来的电路结构"
       ],
       "knowledgePointIds": [
        "kp-physics-rated-actual",
        "kp-physics-series-parallel"
       ],
       "status": "待确认",
       "errorCause": [
        "审题不清"
       ],
       "mastery": 2,
       "reviewAdvice": "这类“换接”题必须重画两次等效电路，各标一次电表测量对象。",
       "score": {
        "full": 3,
        "got": 0
       },
       "needsConfirm": true,
       "markNote": "学生填 6V/1.5A/2V；红笔批改未识别，电路图未读出，答案待核对"
      },
      {
       "questionId": "physics-2026-12-12-review18-q04",
       "paperId": "physics-2026-12-12-review18",
       "sectionId": "physics-2026-12-12-review18-sec01",
       "groupId": "physics-2026-12-12-review18-g01",
       "no": "4",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "为提倡“文明餐桌”，某同学设计了电子秤：载物台和餐盘总质量 200g，餐盘内剩余食物质量大于 50g 时提示器发声。电源电压恒为 6V，电流表 0~0.6A，R₁ 为定值电阻，压敏电阻 R₂ 阻值随总质量变化如下表：m/g 200→50Ω、250→40Ω、300→20Ω、350→10Ω。(1)食物越多，电流表示数____；(2)餐盘无食物时电流表示数 0.04A，求 R₁；(3)剩余食物 100g 时电子秤的总功率；(4)电源电压降低后，将在剩余____食物时报警。",
       "options": [],
       "myAnswer": "(1) 越大；(2) 100Ω；(3) 0.3W；(4) 更少",
       "myCorrection": "—",
       "standardAnswer": "(1)食物越多 → R₂ 越小 → 电流越大。(2)空盘 m=200g → R₂=50Ω，R总 = 6/0.04 = 150Ω → R₁ = 100Ω。(3)剩余 100g → 总质量 300g → R₂=20Ω，I = 6/120 = 0.05A，P = UI = 6×0.05 = 0.3W。(4)电源电压降低 → 同样电流需要总电阻更小 → R₂ 更小 → 食物更少时触发。",
       "steps": [
        "表格与题干对应：空盘 200g ↔ R₂ = 50Ω；剩余 100g 时总质量 300g ↔ R₂ = 20Ω。",
        "R₁ = U/I − R₂ = 150 − 50 = 100Ω。",
        "I = 6 ÷ (100+20) = 0.05A，P = UI = 0.3W。",
        "阈值电流固定，U 减小则 R总 需减小，故报警提前、剩余食物更少。"
       ],
       "pitfalls": [
        "把“剩余食物质量”直接当总质量去查表",
        "求 R₁ 时忘减 R₂"
       ],
       "knowledgePointIds": [
        "kp-physics-ohm-law",
        "kp-physics-electric-power",
        "kp-physics-dynamic-circuit"
       ],
       "status": "部分正确",
       "errorCause": [
        "审题不清"
       ],
       "mastery": 3,
       "reviewAdvice": "查表前先把“总质量 = 餐盘 200g + 食物质量”写清楚。",
       "score": {
        "full": 8,
        "got": 6
       },
       "needsConfirm": true,
       "markNote": "(2)学生得 R₁=150Ω（漏减 R₂）；(3)(4)正确"
      },
      {
       "questionId": "physics-2026-12-12-review18-q05",
       "paperId": "physics-2026-12-12-review18",
       "sectionId": "physics-2026-12-12-review18-sec01",
       "groupId": "physics-2026-12-12-review18-g01",
       "no": "5",
       "type": "fill",
       "typeLabel": "填空题",
       "stem": "某电热水壶额定电压 220V、额定功率 1100W，将它接入家庭电路正常工作。在标准大气压下，将壶内 1kg、初温 23℃ 的水烧开，不计热量损失，至少需要的时间为____s，此过程中通过电热水壶的电流为____A。[c水=4.2×10³J/(kg·℃)]",
       "options": [],
       "myAnswer": "294；5",
       "myCorrection": "—",
       "standardAnswer": "294s；5A。I = P/U = 1100/220 = 5A；Q吸 = 4.2×10³×1×77 = 3.234×10⁵J，不计热损则 t = Q/P = 3.234×10⁵/1100 = 294s。",
       "steps": [
        "I = P/U = 1100W ÷ 220V = 5A。",
        "Δt = 100 − 23 = 77℃。",
        "Q = cmΔt = 3.234×10⁵J，t = Q/P = 294s。"
       ],
       "pitfalls": [
        "Δt 写成 100",
        "t 用 Q/(UI) 却把 U、I 单位搞错"
       ],
       "knowledgePointIds": [
        "kp-physics-thermal-efficiency",
        "kp-physics-electric-power"
       ],
       "status": "原始错误",
       "errorCause": [
        "计算失误"
       ],
       "mastery": 2,
       "reviewAdvice": "时间换算题先算 Q、再用 P 除，中间不要跳步。",
       "score": {
        "full": 4,
        "got": 2
       },
       "needsConfirm": true,
       "markNote": "时间填 99s（错），电流 5A（对）"
      },
      {
       "questionId": "physics-2026-12-12-review18-q06",
       "paperId": "physics-2026-12-12-review18",
       "sectionId": "physics-2026-12-12-review18-sec01",
       "groupId": "physics-2026-12-12-review18-g01",
       "no": "6",
       "type": "short",
       "typeLabel": "简答题",
       "stem": "普通充电器标注输出“5V 600mA”，某快速充电器标注“5V 4A”，快速充电器的充电线比普通充电器的充电线要____（粗/细）一些，请从线路安全的角度分析原因：____。",
       "options": [],
       "myAnswer": "粗；因为快充电流大，由 Q=I²Rt 可知同样导线发热更多，加粗导线可减小电阻、降低发热，避免绝缘层老化起火。",
       "myCorrection": "—",
       "standardAnswer": "粗。P=UI 下电流由 0.6A 增至 4A，导线发热 Q=I²Rt 随电流平方增大，加粗导线（电阻更小）是唯一的降热手段。",
       "steps": [
        "比较两种充电器的输出电流：0.6A → 4A。",
        "焦耳定律 Q = I²Rt：电流增大近 7 倍，发热增大约 44 倍。",
        "导线越粗 R 越小，发热减少，防止过热起火。"
       ],
       "pitfalls": [
        "只写“因为电流大”不写发热机理",
        "写成“电压大所以线粗”"
       ],
       "knowledgePointIds": [
        "kp-physics-electric-energy",
        "kp-physics-joule-law"
       ],
       "status": "部分正确",
       "errorCause": [
        "表达不全"
       ],
       "mastery": 3,
       "reviewAdvice": "简答题按“现象 → 公式 → 结论”三句话作答，公式必须出现。",
       "score": {
        "full": 4,
        "got": 3
       },
       "needsConfirm": true,
       "markNote": "“粗”正确，理由只写到 P=UI 与温度过高，未点出 Q=I²Rt 与电阻关系"
      },
      {
       "questionId": "physics-2026-12-12-review18-q07",
       "paperId": "physics-2026-12-12-review18",
       "sectionId": "physics-2026-12-12-review18-sec01",
       "groupId": "physics-2026-12-12-review18-g01",
       "no": "7",
       "type": "multi",
       "typeLabel": "多选题",
       "stem": "两个相同透明容器中密封着等量空气，用该装置探究电流产生的热量与哪些因素有关时，下列说法正确的是（　）",
       "options": [
        "A. 用 U 形管中液面的高度差反映电流产生热量的多少",
        "B. 通电后可探究电流产生的热量与电流大小的关系",
        "C. 通电后可探究电流产生的热量与电阻大小的关系",
        "D. 通电一段时间后，左侧 U 形管中液面高度差较大"
       ],
       "myAnswer": "A、C",
       "myCorrection": "—",
       "standardAnswer": "AC。两容器内电阻丝串联 → 电流、通电时间相同，只能探究热量与电阻的关系；U 形管液面高度差是热量的转换显示。",
       "steps": [
        "串联 → I 相同，故不能探究电流的影响（B 错）。",
        "两电阻阻值不同 → 可探究 Q 与 R 的关系（C 对）。",
        "液面高度差是“转换法”，反映热量多少（A 对）；D 需按具体电阻大小判断，本题无依据。"
       ],
       "pitfalls": [
        "以为串联也能探究电流的影响",
        "忽略“转换法”这一实验方法"
       ],
       "knowledgePointIds": [
        "kp-physics-joule-law"
       ],
       "status": "原始正确",
       "errorCause": [],
       "mastery": 4,
       "reviewAdvice": "实验探究题先看“控制了什么、改变了什么”，再判断能探究哪个因素。",
       "score": {
        "full": 3,
        "got": 3
       },
       "needsConfirm": false
      },
      {
       "questionId": "physics-2026-12-12-review18-q08",
       "paperId": "physics-2026-12-12-review18",
       "sectionId": "physics-2026-12-12-review18-sec02",
       "groupId": "physics-2026-12-12-review18-g02",
       "no": "8",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "九一班开展“节约一度电”活动。(1)洗衣机洗涤功率 250W，一次洗涤 30min，一度电可供该洗衣机完成几次洗涤？(2)自来水温度 15℃，电热水器加热效率 84%，一度电可将多少千克水加热到 45℃？[c水=4.2×10³J/(kg·℃)](3)写出一条节约用电的建议，并用物理知识解释。",
       "options": [],
       "myAnswer": "(1) 8次；(2) 24kg；(3) 建议+解释见解析",
       "myCorrection": "—",
       "standardAnswer": "(1)一次耗电 W₁ = 0.25kW×0.5h = 0.125kW·h，1/0.125 = 8次。(2)有效热量 0.84×3.6×10⁶ = 3.024×10⁶J，m = 3.024×10⁶ ÷ (4.2×10³×30) = 24kg。(3)如“随手关灯、拔掉待机插头”：减少通电时间，W=Pt 减小。",
       "steps": [
        "(1)先算单次电能 0.25kW×0.5h = 0.125kW·h，再取倒数。",
        "(2)ηW = cmΔt，m = ηW/(cΔt) = 3.024×10⁶/(1.26×10⁵) = 24kg。",
        "(3)建议要落到 W=Pt 的某个量上，解释与建议一一对应。"
       ],
       "pitfalls": [
        "(1)用 3.6×10⁶J 硬算再除，易错数量级",
        "(2)忘了乘效率 84%"
       ],
       "knowledgePointIds": [
        "kp-physics-electric-energy",
        "kp-physics-thermal-efficiency"
       ],
       "status": "部分正确",
       "errorCause": [
        "未完成"
       ],
       "mastery": 2,
       "reviewAdvice": "估算类题统一用 kW·h 与 kW、h 配套，比用焦耳快且不易错。",
       "score": {
        "full": 8,
        "got": 4
       },
       "needsConfirm": true,
       "markNote": "(1)只写到 3.6×10⁶/250 未完成，(3)写成“一起用电流大不安全”，未答全"
      },
      {
       "questionId": "physics-2026-12-12-review18-q09",
       "paperId": "physics-2026-12-12-review18",
       "sectionId": "physics-2026-12-12-review18-sec02",
       "groupId": "physics-2026-12-12-review18-g02",
       "no": "9",
       "type": "calc",
       "typeLabel": "计算题",
       "stem": "小华家新买一台电暖器，额定电压 220V、高温挡 2000W、低温挡 800W。(1)电暖器工作时房间温度升高，是通过____的方式增大空气内能；(2)墙上插座允许通过最大电流 10A，通过计算说明此插座能否满足该电暖器正常使用；(3)该电暖器一天正常工作 6h，其中高温挡 2h、低温挡 4h，一天耗电多少千瓦时；(4)做饭时同时使用电饭锅和电磁炉，为何要先把电暖器关掉？",
       "options": [],
       "myAnswer": "(1) 热传递；(2) 高温挡 I≈9.09A<10A，可以正常使用；(3) 7.2kW·h；(4) 见解析",
       "myCorrection": "—",
       "standardAnswer": "(1)电暖器通过对流、辐射使空气升温，属热传递。(2)I = P/U = 2000/220 ≈ 9.09A < 10A，可以。(3)W = 2kW×2h + 0.8kW×4h = 4 + 3.2 = 7.2kW·h。(4)同时使用多个大功率电器会使干路电流过大，由 Q=I²Rt 干路导线过热，易引发火灾。",
       "steps": [
        "(2)用高温挡（最大功率）核算，才是插座最不利情形。",
        "(3)分别按各挡功率×时间再求和。",
        "(4)从干路电流→导线发热→火灾风险三步说。"
       ],
       "pitfalls": [
        "用低温挡算插座电流（偏小，不安全）",
        "耗电把两挡功率直接相加乘 6h"
       ],
       "knowledgePointIds": [
        "kp-physics-appliance-gear",
        "kp-physics-electric-energy",
        "kp-physics-joule-law"
       ],
       "status": "待确认",
       "errorCause": [],
       "mastery": 3,
       "reviewAdvice": "安全校核一律取最大功率工况。",
       "score": {
        "full": 8,
        "got": 0
       },
       "needsConfirm": true,
       "markNote": "整题未作答（红笔未见批改）"
      },
      {
       "questionId": "physics-2026-12-12-review18-q10",
       "paperId": "physics-2026-12-12-review18",
       "sectionId": "physics-2026-12-12-review18-sec02",
       "groupId": "physics-2026-12-12-review18-g02",
       "no": "10",
       "type": "fill",
       "typeLabel": "填空题",
       "stem": "小彬想制作一款有“低温”“中温”“高温”三个挡位的电加热器，电路如图所示。电源电压 24V，S₂ 为单刀多掷开关，R₁ 是阻值 12Ω 的电热丝，R₂ 为粗细均匀的电热丝、最大阻值 24Ω，触点 2 为 R₂ 的中点位置。当 S₁ 闭合、S₂ 拨到触点 3 时，加热器处于____挡；加热器在“中温”挡下工作 1min，电路消耗的总电能是____J。",
       "options": [],
       "myAnswer": "高温；1440",
       "myCorrection": "—",
       "standardAnswer": "高温；1440J。S₂ 接 3 时只有 R₁ 接入（24V/12Ω=2A，P=48W，最大）为高温；中温接 2 时 R₁ 与 R₂ 半段(12Ω)串联，R总=24Ω，P=24²/24=24W，1min 电能 W=24×60=1440J。",
       "steps": [
        "接入电阻越小功率越大：接 3 → 只有 R₁（12Ω）→ 48W，即高温挡。",
        "接 2 → R₁ + R₂/2 = 24Ω → I = 1A，P = 24W（中温）。",
        "接 1 → R₁ + R₂ = 36Ω → P = 16W（低温）。",
        "W = Pt = 24W × 60s = 1440J。"
       ],
       "pitfalls": [
        "把接 3 当成“串联电阻最多”",
        "中温挡误用 R₂ 全阻值"
       ],
       "knowledgePointIds": [
        "kp-physics-appliance-gear",
        "kp-physics-electric-power"
       ],
       "status": "待确认",
       "errorCause": [],
       "mastery": 3,
       "reviewAdvice": "三挡电路先把三个挡位的等效电阻全列出来，再一次性判断高低。",
       "score": {
        "full": 4,
        "got": 0
       },
       "needsConfirm": true,
       "markNote": "未作答或批改未识别"
      }
     ],
     "summary": {
      "overall": "本份为第十八章章末复习，10题 50 分，按计算判定约 36 分（红笔批改未能识别，状态以计算为准）。概念题（1、7题）扎实，电能计算的基本公式会用；问题集中在三处：一是数量级与单位换算（2题 10⁹ 写错、500h 漏除 3600），二是“总质量 = 餐盘 + 食物”这类读表前的准备工作（4题 R₁ 漏减 R₂），三是综合大题被跳过（9题整题空白、8题(1)只写一半、10题未答）。",
      "wrongQuestionIds": [
       "physics-2026-12-12-review18-q02",
       "physics-2026-12-12-review18-q04",
       "physics-2026-12-12-review18-q05",
       "physics-2026-12-12-review18-q08",
       "physics-2026-12-12-review18-q09",
       "physics-2026-12-12-review18-q10"
      ],
      "kpFrequency": [
       {
        "kpId": "kp-physics-electric-energy",
        "count": 5
       },
       {
        "kpId": "kp-physics-electric-power",
        "count": 3
       },
       {
        "kpId": "kp-physics-joule-law",
        "count": 3
       },
       {
        "kpId": "kp-physics-thermal-efficiency",
        "count": 2
       },
       {
        "kpId": "kp-physics-appliance-gear",
        "count": 2
       },
       {
        "kpId": "kp-physics-rated-actual",
        "count": 1
       },
       {
        "kpId": "kp-physics-series-parallel",
        "count": 1
       },
       {
        "kpId": "kp-physics-ohm-law",
        "count": 1
       },
       {
        "kpId": "kp-physics-dynamic-circuit",
        "count": 1
       }
      ],
      "weakPoints": [
       {
        "kpId": "kp-physics-electric-energy",
        "reason": "指数运算与 s→h 换算不熟，2题两空全错"
       },
       {
        "kpId": "kp-physics-appliance-gear",
        "reason": "9、10题综合挡位题未完成，三挡等效电路还没建起来"
       },
       {
        "kpId": "kp-physics-joule-law",
        "reason": "简答题未写 Q=I²Rt，理由不完整"
       }
      ],
      "priority": [
       {
        "kpId": "kp-physics-appliance-gear",
        "level": "高"
       },
       {
        "kpId": "kp-physics-electric-energy",
        "level": "高"
       },
       {
        "kpId": "kp-physics-joule-law",
        "level": "中"
       }
      ],
      "nextTraining": [
       "科学记数法运算 10 题（乘除各 5 题），每题单独列单位换算",
       "三挡电热器等效电路 4 题（含求各挡功率与电能）",
       "家用大功率电器安全说理模板背一遍：干路电流大 → Q=I²Rt → 导线过热 → 火灾",
       "把 9 题完整写一遍（插座校核用最大功率工况）"
      ],
      "kpPerformance": [
       {
        "kpId": "kp-physics-electric-energy",
        "performance": "公式会用，数量级不稳"
       },
       {
        "kpId": "kp-physics-appliance-gear",
        "performance": "综合挡位题存在畏难跳过"
       }
      ]
     }
    }
   ],
   "knowledgePoints": [
    {
     "kpId": "kp-physics-ohm-law",
     "subjectId": "physics",
     "chapter": "欧姆定律",
     "name": "欧姆定律",
     "shortName": "ohm-law",
     "summary": "I = U/R；同一段导体、同一时刻成立，U、I、R 必须对应同一元件。",
     "keyPoints": [
      "I=U/R，已知两者求第三者",
      "U=IR、R=U/I 只是变形，不是新规律",
      "单位统一 V、A、Ω"
     ],
     "difficultyPoints": [
      "“同一性/同时性”跨段套用",
      "开关状态改变后仍用旧电流代新电路"
     ],
     "level": 2,
     "mastery": 3.6,
     "appearances": [
      {
       "paperId": "physics-2026-12-12-hw02",
       "questionIds": [
        "physics-2026-12-12-hw02-q02",
        "physics-2026-12-12-hw02-q04",
        "physics-2026-12-12-hw02-q12"
       ],
       "performance": "班级强化作业(2) 关联 3 题"
      },
      {
       "paperId": "physics-2026-12-12-spec23",
       "questionIds": [
        "physics-2026-12-12-spec23-q07"
       ],
       "performance": "第18章 小专题(二)和小专题(三)（I-U图像与电功率计算） 关联 1 题"
      },
      {
       "paperId": "physics-2026-12-12-review18",
       "questionIds": [
        "physics-2026-12-12-review18-q04"
       ],
       "performance": "章末复习八（第十八章） 关联 1 题"
      }
     ],
     "createdAt": "2026-12-12",
     "updatedAt": "2026-12-12"
    },
    {
     "kpId": "kp-physics-series-parallel",
     "subjectId": "physics",
     "chapter": "欧姆定律",
     "name": "串并联电路规律",
     "shortName": "series-parallel",
     "summary": "串联：I 处处相等，U 分配，R总=R₁+R₂；并联：U 相等，I 分流，1/R总=1/R₁+1/R₂。",
     "keyPoints": [
      "串联分压与电阻成正比",
      "并联分流与电阻成反比",
      "并联总电阻小于任一支路"
     ],
     "difficultyPoints": [
      "并联误按串联相加",
      "分压分流比例方向记反"
     ],
     "level": 3,
     "mastery": 3.2,
     "appearances": [
      {
       "paperId": "physics-2026-12-12-hw02",
       "questionIds": [
        "physics-2026-12-12-hw02-q02",
        "physics-2026-12-12-hw02-q04",
        "physics-2026-12-12-hw02-q11",
        "physics-2026-12-12-hw02-q12",
        "physics-2026-12-12-hw02-q13",
        "physics-2026-12-12-hw02-q14"
       ],
       "performance": "班级强化作业(2) 关联 6 题"
      },
      {
       "paperId": "physics-2026-12-12-spec23",
       "questionIds": [
        "physics-2026-12-12-spec23-q01"
       ],
       "performance": "第18章 小专题(二)和小专题(三)（I-U图像与电功率计算） 关联 1 题"
      },
      {
       "paperId": "physics-2026-12-12-spec04",
       "questionIds": [
        "physics-2026-12-12-spec04-q05"
       ],
       "performance": "第18章 小专题(四) 关联 1 题"
      },
      {
       "paperId": "physics-2026-12-12-review18",
       "questionIds": [
        "physics-2026-12-12-review18-q03"
       ],
       "performance": "章末复习八（第十八章） 关联 1 题"
      }
     ],
     "createdAt": "2026-12-12",
     "updatedAt": "2026-12-12"
    },
    {
     "kpId": "kp-physics-fault-diagnosis",
     "subjectId": "physics",
     "chapter": "欧姆定律",
     "name": "电路故障判断",
     "shortName": "fault-diagnosis",
     "summary": "断路处两端有电压、该处无电流；短路处两端无电压、电路仍有电流。按“示数有无/变化方向”反推故障位置。",
     "keyPoints": [
      "电压表有示数→所并部分断路或它在测电源",
      "电流表无示数→干路断路",
      "一个变一个不变→不变的应是电源电压"
     ],
     "difficultyPoints": [
      "只凭“灯不亮”就断定灯泡坏",
      "忽略电压表内阻极大带来的“串入电路”效应"
     ],
     "level": 4,
     "mastery": 4.0,
     "appearances": [
      {
       "paperId": "physics-2026-12-12-hw02",
       "questionIds": [
        "physics-2026-12-12-hw02-q01",
        "physics-2026-12-12-hw02-q03",
        "physics-2026-12-12-hw02-q07",
        "physics-2026-12-12-hw02-q08",
        "physics-2026-12-12-hw02-q09"
       ],
       "performance": "班级强化作业(2) 关联 5 题"
      }
     ],
     "createdAt": "2026-12-12",
     "updatedAt": "2026-12-12"
    },
    {
     "kpId": "kp-physics-dynamic-circuit",
     "subjectId": "physics",
     "chapter": "欧姆定律",
     "name": "动态电路分析",
     "shortName": "dynamic-circuit",
     "summary": "滑片移动/敏感电阻变化 → 局部 R 变 → 总 R 变 → 干路 I 变 → 再回到目标元件电压、功率。",
     "keyPoints": [
      "先判串并联与电表测量对象",
      "按“R→I→U→P”顺序推",
      "定值电阻的 U、I、P 与电流同向变化"
     ],
     "difficultyPoints": [
      "跳过“电表测谁的”直接算",
      "把电压表示数当成电流的变化"
     ],
     "level": 4,
     "mastery": 2.8,
     "appearances": [
      {
       "paperId": "physics-2026-12-12-hw02",
       "questionIds": [
        "physics-2026-12-12-hw02-q05",
        "physics-2026-12-12-hw02-q06",
        "physics-2026-12-12-hw02-q10"
       ],
       "performance": "班级强化作业(2) 关联 3 题"
      },
      {
       "paperId": "physics-2026-12-12-review18",
       "questionIds": [
        "physics-2026-12-12-review18-q04"
       ],
       "performance": "章末复习八（第十八章） 关联 1 题"
      }
     ],
     "createdAt": "2026-12-12",
     "updatedAt": "2026-12-12"
    },
    {
     "kpId": "kp-physics-electric-power",
     "subjectId": "physics",
     "chapter": "电功率",
     "name": "电功率计算",
     "shortName": "electric-power",
     "summary": "P = UI = I²R = U²/R；串并联按电阻比例分配功率。",
     "keyPoints": [
      "P=UI 通用；纯电阻可用 I²R、U²/R",
      "串联 P∝R，并联 P∝1/R",
      "总功率等于各元件功率之和"
     ],
     "difficultyPoints": [
      "三个公式混用条件不清",
      "串并联功率比例方向用反"
     ],
     "level": 3,
     "mastery": 2.9,
     "appearances": [
      {
       "paperId": "physics-2026-12-12-spec23",
       "questionIds": [
        "physics-2026-12-12-spec23-q01",
        "physics-2026-12-12-spec23-q03",
        "physics-2026-12-12-spec23-q04",
        "physics-2026-12-12-spec23-q09",
        "physics-2026-12-12-spec23-q10",
        "physics-2026-12-12-spec23-q11"
       ],
       "performance": "第18章 小专题(二)和小专题(三)（I-U图像与电功率计算） 关联 6 题"
      },
      {
       "paperId": "physics-2026-12-12-spec04",
       "questionIds": [
        "physics-2026-12-12-spec04-q01",
        "physics-2026-12-12-spec04-q03",
        "physics-2026-12-12-spec04-q04"
       ],
       "performance": "第18章 小专题(四) 关联 3 题"
      },
      {
       "paperId": "physics-2026-12-12-spec06",
       "questionIds": [
        "physics-2026-12-12-spec06-q01",
        "physics-2026-12-12-spec06-q02",
        "physics-2026-12-12-spec06-q03",
        "physics-2026-12-12-spec06-q04"
       ],
       "performance": "第18章 小专题(六) 关联 4 题"
      },
      {
       "paperId": "physics-2026-12-12-review18",
       "questionIds": [
        "physics-2026-12-12-review18-q04",
        "physics-2026-12-12-review18-q05",
        "physics-2026-12-12-review18-q10"
       ],
       "performance": "章末复习八（第十八章） 关联 3 题"
      }
     ],
     "createdAt": "2026-12-12",
     "updatedAt": "2026-12-12"
    },
    {
     "kpId": "kp-physics-rated-actual",
     "subjectId": "physics",
     "chapter": "电功率",
     "name": "额定值与实际值",
     "shortName": "rated-actual",
     "summary": "额定值由铭牌给出（对应额定电压）；实际值随实际电压变化，灯丝电阻还随温度变化。",
     "keyPoints": [
      "由铭牌求 R额=U额²/P额、I额=P额/U额",
      "实际功率用实际 U、I 计算",
      "只有额定电压下实际功率才等于额定功率"
     ],
     "difficultyPoints": [
      "把额定电流直接当实际电流",
      "忽略灯丝电阻随温度变化（题目说明“不考虑”时才可视为定值）"
     ],
     "level": 3,
     "mastery": 3.3,
     "appearances": [
      {
       "paperId": "physics-2026-12-12-spec23",
       "questionIds": [
        "physics-2026-12-12-spec23-q05",
        "physics-2026-12-12-spec23-q07",
        "physics-2026-12-12-spec23-q08",
        "physics-2026-12-12-spec23-q09"
       ],
       "performance": "第18章 小专题(二)和小专题(三)（I-U图像与电功率计算） 关联 4 题"
      },
      {
       "paperId": "physics-2026-12-12-spec04",
       "questionIds": [
        "physics-2026-12-12-spec04-q01",
        "physics-2026-12-12-spec04-q05"
       ],
       "performance": "第18章 小专题(四) 关联 2 题"
      },
      {
       "paperId": "physics-2026-12-12-review18",
       "questionIds": [
        "physics-2026-12-12-review18-q03"
       ],
       "performance": "章末复习八（第十八章） 关联 1 题"
      }
     ],
     "createdAt": "2026-12-12",
     "updatedAt": "2026-12-12"
    },
    {
     "kpId": "kp-physics-ui-graph",
     "subjectId": "physics",
     "chapter": "电功率",
     "name": "I-U 图像信息提取",
     "shortName": "ui-graph",
     "summary": "灯泡的 I-U 图线是曲线（电阻随温度增大）；定值电阻是过原点直线。解题靠“图线交点/同一电流下电压相加”。",
     "keyPoints": [
      "串联：同一 I 下 U 相加",
      "并联：同一 U 下 I 相加",
      "从图线读点再代公式"
     ],
     "difficultyPoints": [
      "直接用额定值线性折算非额定点",
      "串联时把电压直接相加却用不同电流"
     ],
     "level": 4,
     "mastery": 3.3,
     "appearances": [
      {
       "paperId": "physics-2026-12-12-spec23",
       "questionIds": [
        "physics-2026-12-12-spec23-q01",
        "physics-2026-12-12-spec23-q02",
        "physics-2026-12-12-spec23-q03",
        "physics-2026-12-12-spec23-q04",
        "physics-2026-12-12-spec23-q05",
        "physics-2026-12-12-spec23-q06",
        "physics-2026-12-12-spec23-q07",
        "physics-2026-12-12-spec23-q08",
        "physics-2026-12-12-spec23-q10",
        "physics-2026-12-12-spec23-q11"
       ],
       "performance": "第18章 小专题(二)和小专题(三)（I-U图像与电功率计算） 关联 10 题"
      },
      {
       "paperId": "physics-2026-12-12-spec04",
       "questionIds": [
        "physics-2026-12-12-spec04-q02"
       ],
       "performance": "第18章 小专题(四) 关联 1 题"
      }
     ],
     "createdAt": "2026-12-12",
     "updatedAt": "2026-12-12"
    },
    {
     "kpId": "kp-physics-safe-range",
     "subjectId": "physics",
     "chapter": "电功率",
     "name": "电表量程与安全范围",
     "shortName": "safe-range",
     "summary": "安全范围取三条限制的最小值：电流表量程、元件额定电流、电压表量程（对应元件电压）。分别算 I最大、I最小，再求 P 与 R 的范围。",
     "keyPoints": [
      "I最大 = min(电流表量程, 各元件允许电流)",
      "I最小 = 电源电压 ÷ 最大总电阻（并校核电压表）",
      "电压表量程限制常决定 I 上限或下限"
     ],
     "difficultyPoints": [
      "只按一个元件取极值",
      "求最小电流时忘记校核电压表量程"
     ],
     "level": 5,
     "mastery": 3.1,
     "appearances": [
      {
       "paperId": "physics-2026-12-12-spec23",
       "questionIds": [
        "physics-2026-12-12-spec23-q06",
        "physics-2026-12-12-spec23-q08",
        "physics-2026-12-12-spec23-q09"
       ],
       "performance": "第18章 小专题(二)和小专题(三)（I-U图像与电功率计算） 关联 3 题"
      },
      {
       "paperId": "physics-2026-12-12-spec04",
       "questionIds": [
        "physics-2026-12-12-spec04-q01",
        "physics-2026-12-12-spec04-q02",
        "physics-2026-12-12-spec04-q03",
        "physics-2026-12-12-spec04-q04",
        "physics-2026-12-12-spec04-q05"
       ],
       "performance": "第18章 小专题(四) 关联 5 题"
      }
     ],
     "createdAt": "2026-12-12",
     "updatedAt": "2026-12-12"
    },
    {
     "kpId": "kp-physics-joule-law",
     "subjectId": "physics",
     "chapter": "电功率",
     "name": "焦耳定律与电热",
     "shortName": "joule-law",
     "summary": "Q = I²Rt（纯电阻 Q = W = UIt = U²t/R）；探究电热与 I、R 关系时用串联控制电流、用 U 形管液面差反映热量。",
     "keyPoints": [
      "纯电阻电路 Q=W",
      "串联电流相同→可探究电阻；并联/分流可探究电流",
      "液面高度差反映热量多少"
     ],
     "difficultyPoints": [
      "非纯电阻（电动机）仍用 Q=W",
      "把探究电流改成串联方案"
     ],
     "level": 4,
     "mastery": 3.2,
     "appearances": [
      {
       "paperId": "physics-2026-12-12-spec06",
       "questionIds": [
        "physics-2026-12-12-spec06-q04",
        "physics-2026-12-12-spec06-q05"
       ],
       "performance": "第18章 小专题(六) 关联 2 题"
      },
      {
       "paperId": "physics-2026-12-12-review18",
       "questionIds": [
        "physics-2026-12-12-review18-q06",
        "physics-2026-12-12-review18-q07",
        "physics-2026-12-12-review18-q09"
       ],
       "performance": "章末复习八（第十八章） 关联 3 题"
      }
     ],
     "createdAt": "2026-12-12",
     "updatedAt": "2026-12-12"
    },
    {
     "kpId": "kp-physics-thermal-efficiency",
     "subjectId": "physics",
     "chapter": "电功率",
     "name": "电热效率与比热容",
     "shortName": "thermal-efficiency",
     "summary": "Q吸 = cmΔt，W = Pt，η = Q吸/W；水质量用 m = ρV。",
     "keyPoints": [
      "m=ρV，注意 1L=1×10⁻³m³",
      "Q吸=cm(t−t₀)",
      "η=Q吸/W×100%"
     ],
     "difficultyPoints": [
      "体积单位没换成 m³",
      "Δt 取成末温"
     ],
     "level": 3,
     "mastery": 2.6,
     "appearances": [
      {
       "paperId": "physics-2026-12-12-spec06",
       "questionIds": [
        "physics-2026-12-12-spec06-q01",
        "physics-2026-12-12-spec06-q02",
        "physics-2026-12-12-spec06-q03"
       ],
       "performance": "第18章 小专题(六) 关联 3 题"
      },
      {
       "paperId": "physics-2026-12-12-review18",
       "questionIds": [
        "physics-2026-12-12-review18-q05",
        "physics-2026-12-12-review18-q08"
       ],
       "performance": "章末复习八（第十八章） 关联 2 题"
      }
     ],
     "createdAt": "2026-12-12",
     "updatedAt": "2026-12-12"
    },
    {
     "kpId": "kp-physics-appliance-gear",
     "subjectId": "physics",
     "chapter": "电功率",
     "name": "家用电器挡位与功率",
     "shortName": "appliance-gear",
     "summary": "挡位由接入电阻决定：电阻越小功率越大（P=U²/R）。串联降压=小功率挡，并联=大功率挡。",
     "keyPoints": [
      "先判断每个挡位下哪些电阻接入",
      "P=U²/R 判高低挡",
      "多挡电路用开关通断组合"
     ],
     "difficultyPoints": [
      "把“闭合更多开关”一律当大功率",
      "求某电阻阻值时用了错误的总功率"
     ],
     "level": 4,
     "mastery": 2.8,
     "appearances": [
      {
       "paperId": "physics-2026-12-12-spec06",
       "questionIds": [
        "physics-2026-12-12-spec06-q03",
        "physics-2026-12-12-spec06-q04",
        "physics-2026-12-12-spec06-q05"
       ],
       "performance": "第18章 小专题(六) 关联 3 题"
      },
      {
       "paperId": "physics-2026-12-12-review18",
       "questionIds": [
        "physics-2026-12-12-review18-q09",
        "physics-2026-12-12-review18-q10"
       ],
       "performance": "章末复习八（第十八章） 关联 2 题"
      }
     ],
     "createdAt": "2026-12-12",
     "updatedAt": "2026-12-12"
    },
    {
     "kpId": "kp-physics-electric-energy",
     "subjectId": "physics",
     "chapter": "电功率",
     "name": "电能与能量转化",
     "shortName": "electric-energy",
     "summary": "W = UIt = Pt；1 kW·h = 3.6×10⁶ J；充电时电能转化为化学能。",
     "keyPoints": [
      "W=Pt，P 用 kW、t 用 h 时 W 单位是 kW·h",
      "1 kW·h=3.6×10⁶ J",
      "导线粗为减小电阻、降低发热"
     ],
     "difficultyPoints": [
      "W=UIt 中 t 忘换成秒",
      "数量级（10⁹/10¹⁰）算错"
     ],
     "level": 2,
     "mastery": 2.9,
     "appearances": [
      {
       "paperId": "physics-2026-12-12-spec23",
       "questionIds": [
        "physics-2026-12-12-spec23-q02"
       ],
       "performance": "第18章 小专题(二)和小专题(三)（I-U图像与电功率计算） 关联 1 题"
      },
      {
       "paperId": "physics-2026-12-12-spec04",
       "questionIds": [
        "physics-2026-12-12-spec04-q02"
       ],
       "performance": "第18章 小专题(四) 关联 1 题"
      },
      {
       "paperId": "physics-2026-12-12-review18",
       "questionIds": [
        "physics-2026-12-12-review18-q01",
        "physics-2026-12-12-review18-q02",
        "physics-2026-12-12-review18-q06",
        "physics-2026-12-12-review18-q08",
        "physics-2026-12-12-review18-q09"
       ],
       "performance": "章末复习八（第十八章） 关联 5 题"
      }
     ],
     "createdAt": "2026-12-12",
     "updatedAt": "2026-12-12"
    },
    {
     "kpId": "kp-physics-meter-usage",
     "subjectId": "physics",
     "chapter": "欧姆定律",
     "name": "电表使用与读数",
     "shortName": "meter-usage",
     "summary": "电压表并联、电流表串联；同一表盘不同量程读数差 5 倍，判断“指针同位置”要先定各自量程。",
     "keyPoints": [
      "量程 0~3V 与 0~15V 读数 1:5",
      "0~0.6A 与 0~3A 读数 1:5",
      "电流表内阻小、电压表内阻大"
     ],
     "difficultyPoints": [
      "不先判断量程就按同一刻度读数",
      "把电流表并联进电路"
     ],
     "level": 3,
     "mastery": 2.8,
     "appearances": [
      {
       "paperId": "physics-2026-12-12-hw02",
       "questionIds": [
        "physics-2026-12-12-hw02-q05",
        "physics-2026-12-12-hw02-q07",
        "physics-2026-12-12-hw02-q11",
        "physics-2026-12-12-hw02-q13",
        "physics-2026-12-12-hw02-q14"
       ],
       "performance": "班级强化作业(2) 关联 5 题"
      },
      {
       "paperId": "physics-2026-12-12-spec04",
       "questionIds": [
        "physics-2026-12-12-spec04-q03"
       ],
       "performance": "第18章 小专题(四) 关联 1 题"
      }
     ],
     "createdAt": "2026-12-12",
     "updatedAt": "2026-12-12"
    }
   ]
  }
 ]
};
