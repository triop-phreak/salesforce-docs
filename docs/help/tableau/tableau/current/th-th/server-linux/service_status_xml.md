---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d537799a0dd042915781224b63422ed848f6fcdcf47915cb45e14b0878ecb66
title: รับสถานะกระบวนการเป็น XML
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/service_status_xml.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/service_status_xml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e867c5025136feacf5bd0e4d219232a05d8f3678546a67f764b295df60a22cfb
description: Get Tableau Server process status as machine-readable XML.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# รับสถานะกระบวนการเป็น XML

หากต้องการสถานะกระบวนการของเซิร์ฟเวอร์ในเวอร์ชันที่เครื่องอ่านได้ ซึ่งก็คือเวอร์ชันของสถานะในฟอร์แมต XML ให้ใช้ URL ต่อไปนี้:

http://my\_tableau\_server/admin/systeminfo.xml

คุณต้องเข้าสู่ระบบ Tableau Server เพื่อดูสถานะของกระบวนการในแบบที่เครื่องอ่านได้ หรือ[เปิดใช้งานสิทธิ์เข้าถึงจากระยะไกลเอาไว้](https://help.tableau.com/current/server-linux/th-th/service_remote.htm)

เซิร์ฟเวอร์จะแสดงรายงานสถานะที่คล้ายกับต่อไปนี้:

<systeminfo xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <machines>
    <machine name="my\_tableau\_server">
    <repository worker="my\_tableau\_server:8060" status="Active" preferred="false"/>
    <dataengine worker="my\_tableau\_server:27042" status="Active"/>
    <applicationserver worker="my\_tableau\_server:8600" status="Active"/>
    <apiserver worker="my\_tableau\_server:8000" status="Active"/>
    <vizqlserver worker="my\_tableau\_server:9100" status="Active"/>
    <dataserver worker="my\_tableau\_server:9700" status="Active"/>
    <backgrounder worker="my\_tableau\_server:8250" status="Active"/>
    <gateway worker="my\_tableau\_server:80" status="Active"/>
    <searchandbrowse worker="my\_tableau\_server:11000" status="Active"/>
    <cacheserver worker="my\_tableau\_server:6379" status="Active"/>
    <filestore worker="my\_tableau\_server:9345" status="Active" pendingTransfers="0" failedTransfers="0" syncTimestamp="2015-02-27T20:30:48.564Z"/>
    <clustercontroller worker="my\_tableau\_server:12012" status="Active"/>
    <coordination worker="my\_tableau\_server:12000" status="Active"/>
    </machine>
  </machines>
  <service status="Active"/>
</systeminfo>

## ค่าของสถานะใน XML

- <process> worker \- ชื่อของโหนดที่เรียกใช้กระบวนการ และพอร์ตที่กระบวนการใช้
- status \- สถานะของกระบวนการบนโหนด ค่าที่เป็นไปได้คือ: `Active`, `Passive`, `Unlicensed`, `Busy`, `Down`, `ReadOnly`, `ActiveSyncing`, `StatusNotAvailable`, `StatusNotAvailableSyncing`, `NotAvailable`, `DecommisionedReadOnly`, `DecomisioningReadOnly`, และ `DecommissionFailedReadOnly`
- pendingTransfers - จำนวนเวิร์กบุ๊กหรือแหล่งข้อมูลจะแยกโหนดที่ต้องการเพื่อให้ซิงค์อย่างสมบูรณ์ ซึ่งแสดงถึงรายการที่เผยแพร่ไปยังโหนดจัดเก็บไฟล์นี้ และรายการที่เผยแพร่ไปยังโหนดจัดเก็บไฟล์อื่นๆ และจำเป็นต้องคัดลอกไปยังโหนดนี้
- failedTransfers - จำนวนเวิร์กบุ๊กหรือแหล่งข้อมูลที่ถ่ายโอนไปยังโหนดที่จัดเก็บไฟล์นี้ไม่สำเร็จระหว่างงานอัตโนมัติล่าสุด โดยปกติแล้วงานอัตโนมัติจะทำงานทุก 15 ถึง 30 นาที แต่อาจใช้เวลานานกว่านั้นเมื่อถ่ายโอนการแยกข้อมูลจำนวนมากหรือการแยกข้อมูลขนาดใหญ่
    
    การถ่ายโอนไม่สำเร็จ ไม่ได้หมายความว่าเกิดปัญหากับเซิร์ฟเวอร์ Tableau โดยปกติ งานอัตโนมัติที่เกิดซ้ำตามปกติจะถ่ายโอนไฟล์ที่ดำเนินการไม่สำเร็จระหว่างการซิงค์ครั้งก่อน เหตุผลที่การถ่ายโอนไม่สำเร็จจะระบุอยู่ในไฟล์บันทึก
- syncTimestamp - เวลาตาม UTC ของงานอัตโนมัติล่าสุดที่รันและซิงโครไนซ์ไฟล์