---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa9ce035caf2b4715a5adac226254cd2132f2b92302ebe6f8e7b22b2040f48e3
title: ข้อมูลอ้างอิงบรรทัดคำสั่ง Tableau Prep
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/prep/prep_command_line_reference.md
canonical_url: https://help.tableau.com/current/prep/th-th/prep_command_line_reference.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 729f24762941f65ad17e90e990a0636b6e40d3e4622f1dc8493a898f2c09b6f5
description: Reference for interacting with Tableau Prep through the command line.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ข้อมูลอ้างอิงบรรทัดคำสั่ง Tableau Prep

คุณสามารถโต้ตอบกับ Tableau Prep โดยใช้บรรทัดคําสั่งผ่านแอปพลิเคชันหลัก (Tableau Prep.exe) หรือผ่านอินเทอร์เฟซบรรทัดคําสั่ง (tableau-prep-cli.bat )

- Tableau Prep.exe: ใช้สําหรับกําหนดค่าวิธีการเริ่มต้นของแอปพลิเคชัน ตัวอย่างเช่น ติดตั้ง เปิดใช้งาน ให้สิทธิ์อนุญาต การตั้งค่าไดเรกทอรีข้อมูลผู้ใช้ หรือการแก้ไขปัญหาเปลือกอิเล็กตรอน
- Tableau-prep-cli.bat: ใช้สําหรับการเรียกใช้โฟลว์ ตัวอย่างเช่น การส่งข้อมูลเข้าสู่ระบบ พารามิเตอร์ และการรีเฟรชเอาต์พุตข้อมูลโดยไม่ต้องเปิดอินเทอร์เฟซภาพ

เอกสารนี้จะอธิบายตัวเลือกไวยากรณ์บรรทัดคําสั่งทั้งหมดที่ Tableau Prep รองรับและพร้อมใช้งานสําหรับลูกค้า โดยแยกตามยูทิลิตี้ที่มีให้ใช้งาน

เอกสารนี้ไม่ได้รวมไวยากรณ์คำสั่งบรรทัดเพิ่มเติมที่ใช้โดยนักพัฒนาและฝ่ายสนับสนุนของ Tableau ไว้ด้วย

## แอปพลิเคชัน Tableau Prep

การดําเนินการต่อไปนี้สามารถทําได้จากบรรทัดคําสั่งสําหรับโปรแกรมประยุกต์ Tableau Prep.exe

### ติดตั้ง

ติดตั้ง Tableau Prep โดยเรียกใช้ไฟล์ติดตั้ง (.exe) จากบรรทัดคำสั่งของคอมพิวเตอร์ในฐานะผู้ดูแลระบบ หากต้องการข้อมูลเพิ่มเติม โปรดดู [ติดตั้งจากบรรทัดคำสั่ง](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_automate.htm)

**หมายเหตุ:** ตัวเลือกนี้พร้อมใช้งานกับ Windows เท่านั้น

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col style="width: 875px;"></colgroup><tbody><tr><th>ไวยากรณ์</th><th>คำอธิบาย</th></tr><tr><td><code>tableau_&lt;product_installer_name&gt;.exe /option1 /option2 PROPERTY1 PROPERTY2</code></td><td><p>เรียกใช้คำสั่งในฐานะผู้ดูแลระบบจากไดเรกทอรีที่มีไฟล์ .exe อยู่ในนั้น หรือระบุเส้นทางเต็มที่พาไปที่ตำแหน่งของไฟล์ .exe บนคอมพิวเตอร์ อย่าเรียกใช้จากไดเรกทอรีที่แชร์ หากต้องการดูรายการตัวเลือกตัวติดตั้งที่รองรับ โปรดดู<a href="https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_cli_ref.htm#installer-options" target="_blank">ตัวเลือกของตัวติดตั้ง</a> สําหรับรายการพร็อพเพอร์ตี้ตัวติดตั้งที่รองรับ โปรดดู<a href="https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_cli_ref.htm#installer-properties" target="_blank">พร็อพเพอร์ตี้ตัวติดตั้ง</a></p><ul><li><p><code>tableau_&lt;product_installer_name&gt;.exe</code>: เป็นตัวติดตั้ง Tableau สำหรับผลิตภัณฑ์และเวอร์ชันที่คุณกำลังติดตั้งอยู่</p></li><li><p><code>option1, option2</code> และอื่นๆ คือวิธีที่คุณต้องการเรียกใช้กระบวนการติดตั้ง</p></li><li><p><code>PROPERTY1, PROPERTY2</code> และอื่นๆ ช่วยให้คุณระบุการตั้งค่าต่างๆ ที่โปรแกรมติดตั้งควรดำเนินการระหว่างกระบวนการติดตั้ง</p></li></ul><p>ตัวอย่าง:</p><p><code>tableauPrepBuilder-64bit-2026-2-0.exe /quiet /norestart ACCEPTEULA=1 CRASHDUMP="0" SENDTELEMETRY="0"</code></p><p>คําสั่งนี้จะติดตั้ง Tableau เวอร์ชัน 2026.2 ในโหมดเงียบ (ไม่แสดงข้อความแจ้ง, UI หรือกล่องโต้ตอบใบอนุญาต) ดําเนินการติดตั้งให้เสร็จสิ้นโดยไม่ต้องรีสตาร์ท ยอมรับข้อตกลงสิทธิ์อนุญาตสําหรับผู้ใช้ปลายทาง (EULA) และตั้งค่าการรายงานข้อผิดพลาดและการรายงานการใช้งานเป็น ปิด</p></td></tr></tbody></table>

