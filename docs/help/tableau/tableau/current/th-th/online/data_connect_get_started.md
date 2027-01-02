---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec7c781dc4874f1502d4950c15a8cfb2d3f3ce68a4f716e0675fea21f14bf5ca
title: วางแผนการปรับใช้ Data Connect
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/data_connect_get_started.md
canonical_url: https://help.tableau.com/current/online/th-th/data_connect_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee421dd7851fb9b8342be6bc56264e29b55bddb0d3b9d43ea38f1c6c03577540
description: Plan a Data Connect deployment, covering infrastructure, networking, and capacity.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# วางแผนการปรับใช้ Data Connect

ตั้งแต่เดือนกันยายน 2025 เป็นต้นไป Tableau Data Connect จะไม่พร้อมใช้งานสําหรับการปรับใช้ใหม่อีกต่อไป เราขอแนะนําให้ลูกค้าปัจจุบันย้ายการปรับใช้ Data Connect ไปยัง[การเชื่อมต่อส่วนตัว](https://help.tableau.com/current/online/th-th/private_connect_migrate_from_bridge.htm)หรือ [Tableau Bridge](https://help.tableau.com/current/online/th-th/data_fresh_sync_section.htm) Data Connect จะเลิกใช้งานในอนาคต

Data Connect เป็นบริการสมัครใช้บริการแบบชำระเงินสำหรับลูกค้า Tableau Cloud Enterprise และ Tableau+ หลังจากที่คุณซื้อ Data Connect แล้ว ผู้ดูแลไซต์จะสามารถกำหนดค่าบริการในหน้าการตั้งค่าของ Tableau Cloud ได้

### ข้อกำหนดโครงสร้างพื้นฐาน

- **การคำนวณ**: ตำแหน่งสำหรับโฮสต์ Data Connect ซึ่งอาจเป็น Bare-Metal หรือ VM และอยู่ในเครือข่ายส่วนตัวหรือในระบบคลาวด์ก็ได้
- **ระบบปฏิบัติการ (OS)**: ระบบปฏิบัติการ Linux ที่รองรับรวมถึงอัปเดตและเป็นแพตช์ล่าสุดแล้ว
- **พื้นที่จัดเก็บ**: พื้นที่จัดเก็บข้อมูลที่จัดสรรไว้เพื่อโฮสต์ OS, Data Connect และการแยกข้อมูลที่สร้างขึ้นเมื่อทำการรีเฟรช
- **เครือข่าย**: หน่วยประมวลผลจะต้องสามารถเชื่อมต่อกับแหล่งข้อมูลของคุณและอีกสองตำแหน่งบนอินเทอร์เน็ตสาธารณะได้

### ข้อมูลจำเพาะของโหนด

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 460px;"></colgroup><tbody><tr><td>จำนวนของโหนด</td><td><p>เวิร์กโหลดการผลิตขั้นต่ำ: สามโหนดต่อเครือข่าย</p><p>เวิร์กโหลดการพัฒนา/ทดสอบขั้นต่ำ: หนึ่งโหนดต่อเครือข่าย</p></td></tr><tr><td>vCPU</td><td>ขั้นต่ำ: 8 vCPU<br>แนะนำ: 16 vCPU ขึ้นไป</td></tr><tr><td>หน่วยความจำ</td><td>ขั้นต่ำ: 16 GB<br>แนะนำ: 64 GB ขึ้นไป</td></tr><tr><td>ปริมาณรูท</td><td><p>ต่ำสุด: 100 GB</p><p>แนะนำ: 200 GB</p></td></tr><tr><td>ปริมาณตัวแปร</td><td><p>ต่ำสุด: 100 GB</p><p>แนะนำ: 200 GB</p></td></tr><tr><td><p>ที่เก็บข้อมูล (สองดิสก์)</p><p><b>สำคัญ</b>: ดิสก์รองต้องเป็นดิสก์ดิบและไม่ได้ฟอร์แมต</p></td><td><p>รูทดิสก์ <br>ขั้นต่ำ: พื้นที่ดิสก์ 200 GB <br>แนะนำ: มากกว่า 300 GB</p><p>ดิสก์รอง<br>ขั้นต่ำ: 200 GB<br>แนะนำ: มากกว่า 500 GB</p></td></tr><tr><td>สิทธิ์</td><td>การเข้าถึงรูทไปยังโฮสต์</td></tr></tbody></table>

### ระบบปฏิบัติการ Linux

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>ดิสทริบิวชันที่รองรับ</td><td>RHEL-8<br>RHEL-9<br>Ubuntu-20.04<br>Ubuntu-22.04</td></tr></tbody></table>

### ข้อกำหนดด้านเครือข่าย

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับคอมโพเนนต์ Data Connect โปรดดู[สถาปัตยกรรม](https://help.tableau.com/current/online/th-th/data_connect_about_overview.htm#Architec)

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>การกรองพร็อกซี</td><td>โปรดดู<a href="https://help.tableau.com/current/online/th-th/to_bridge_security.htm">การกรองพร็อกซีแบบส่งต่อเสริม</a></td></tr><tr><td>การสื่อสารแบบสองทิศทางกับ Tableau Cloud บนพอร์ต 443 (เลเยอร์แอปพลิเคชัน)</td><td rowspan="2">ช่วงที่อยู่ IP จะไม่ซ้ํากันสําหรับแต่ละพ็อด Tableau Cloud หากต้องการพิจารณาช่วงที่อยู่ IP โปรดดู<a href="https://help.tableau.com/current/pro/desktop/th-th/publish_tableau_online_ip_authorization.htm" target="_blank">อนุญาตการเข้าถึงข้อมูลบนระบบคลาวด์ที่เผยแพร่ไปยัง Tableau&nbsp;Cloud</a></td></tr><tr><td>คําขอขาออกสําหรับการตรวจสอบการรับรองบนพอร์ต 80 (เลเยอร์แอปพลิเคชัน)</td></tr><tr><td>การตรวจสอบสิทธิ์ไคลเอนต์ TLS ขาออกบนพอร์ต 443 พร้อมการตรวจสอบสิทธิ์ TLS ร่วมกัน <br>(เลเยอร์การผสมผสาน)</td><td>52.42.211.235<br>52.10.6.79 <br>35.167.70.143</td></tr><tr><td>รายการขาออกของชื่อโดเมนที่มีคุณสมบัติครบถ้วน (FQDN)<br>(เลเยอร์การผสมผสาน)</td><td>tunnel.rafay-edge.net<br>api.rafay.dev<br>control.rafay.dev<br>fluentd-aggr.rafay-edge.net<br>influxdb01.core.rafay-edge.net<br>debug.core.rafay-edge.net<br>edge.core.rafay-edge.net<br>registry.rafay-edge.net<br>app.rafay.dev<br>console.rafay.dev<br>*.connector.kubeapi-proxy.rafay.dev<br>*.user.kubeapi-proxy.rafay.dev<br>event.core.rafay-edge.net<br>repo.rafay-edge.net<br>*.connector.cdrelay.rafay.dev<br>*.user.cdrelay.rafay.dev<br>*.connector.infrarelay.rafay.dev<br>*.user.infrarelay.rafay.dev</td></tr><tr><td><p>เครือข่ายภายใน</p></td><td><p>โหนดคลัสเตอร์จะต้องมีสิทธิ์เข้าถึงเครือข่ายเดียวกันกับแหล่งข้อมูลตามที่ <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> กำหนด</p></td></tr><tr><td><p>กฎเครือข่ายขาเข้า</p><p>หากต้องการเปิดใช้งานการสื่อสารระหว่างโหนดภายในสภาพแวดล้อมของคุณ ให้กำหนดค่ากฎเครือข่ายบนโหนดสำหรับพอร์ตเหล่านี้<br></p></td><td><p>ช่วงพอร์ต:</p><ul><li>53, TCP</li><li>6443, TCP</li><li>2379-2380, TCP</li><li>10250, 10255, TCP</li><li>10259, 10251, TCP</li><li>10257, 10252, TCP</li><li>30000-32767, TCP</li><li>8285, 8472, UDP</li><li>8500, TCP</li><li>8600, UDP</li><li>8301, TCP/UDP</li><li>9099, TCP</li><li>5656, TCP</li><li>4789, UDP</li></ul></td></tr><tr><td>สิทธิ์ Tableau Cloud</td><td>บทบาทผู้ดูแลไซต์และข้อมูลเข้าสู่ระบบเพื่อเข้าถึงแหล่งข้อมูล</td></tr><tr><td>แหล่งข้อมูล</td><td>วิธีตรวจสอบสิทธิ์สำหรับแหล่งข้อมูลที่ Data Connect รองรับในปัจจุบัน รวมถึงเครือข่ายที่สามารถเข้าถึงได้จากคลัสเตอร์</td></tr></tbody></table>

### การเข้าถึงฐานข้อมูล

Data Connect ใช้ตัวเชื่อมต่อ Tableau เพื่อเชื่อมต่อกับฐานข้อมูลต่างๆ เพื่อรักษาข้อมูลให้เป็นปัจจุบัน ตัวเชื่อมต่อเหล่านั้นบางตัวต้องใช้ไดรเวอร์ในการสื่อสารกับฐานข้อมูล หากต้องการใช้ไดรเวอร์สำหรับตัวเชื่อมต่อที่ไคลเอ็นต์รองรับ ไปที่หน้า[การดาวน์โหลดไดรเวอร์](http://www.tableau.com/th-th/support/drivers)และกรองเป็น Linux Data Connect รองรับเฉพาะไดร์เวอร์ Linux เท่านั้น ตรวจสอบว่าใช้คำแนะนำที่ระบุไว้สำหรับแต่ละฐานข้อมูล

### การตรวจสอบสิทธิ์ฐานข้อมูล

ข้อมูลทั้งหมดที่แหล่งข้อมูล โฟลว์ Prep Conductor หรือการเชื่อมต่อแบบเสมือนเชื่อมต่อมักจะต้องมีการตรวจสอบสิทธิ์ หากจำเป็นต้องมีการตรวจสอบสิทธิ์ ผู้เผยแพร่หรือเจ้าของสามารถกำหนดค่าว่าจะรับข้อมูลเข้าสู่ระบบฐานข้อมูลอย่างไร

#### แหล่งข้อมูล

ตัวเลือกการกำหนดค่าการตรวจสอบสิทธิ์สำหรับแหล่งข้อมูลมีดังนี้: _แจ้งผู้ใช้_หรือ_รหัสผ่านแบบฝัง_

- หากตั้งค่าแหล่งข้อมูลให้แจ้งผู้ใช้ ข้อมูลเข้าสู่ระบบฐานข้อมูลจะไม่ถูกเก็บไว้ลงในการเชื่อมต่อ ซึ่งหมายความว่า ผู้ใช้ที่เปิดแหล่งข้อมูล (หรือเวิร์กบุ๊กที่ใช้แหล่งข้อมูล) ต้องป้อนข้อมูลเข้าสู่ระบบฐานข้อมูลของตนเพื่อเข้าถึงข้อมูล
- หากตั้งค่าแหล่งข้อมูลด้วยรหัสผ่านแบบฝัง ข้อมูลเข้าสู่ระบบฐานข้อมูลจะถูกบันทึกลงในการเชื่อมต่อและใช้งานโดยผู้ที่เข้าถึงแหล่งข้อมูล (หรือรีเฟรชแหล่งข้อมูล)

หากต้องการข้อมูลเพิ่มเติม โปรดดู[ตั้งค่าข้อมูลเข้าสู่ระบบสำหรับการเข้าถึงข้อมูลที่คุณเผยแพร่](https://help.tableau.com/current/pro/desktop/th-th/publishing_sharing_authentication.htm)

#### Tableau Prep Conductor และการเชื่อมต่อแบบเสมือน

ข้อมูลเข้าสู่ระบบฐานข้อมูลจะได้รับการจัดเก็บไว้ในโฟลว์ Prep หรือการเชื่อมต่อแบบเสมือน สำหรับโฟลว์ Prep ข้อมูลเข้าสู่ระบบจะถูกใช้เมื่อโฟลว์ Prep Conductor ทำงาน สำหรับการเชื่อมต่อแบบเสมือน ข้อมูลเข้าสู่ระบบเหล่านี้จะถูกใช้โดยใครก็ตามที่เข้าถึงการเชื่อมต่อแบบเสมือน

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการจัดการข้อมูลเข้าสู่ระบบของแหล่งข้อมูล โปรดดู[การรักษาความปลอดภัยของ Data Connect](https://help.tableau.com/current/online/th-th/data_connect_security.htm)

## การวางแผนความจุ

มีเครื่องมือต่างๆ ให้ผู้ดูแลใช้จัดการความจุของเวิร์กโหลดบน Data Connect

![คอมโพเนนต์ของบริการ Data Connect ได้แก่ เครือข่ายส่วนตัว พูล คลัสเตอร์ และโหนด](/tableau/current/th-th/online/th-th/Img/data_connect_object_relationship.png)

### การจัดการคลัสเตอร์

คลัสเตอร์ Data Connect คือคลัสเตอร์ของโหนดที่เข้าถึงข้อมูลภายในเครือข่ายส่วนตัวที่ระบุ โหนดเหล่านั้นสามารถเข้าถึงฐานข้อมูลใดๆ ภายในเครือข่ายที่ได้รับการกำหนดค่าให้เข้าถึงได้ ไคลเอ็นต์ Bridge ทั้งหมดบนโหนดทั้งหมดของคลัสเตอร์นั้นสามารถจัดการเวิร์กโหลดสำหรับไซต์ใดๆ ที่สามารถเข้าถึงคลัสเตอร์ได้ หากต้องการเพิ่มความจุของคลัสเตอร์ คุณสามารถเพิ่มโหนดเข้าไปในคลัสเตอร์เพื่อเพิ่มปริมาณงานหรือเพิ่มขนาดของคอมพิวเตอร์ (CPU, หน่วยความจำ เป็นต้น)

### การจัดสรรปริมาณงานด้วยพูล

แต่ละคลัสเตอร์จะใช้พูลเพื่อจัดสรรปริมาณงานการรับส่งข้อมูลระหว่างไคลเอ็นต์ Bridge ทั้งหมดในคลัสเตอร์ การมีโหนดหลายโหนดในแต่ละคลัสเตอร์ทำให้แน่ใจว่าคุณมีไคลเอ็นต์ Bridge หลายรายการที่พร้อมสำหรับจัดการปริมาณการรับส่งข้อมูลที่เชื่อมโยงกับพูล สำหรับทุกโดเมนที่เพิ่มลงในพูล การรับส่งข้อมูลทั้งหมดไปยังโดเมนนั้นจะได้รับการจัดสรรปริมาณงานทั่วทั้งคลัสเตอร์ ไม่สามารถเพิ่มโดเมนได้มากกว่าหนึ่งพูลในไซต์เดียวกัน การออกแบบนี้ช่วยให้แน่ใจว่าการรับส่งข้อมูลได้รับการกำหนดเส้นทางอย่างเหมาะสม

### ขีดจำกัดของไซต์

มีการบังคับใช้ขีดจำกัดของไซต์สำหรับงานที่ส่งมอบโดย Data Connect เพื่อให้แน่ใจว่าลูกค้าทุกคนจะได้รับประสบการณ์การใช้งาน Tableau Cloud ที่ดี ขีดจำกัดที่บังคับใช้จะเหมือนกับขีดจำกัดที่บังคับใช้สำหรับ Tableau Bridge เนื่องจาก Data Connect กำลังปรับใช้ Tableau Bridge ในนามของคุณเพื่อให้บริการค้นหาฐานข้อมูล หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับขีดจำกัดเหล่านั้น โปรดดู[ความจุของไซต์ Bridge](https://help.tableau.com/current/online/th-th/to_bridge_site_capacity.htm)

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการวางแผนความจุ โปรดดาวน์โหลดเอกสารข้อมูล[การเข้าถึงข้อมูลเครือข่ายส่วนตัวของคุณด้วย Tableau Cloud](https://www.tableau.com/th-th/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide)