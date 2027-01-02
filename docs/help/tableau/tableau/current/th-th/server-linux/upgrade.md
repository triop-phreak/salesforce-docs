---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab2e74887bfff0860b100293f4c80bfcffd934afbaccba91d3d27ce1bce7f430
title: อัปเกรดภาพรวม Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52555c6ae32268fc8066a34683a8113473ac5b04d4e8cb90f524f12212e2e869
description: Overview of upgrading Tableau Server on Windows.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อัปเกรดภาพรวม Tableau Server

หัวข้อในส่วนนี้จะช่วยคุณอัปเกรดการติดตั้ง Tableau Server ที่มีแล้ว หรือบน Linux จะอธิบายขั้นตอนที่แนะนำต่างๆ ของการวางแผนและการทดสอบ_ก่อนจะ_ดำเนินการอัปเกรดจริงๆ โดยมีข้อมูลเกี่ยวกับแนวทางปฏิบัติที่ดีที่สุด รวมถึงขั้นตอนสำหรับการอัปเกรดเซิร์ฟเวอร์โหนดเดียวและการติดตั้งหลายโหนดเมื่อคุณพร้อมที่จะดำเนินการอัปเกรดจริงๆ เราจะระบุอันตรายแอบแฝงที่อาจเกิดขึ้นและช่วยหลีกเลี่ยงไม่ให้เกิดอันตรายเหล่านั้นหากสามารถกระทำได้

**หมายเหตุ:** ใช้ [ตัวนำทางรุ่นของ Tableau](https://public.tableau.com/shared/W2DC294QG?:display_count=n&:origin=viz_share_link) เพื่อค้นหาฟีเจอร์ต่าง ๆ ใน Tableau Desktop, Server และ Prep หรือดูรายการฟีเจอร์ทั้งหมดเมื่อเทียบ Tableau เวอร์ชันปัจจุบันของคุณกับเวอร์ชันที่ใหม่กว่า

กำลังมองหา Tableau Server สำหรับ Windows อยู่ใช่ไหม ดู[อัปเกรดภาพรวม Tableau Server](https://help.tableau.com/current/server/th-th/upgrade.htm "เปิดหัวข้อในแท็บเบราว์เซอร์ใหม่")

### การอัปเกรดระบบปฏิบัติการคอมพิวเตอร์

**สำคัญ:** ระบบปฏิบัติการเวอร์ชันหลักใดๆ หรือการอัปเกรดเคอร์เนลระบบ Linux (ตัวอย่างเช่น: RHEL 7.x เป็น RHEL 8.x) จะต้องดำเนินการโดยใช้แนวทาง Blue/Green **อย่าทำการอัปเกรดเวอร์ชันหลักโดยตรงบนเครื่องที่กำลังใช้งาน Tableau Server อยู่** แม้ว่าคุณจะปฏิบัติตามขั้นตอนต่อไปนี้ แต่ Tableau Server ก็จะอยู่ในสถานะไม่เสถียรหากสามารถเริ่มทำงานได้  
  
**การอัปเกรดเวอร์ชันระบบปฏิบัติการครั้งใหญ่โดยตรงบนเครื่องที่ใช้ Tableau Server จะส่งผลให้เครื่องไม่รองรับ Tableau Server ที่ติดตั้งไว้**  
  
หากต้องการรายละเอียดเกี่ยวกับการอัปเกรดแบบ Blue/Green โปรดดู[การใช้แนวทางสีน้ำเงิน/สีเขียวในการอัปเกรด Tableau Server](https://help.tableau.com/current/server-linux/th-th/server-upgrade-blue-green.htm)

หากคุณกำลังอัปเกรดระบบปฏิบัติการของคอมพิวเตอร์ Tableau Server หรือโหนดในคลัสเตอร์ โปรดตรวจสอบและปฏิบัติตามแนวทางปฏิบัติที่ดีที่สุดสำหรับการอัปเกรด **การอัปเกรดหลัก (ตัวอย่างเช่น:** **RHEL 7.x เป็น RHEL 8.x****) จะต้องดำเนินการโดยใช้แนวทาง Blue/Green** ดูรายละเอียดเพิ่มเติมได้ที่[แนวทางปฏิบัติที่ดีที่สุดสำหรับการอัปเดตคอมพิวเตอร์ Tableau Server ของคุณ](https://help.tableau.com/current/server-linux/th-th/upgrade_best_practices_server.htm) และ[การใช้แนวทางสีน้ำเงิน/สีเขียวในการอัปเกรด Tableau Server](https://help.tableau.com/current/server-linux/th-th/server-upgrade-blue-green.htm)

**สำคัญ:** ตั้งแต่เวอร์ชัน 2026.3 เป็นต้นไป Tableau Server จะติดตั้งบริการที่ต้องใช้ส่วนขยาย pgvector ในฐานข้อมูล PostgreSQL (ที่เก็บ)ระบบได้ติดตั้งส่วนขยายนี้ไว้แล้วตั้งแต่ Tableau Server เวอร์ชัน 2026.2 แต่หากคุณใช้ที่เก็บภายนอก คุณอาจต้องติดตั้งและกำหนดค่าส่วนขยาย pgvector แยกต่างหากหากต้องการข้อมูลเพิ่มเติม โปรดดู[เกี่ยวกับ Tableau Server และส่วนขยาย pgvector ใน PostgreSQL](https://help.tableau.com/current/server-linux/th-th/server_repository_pgvector.htm)

## เลือกเส้นทางการอัปเกรด

### การอัปเกรด Blue/Green

การอัปเกรด Blue/Green เป็นวิธีการอัปเกรดประเภทพิเศษที่ช่วยให้เซิร์ฟเวอร์หยุดทำงานน้อยที่สุด แต่ต้องใช้ทีม IT ที่มีประสบการณ์มากและทรัพยากรเพื่อนำไปใช้งาน ขั้นตอนเหล่านี้อาจไม่เหมาะกับทุกองค์กร แต่สามารถเป็นโซลูชันการอัปเกรดที่ถูกต้องสำหรับผู้ที่มีความรู้ด้านเทคนิคและเจ้าหน้าที่ที่เหมาะสมได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู [การใช้แนวทางสีน้ำเงิน/สีเขียวในการอัปเกรด Tableau Server](https://help.tableau.com/current/server-linux/th-th/server-upgrade-blue-green.htm)

### การอัปเกรดแบบแทนที่

สำหรับขั้นตอนในการอัปเกรด Tableau Server บน Linux โปรดดู[การอัปเกรด Tableau Server (Linux)](https://help.tableau.com/current/server-linux/th-th/sug_plan.htm)

## บทความอื่นๆ ในส่วนนี้