### การเปิดใช้งาน ใบอนุญาต และการลงทะเบียน

ใช้คําสั่งเหล่านี้เพื่อตรวจสอบใบอนุญาตของคุณ เปิดใช้งานผลิตภัณฑ์ระหว่างการติดตั้งหรือหลัง และลงทะเบียนผลิตภัณฑ์ หากต้องการข้อมูลเพิ่มเติม โปรดดู [เปิดใช้งาน Tableau Desktop และ Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_automate.htm#activate-tableau-desktop-and-tableau-prep-builder)

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>ไวยากรณ์</th><th>คำอธิบาย</th></tr><tr><td><code>--activate &lt;key&gt;</code></td><td><p>เปิดใช้งานผลิตภัณฑ์โดยใช้คีย์ผลิตภัณฑ์ที่ให้มา ออกด้วยรหัส 0 เมื่อสําเร็จ มิฉะนั้น ให้ออกมาพร้อมกับรหัสข้อผิดพลาด นอกจากนี้ยังยอมรับขีดเดียว (-activate)</p><p>หากต้องการเปิดใช้งานผลิตภัณฑ์ระหว่างการติดตั้ง ให้เพิ่มบรรทัดคำสั่งเดียวที่มีตัวเลือกตัวติดตั้ง ACTIVATE_KEY "&lt;key&gt;" และป้อนคีย์ผลิตภัณฑ์ในเครื่องหมายคำพูด</p></td></tr><tr><td><code>--register </code></td><td><p>ลงทะเบียนผลิตภัณฑ์ นอกจากนี้ยังยอมรับขีดเดียว (-register) หากต้องการลงทะเบียน Tableau จากบรรทัดคำสั่ง คุณต้องกรอกค่ารีจิสทรี (Windows) หรือ .plist (Mac) ล่วงหน้าบนคอมพิวเตอร์แต่ละเครื่องที่จะเรียกใช้ Tableau Prep Builder</p><p>สําหรับ Windows คุณสามารถลงทะเบียนผลิตภัณฑ์ระหว่างการติดตั้งได้โดยเพิ่มบรรทัดคําสั่งเดียวที่มีตัวเลือกตัวติดตั้ง REGISTER="1"</p><p>หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_automate.htm#register-tableau-desktop-and-tableau-prep-builder" target="_blank">ลงทะเบียน <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> และ Tableau Prep Builder</a></p></td></tr><tr><td><code>--check-license </code></td><td>แสดง UI การเปิดใช้งานหากไม่มีใบอนุญาต</td></tr><tr><td><code>--refresh</code></td><td><p>อัปเดตใบอนุญาตด้วยวันที่ที่ระยะเวลาการบํารุงรักษาปัจจุบันหมดอายุและหยุดข้อความหมดอายุ ออกด้วยรหัส 0 เมื่อสําเร็จ นอกจากนี้ยังยอมรับขีดเดียว (-refresh)</p><p><b>Windows</b>: เรียกใช้ tableau.exe ด้วยตัวเลือก <code>--refresh</code> และคีย์ผลิตภัณฑ์</p><p><b>MacOS</b>: เรียกใช้ตัวเลือก <code>-refresh</code> บนออบเจ็กต์ Tableau ในพาธ /Applications</p></td></tr><tr><td><code>--return &lt;key&gt;</code></td><td><p>ปิดใช้งานคีย์ผลิตภัณฑ์ที่ให้มาเพื่อให้สามารถนํากลับมาใช้ใหม่ได้ นอกจากนี้ยังยอมรับขีดเดียว (-return)</p><p><b>Windows</b>: เรียกใช้ tableau.exe ด้วยตัวเลือก <code>-return</code> และคีย์ผลิตภัณฑ์</p><p><b>MacOS</b>: เรียกใช้ตัวเลือก <code>-return</code> บนออบเจ็กต์ Tableau ในพาธ /Applications</p></td></tr></tbody></table>

### การกําหนดค่าและการจัดเก็บ

ใช้คําสั่งเหล่านี้เพื่อกําหนดการตั้งค่าไฟล์และตําแหน่งที่เก็บ

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>ไวยากรณ์</th><th>คำอธิบาย</th></tr><tr><td><code>--settings-file &lt;file location&gt;</code></td><td><p>โหลดการตั้งค่าการกําหนดค่าแอปพลิเคชันจากไฟล์ที่กําหนด คุณสามารถระบุได้หลายครั้งเพื่อรองรับการกําหนดค่าแบบเลเยอร์ เช่น เมื่อคุณมีการกําหนดค่าพร็อกซีเซิร์ฟเวอร์ส่วนกลางที่ทุกคนใช้ และการกําหนดค่าฐานข้อมูลเฉพาะที่ใช้สําหรับโฟลว์</p><p>ตัวอย่างไฟล์ .json</p><pre xml:space="preserve">{
 "connection-sources":[
  {
	"endpoint":"prod-db-server.company.com",
	"username":"service_account_admin",
	"password":"secure_password_123"
	}
 ]
}</pre><p>ตัวอย่างคำสั่ง:</p><p><b>Windows</b>: <code>"C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --settings-file "C:\ProgramData\Tableau\global-proxy-config.json" --settings-file  "C:\Users\jsmith\AppData\Roaming\Tableau\db-config.json"</code></p><p><b>MacOS</b><code>: /Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --settings-file "/Library/Tableau/global-proxy-config.json" --settings-file "/Users/jsmith/Library/Application Support/Tableau/db-config.json"</code></p></td></tr><tr><td><code>--repository-location &lt;file path&gt; </code></td><td><p>ตั้งค่าไดเรกทอรีที่เก็บ ตามค่าเริ่มต้นระหว่างการติดตั้ง Tableau Prep จะสร้างโฟลเดอร์ในโฟลเดอร์เอกสารของคุณที่เรียกว่าที่เก็บ Tableau Prep ของฉัน โฟลเดอร์นี้ประกอบด้วยโฟลเดอร์สําหรับลําดับงาน แหล่งข้อมูล การเชื่อมต่อ ตลอดจนไฟล์บันทึก และแคชชั่วคราว ในสภาพแวดล้อมเซิร์ฟเวอร์หรือระบบอัตโนมัติ คุณสามารถใช้คําสั่งนี้เพื่อระบุตําแหน่งที่เก็บอื่นและชี้ไปที่ที่เก็บนั้นได้</p><p>ตัวอย่าง:</p><p><b>Windows</b>: "<code>C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --repository-location "D:\Tableau_Data\My_Prep_Repo"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --repository-location "/Users/jsmith/Documents/My Tableau Prep Repository"</code></p></td></tr><tr><td><code>--user-data-directory &lt;location&gt;</code></td><td><p>ไดเร็กทอรีที่ใช้สําหรับจัดเก็บข้อมูลแอปพลิเคชันอิเล็กตรอน</p><p>ในขณะที่ <code>--repository-location</code> จัดการสินทรัพย์ทางธุรกิจของคุณ (บันทึกและข้อมูล) <code>--user-data-directory</code> จัดการเครื่องมือภายในของแอปพลิเคชัน</p><p>ในฐานะผู้ดูแลระบบ ให้ใช้แฟล็กนี้หากคุณเรียกใช้ Tableau Prep Builder ในสภาพแวดล้อมที่ทํางานพร้อมกันจํานวนมากซึ่งหลายกระบวนการจําเป็นต้องมีสถานะของแอปพลิเคชันแยกต่างหาก หรือเมื่อแก้ปัญหาข้อผิดพลาดในการล็อกเซสชันแบบถาวรบนเซิร์ฟเวอร์แบบเฮดเลส</p><p class="note"><b>หมายเหตุ</b>: เมื่อคุณเรียกใช้คําสั่ง ระบบจะสร้างโฟลเดอร์ที่ระบุใน <code>--user-data-directory</code> โดยอัตโนมัติ อย่างไรก็ตาม บัญชีผู้ใช้ที่เรียกใช้สคริปต์ต้องมีสิทธิ์ “เขียน” ไปยังไดเรกทอรีหลักนั้น</p><p>ตัวอย่าง:</p><p><b>Windows</b>: <code> "C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --user-data-directory "D:\Tableau_Data\Prep_AppData"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --user-data-directory "/Users/jsmith/Library/Application Support/Tableau Prep"</code></p></td></tr></tbody></table>

### การเปิดไฟล์

ใช้คำสั่งเหล่านี้เพื่อเปิดไฟล์โฟลว์ Tableau Prep รูปแบบ .tfl และ .tflx

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>ไวยากรณ์</th><th>คำอธิบาย</th></tr><tr><td><code>--tfl&lt;file&gt;</code></td><td><p>เปิดไฟล์โฟลว์ .tfl ที่ระบุ ใช้เครื่องหมายคําพูดแบบคู่หากเส้นทางไฟล์ของคุณมีช่องว่าง</p><p>ตัวอย่าง:</p><p><b>Windows</b>: "C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" -tfl "C:\Users\jsmith\Documents\My Flows\Clean_Sales_Data.tfl"</p><p><b>MacOS</b>: /Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder -tfl "/Users/jsmith/Documents/My Flows/Clean_Sales_Data.tfl"</p></td></tr><tr><td><code>--tflx&lt;file&gt; </code></td><td><p>เปิดไฟล์โฟลว์ที่ทําเป็นแพ็กเกจ .tflx ที่ระบุ</p><p>ตัวอย่าง:</p><p><b>Windows</b>:<code>"C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --tflx "C:\Users\jsmith\Desktop\Quarterly_Report.tflx"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --tflx "/Users/jsmith/Desktop/Quarterly_Report.tflx"</code></p></td></tr></tbody></table>

## Tableau Prep แอปพลิเคชันบรรทัดคําสั่ง

คําสั่งต่อไปนี้สามารถเรียกใช้ได้โดยใช้อินเทอร์เฟซบรรทัดคําสั่ง Tableau Prep (tableau-prep-cli.bat)

### รีเฟรชเอาต์พุตโฟลว์

ใช้ตัวเลือกเหล่านี้เพื่อเรียกใช้ลําดับงานจากบรรทัดคําสั่งเพื่อรีเฟรชเอาต์พุตโฟลว์ วิธีนี้ช่วยให้คุณเรียกใช้โฟลว์ได้ครั้งละหนึ่งรายการเท่านั้น หากต้องการข้อมูลและข้อจำกัดเพิ่มเติม โปรดดู[รีเฟรชไฟล์เอาต์พุตโฟลว์จากบรรทัดคำสั่ง](https://help.tableau.com/current/prep/th-th/prep_run_commandline.htm)

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>ไวยากรณ์</th><th>คำอธิบาย</th></tr><tr><td><code>-c, --connections &lt;path&gt;</code></td><td><p>เส้นทางไปยังไฟล์ .json ที่มีข้อมูลเข้าสู่ระบบสําหรับแหล่งข้อมูลและเซิร์ฟเวอร์ของคุณ</p><p>Tableau Prep Builder ใช้ข้อมูลจากไฟล์ลำดับงานและจากไฟล์ credentials .json เพื่อเรียกใช้ลำดับงานเมื่อคุณมีการเชื่อมต่อทางไกล หากต้องการข้อมูลเพิ่มเติม โปรดดูดู<a href="https://help.tableau.com/current/prep/th-th/prep_run_commandline.htm#credentials-json-file-requirements" target="_blank">ข้อกำหนดของไฟล์ข้อมูลเข้าสู่ระบบ .json</a></p><p>หากคุณเชื่อมต่อกับฐานข้อมูล Snowflake อย่าลืมรวมพารามิเตอร์เฉพาะ เช่น บทบาท คลังสินค้า และบางครั้ง OAuth โทเค็นหรือการตรวจสอบสิทธิ์เบราว์เซอร์ภายนอก</p><p>ตัวอย่างไฟล์การตั้งค่า .json - Snowflake:</p><pre xml:space="preserve">{
 "connection-sources":[
  {
	"endpoint":"company_account.snowflakecomputing.com",
	"username":"SVC_TABLEAU_PREP",
	"password":"EncryptedPassword123",
	"attributes":{
	 "warehouse": "DATA_LOAD_WH",
	 "role": "TRANSFORM_ROLE"
	}
  }
 ]
}						</pre><p>ตัวอย่าง:</p><p><b>Windows</b>:<code> "\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat -c "path\to\[your credential file name].json" -t "path\to\[your flow file name].tfl"</code></p><p><b>MacOS</b>:<code> /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl</code></p></td></tr><tr><td><code>- p,  - - parameters</code></td><td><p>เส้นทางไปยังไฟล์ .json ที่แทนที่ค่าพารามิเตอร์เริ่มต้นในโฟลว์ของคุณ นี่คือไฟล์แยกจากไฟล์ credentials.json และรวมชื่อและค่าพารามิเตอร์ของคุณ</p><p>หากต้องการข้อมูลเพิ่มเติม โปรดดู “เรียกใช้ลำดับงานที่มีค่าพารามิเตอร์” ใน<a href="https://help.tableau.com/current/prep/th-th/prep_run_commandline.htm#credentials-json-file-requirements" target="_blank">ข้อกำหนดของไฟล์ข้อมูลเข้าสู่ระบบ .json</a></p><p>ตัวอย่าง:</p><p><b>Windows</b>: <code>"\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat -t "path\to\[your flow file name].tfl" -p|--parameters parameters.override.json</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -t path/to/[your flow file name].tfl -p|--parameters parameters.override.json</code></p></td></tr><tr><td><code>-t,--tflFile &lt;file path&gt;</code></td><td>เส้นทางไปยังไฟล์โฟลว์ Tableau Prep ของคุณ</td></tr><tr><td><code>-inc, --incrementalRefresh </code></td><td><p>หากคุณไม่ได้เปิดใช้งาน Tableau Prep Conductor บนเซิร์ฟเวอร์ของคุณเพื่อกำหนดเวลาการเรียกใช้โฟลว์ คุณสามารถใช้คำสั่งนี้เพื่อเรียกใช้โฟลว์ของคุณโดยใช้การรีเฟรชแบบเพิ่มหน่วยได้ หากต้องการข้อมูลเพิ่มเติม โปรดดูเรียกใช้โฟลว์ที่เปิดใช้งานการรีเฟรชแบบเพิ่มหน่วย</p><p>ตัวอย่าง:</p><p><b>Windows</b>: <code>"\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat --incrementalRefresh -t "path\to\[your flow file name].tfl"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli --incrementalRefresh -t path/to/[your flow file name].tfl</code></p></td></tr></tbody></table>

### คําสั่งเบ็ดเตล็ด

ใช้คําสั่งเหล่านี้เพื่อพิมพ์เวอร์ชัน Tableau Prep, เปิดโหมดแก้ไขข้อบกพร่องเพื่อดีบักกระบวนการลําดับงาน การตรวจสอบ disableSSL และอื่นๆ

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>ไวยากรณ์</th><th>คำอธิบาย</th></tr><tr><td><code>--version</code></td><td>ส่งออก CLI ของ Tableau Prep Builder เวอร์ชันปัจจุบันและยุติกระบวนการทันที</td></tr><tr><td><code>-d, --debug </code></td><td><p>เปิดใช้งานโหมดแก้ไขข้อบกพร่อง สร้างบันทึกโดยละเอียดในโฟลเดอร์ที่เก็บเพื่อแก้ไขปัญหา ไฟล์บันทึกจัดเก็บใน: My Tableau Prep Builder Repository\Command Line Repository\Logs</p><p>ตัวอย่าง:</p><p><b>Windows</b>: <code>"\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat --debug -t "[your flow file name].tfl"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli --debug -t “[your flow file name]”.tfl</code></p></td></tr><tr><td><code>-dsv, --disableSslValidation </code></td><td><p>ปิดใช้งานการตรวจสอบใบรับรอง SSL (มีประโยชน์สําหรับสภาพแวดล้อมเซิร์ฟเวอร์ภายในบางอย่าง) เมื่อเรียกใช้ตัวเลือกนี้บน MacOS กล่องโต้ตอบอาจปรากฎขึ้นเพื่อร้องขอผู้ใช้และรหัสผ่านคีย์เชน</p><p>ตั้งแต่ Tableau Prep Builder เวอร์ชัน 2019.3.2 คุณสามารถส่งผ่านพารามิเตอร์เพิ่มเติมนี้เพื่อปิดใช้งานกล่องโต้ตอบคีย์เชนดังกล่าว</p><p>ตัวอย่าง:</p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -dsv -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl</code></p></td></tr><tr><td><code>-h, --help</code></td><td><p>แสดงเมนูช่วยเหลือสำหรับตัวเลือกบรรทัดคำสั่ง</p></td></tr></tbody></table>