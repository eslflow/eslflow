/**
 * Clinical Supervision Satisfaction Survey generator (Google Apps Script).
 *
 * Creates a Google Form for the RN1–RN3 nursing competency development
 * project on stroke patient care (แบบประเมินความพึงพอใจต่อระบบการนิเทศทางคลินิก).
 *
 * How to run:
 *   1. Open https://script.google.com and create a new project.
 *   2. Paste this file's contents into the editor.
 *   3. Run createClinicalSupervisionSurvey() and authorize when prompted.
 *   4. The published and edit URLs are written to the execution log
 *      (View > Logs, or Ctrl/Cmd + Enter).
 */

function createClinicalSupervisionSurvey() {

  var form = FormApp.create("แบบประเมินความพึงพอใจต่อระบบการนิเทศทางคลินิก");

  form.setDescription(
    "โครงการพัฒนาสมรรถนะพยาบาล RN1–RN3 ด้านการดูแลผู้ป่วยโรคหลอดเลือดสมอง\n\n" +
    "โปรดเลือกระดับความพึงพอใจของท่าน\n\n" +
    "5 = มากที่สุด\n" +
    "4 = มาก\n" +
    "3 = ปานกลาง\n" +
    "2 = น้อย\n" +
    "1 = น้อยที่สุด"
  );

  //====================
  // ข้อมูลทั่วไป
  //====================

  form.addTextItem()
      .setTitle("หน่วยงาน")
      .setRequired(true);

  form.addMultipleChoiceItem()
      .setTitle("ระดับพยาบาล")
      .setChoiceValues([
        "RN1",
        "RN2",
        "RN3",
        "อื่น ๆ"
      ])
      .setRequired(true);

  //====================
  // ตารางประเมิน
  //====================

  var grid = form.addGridItem();

  grid.setTitle("ความพึงพอใจต่อระบบการนิเทศ");

  grid.setRows([

"1. ระบบการนิเทศช่วยพัฒนาสมรรถนะในการดูแลผู้ป่วยโรคหลอดเลือดสมอง",

"2. เนื้อหาและกิจกรรมการนิเทศสอดคล้องกับมาตรฐาน Stroke Care",

"3. การนิเทศช่วยลดช่องว่างของสมรรถนะ (Competency Gap)",

"4. ผู้นิเทศให้คำแนะนำที่สามารถนำไปใช้ในการปฏิบัติงานจริง",

"5. ผู้นิเทศเปิดโอกาสให้ซักถามและแลกเปลี่ยนความคิดเห็น",

"6. การสะท้อนผลการปฏิบัติงาน (Reflection) ช่วยให้เกิดการเรียนรู้",

"7. การนิเทศช่วยเพิ่มความมั่นใจในการดูแลผู้ป่วย Stroke",

"8. ระบบการนิเทศช่วยส่งเสริมคุณภาพและความปลอดภัยของผู้ป่วย",

"9. รูปแบบการนิเทศมีความเหมาะสมและมีประสิทธิภาพ",

"10. โดยภาพรวม ท่านมีความพึงพอใจต่อระบบการนิเทศทางคลินิก"

]);

  grid.setColumns([
    "5 มากที่สุด",
    "4 มาก",
    "3 ปานกลาง",
    "2 น้อย",
    "1 น้อยที่สุด"
  ]);

  //====================
  // ข้อเสนอแนะ
  //====================

  form.addParagraphTextItem()
      .setTitle("ข้อเสนอแนะเพิ่มเติม");

  //====================
  // ตั้งค่า
  //====================

  form.setCollectEmail(false);
  form.setProgressBar(true);
  form.setShuffleQuestions(false);

  Logger.log("Google Form URL");
  Logger.log(form.getPublishedUrl());

  Logger.log("Edit URL");
  Logger.log(form.getEditUrl());

}
