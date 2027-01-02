---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3451affb9edfcfa6c73608e29aaddaee1b4b9142883e7f81bfa2b1e33f2d0695
title: นโยบายการรักษาความปลอดภัยของเนื้อหา
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/security_csp.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/security_csp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a37dcff895aa51e63faca17e21879b3aea7111cb9baec32536d35e0f2e0adcf7
description: Configure and enable Content Security Policy on Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# นโยบายการรักษาความปลอดภัยของเนื้อหา

Tableau Server รองรับมาตรฐาน Content Security Policy (นโยบายการรักษาความปลอดภัยเนื้อหาหรือ CSP) CSP มีจุดประสงค์เพื่อเป็นเกราะรักษาความปลอดภัยอีกชั้นในการป้องกันการใช้สคริปต์ข้ามเว็บไซต์และการโจมตีโดยใช้เว็บไซต์เป็นหลักที่เป็นอันตรายแบบอื่น ๆ CSP มีการใช้งานเป็นส่วนหัวการตอบสนอง HTTP ที่ช่วยให้คุณระบุตำแหน่งที่สามารถโหลดทรัพยากรภายนอก เช่น สคริปต์และรูปภาพได้อย่างปลอดภัย

ดู[เว็บไซต์ Mozilla](https://developer.mozilla.org/th-th/docs/Web/HTTP/CSP) สำหรับข้อมูลเพิ่มเติมเกี่ยวกับ CSP

## กำหนดค่าและเปิดใช้งาน CSP

CSP ได้รับการกำหนดค่าและเปิดใช้งานโดยใช้คำสั่ง [ตัวเลือกการกำหนดค่า tsm ที่ตั้งค่าไว้](https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm) หากคุณกำลังรัน Tableau Server ในการปรับใช้แบบกระจาย ให้รันคำสั่งเหล่านี้บนโหนดเริ่มต้นในคลัสเตอร์ การกำหนดค่าจะถูกนำไปใช้ทั่วทั้งคลัสเตอร์หลังจากที่คุณรัน [tsm pending-changes apply](https://help.tableau.com/current/server-linux/th-th/cli_pending-changes.htm#pending-changes-apply)

### ขั้นตอนที่ 1: ตั้งค่าคำสั่งเริ่มต้น

Tableau Server มีชุดคำสั่งเริ่มต้นในตารางด้านล่าง

ในการตั้งค่าคำสั่ง ให้ใช้ไวยากรณ์ tsm ต่อไปนี้

`tsm configuration set -k content_security_policy.directive.<directive_name> -v "<value>"`

ตัวอย่างเช่น ในการตั้งค่าคำสั่ง `connect_src` ให้รันคำสั่งต่อไปนี้

`tsm configuration set -k content_security_policy.directive.connect_src -v "* unsafe-inline"`

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 45%;"><col style="width: 20%;"><col style="width: 25%;"></colgroup><tbody><tr><th>ตัวเลือก</th><th>ค่าเริ่มต้น</th><th><p>คำอธิบาย</p></th></tr><tr><td>content_security_policy.directive.default_src</td><td>'ไม่มี'</td><td><p>ทำหน้าที่เป็นทางเลือกสำรองสำหรับคำสั่งการแยกข้อมูลอื่นๆ</p><p><a href="https://developer.mozilla.org/th-th/docs/Web/HTTP/Headers/Content-Security-Policy/default-src" target="_blank">ค่าที่ถูกต้องสำหรับ <code>default_src</code></a></p></td></tr><tr><td>content_security_policy.directive.connect_src</td><td>*</td><td><p>จำกัด URL ที่สามารถโหลดได้โดยใช้อินเทอร์เฟซของสคริปต์</p><p><a href="https://developer.mozilla.org/th-th/docs/Web/HTTP/Headers/Content-Security-Policy/connect-src" target="_blank">ค่าที่ถูกต้องสำหรับ <code>connect_src</code></a></p></td></tr><tr><td>content_security_policy.directive.script_src</td><td>*</td><td><p>ระบุแหล่งที่มาที่ถูกต้องสำหรับ JavaScript</p><p><a href="https://developer.mozilla.org/th-th/docs/Web/HTTP/Headers/Content-Security-Policy/script-src" target="_blank">ค่าที่ถูกต้องสำหรับ <code>script_src</code></a></p></td></tr><tr><td>content_security_policy.directive.style_src</td><td>* 'ไม่ปลอดภัยในบรรทัด'</td><td><p>ระบุแหล่งที่มาที่ถูกต้องสำหรับสไตล์ชีต</p><p><a href="https://developer.mozilla.org/th-th/docs/Web/HTTP/Headers/Content-Security-Policy/style-src" target="_blank">ค่าที่ถูกต้องสำหรับ <code>style_src</code></a></p></td></tr><tr><td>content_security_policy.directive.img_src</td><td>* ข้อมูล:</td><td><p>ระบุแหล่งที่มาของรูปภาพและ Favicon ที่ถูกต้อง</p><p><a href="https://developer.mozilla.org/th-th/docs/Web/HTTP/Headers/Content-Security-Policy/img-src" target="_blank">ค่าที่ถูกต้องสำหรับ <code>img_src</code></a></p></td></tr><tr><td>content_security_policy.directive.font_src</td><td>* ข้อมูล:</td><td><p>ระบุแหล่งที่มาที่ถูกต้องสำหรับฟอนต์ที่โหลดโดยใช้ @font-face</p><p><a href="https://developer.mozilla.org/th-th/docs/Web/HTTP/Headers/Content-Security-Policy/font-src" target="_blank">ค่าที่ถูกต้องสำหรับ <code>font_src</code></a></p></td></tr><tr><td>content_security_policy.directive.frame_src</td><td>* ข้อมูล:</td><td><p>ระบุแหล่งที่มาที่ถูกต้องสำหรับการโหลดบริบทการสืบค้นที่ซ้อนกันโดยใช้สมาชิก เช่น &lt;frame&gt; และ &lt;iframe&gt;</p><p><a href="https://developer.mozilla.org/th-th/docs/Web/HTTP/Headers/Content-Security-Policy/frame-src" target="_blank">ค่าที่ถูกต้องสำหรับ <code>frame_src</code></a></p></td></tr><tr><td>content_security_policy.directive.object_src</td><td>ข้อมูล:</td><td><p>ระบุแหล่งที่มาที่ถูกต้องสำหรับสมาชิก &lt;object&gt;, &lt;embed&gt; และ &lt;applet&gt;</p><p><a href="https://developer.mozilla.org/th-th/docs/Web/HTTP/Headers/Content-Security-Policy/object-src" target="_blank">ค่าที่ถูกต้องสำหรับ <code>object_src</code></a></p></td></tr><tr><td>content_security_policy.directive.report_uri</td><td>/vizql/csp-report</td><td><p>สั่งให้ตัวแทนผู้ใช้รายงานความพยายามที่จะละเมิด CSP รายงานการละเมิดเหล่านี้ประกอบด้วยเอกสาร JSON ที่ส่งผ่านคำขอ HTTP POST ไปยัง URI ที่ระบุ</p><p><a href="https://developer.mozilla.org/th-th/docs/Web/HTTP/Headers/Content-Security-Policy/report-uri" target="_blank">ค่าที่ถูกต้องสำหรับ <code>report_uri</code></a></p></td></tr></tbody></table>

### ขั้นตอนที่ 2: เพิ่มคำสั่งเพิ่มเติม (ไม่บังคับ)

คำสั่งเริ่มต้นที่มาพร้อมกับ Tableau Server เป็นชุดย่อยของคำสั่งที่ได้รับการสนับสนุนโดย CSP

For a full list of supported CSP directives, go to [https://developer.mozilla.org/th-th/docs/Web/HTTP/Headers/Content-Security-Policy](https://developer.mozilla.org/th-th/docs/Web/HTTP/Headers/Content-Security-Policy).

คุณสามารถเพิ่มคำสั่งให้กับชุดค่าเริ่มต้นที่มีอยู่ โดยใช้การเพิ่มคำสั่งใหม่ในเนมสเปซ content\_security\_policy.directive คุณต้องรวมพารามิเตอร์ `--force-keys` เมื่อเพิ่มคำสั่งใหม่ ให้ใช้ไวยากรณ์ดังต่อไปนี้:

`tsm configuration set -k content_security_policy.directive.<new_directive_name> -v "<value>" --force-keys`

ตัวอย่างเช่น ในการเพิ่มคำสั่ง [`worker-src`](https://developer.mozilla.org/th-th/docs/Web/HTTP/Headers/Content-Security-Policy/worker-src) ให้รันคำสั่งต่อไปนี้

`tsm configuration set -k content_security_policy.directive.worker-src -v "none" --force-keys`

### ขั้นตอนที่ 3: ระบุคำสั่งเฉพาะรายงาน (ไม่บังคับ)

คุณสามารถกำหนดค่า CPS เพื่อรายงานคำสั่งบางอย่างและเพื่อบังคับใช้คำสั่งอื่นๆ เมื่อคุณตั้งค่า content\_security\_policy.enforce\_enabled เป็นจริง คำสั่งทั้งหมดจะถูกบังคับใช้ (แม้ว่า content\_security\_policy.report\_only\_enable จะถูกตั้งค่าเป็นจริงด้วย)

หากต้องการระบุคำสั่งเป็น "รายงานเท่านั้น" และไม่ได้บังคับใช้ ให้เพิ่มคำสั่งในเนมสเปซ report\_only\_directive คุณต้องรวมพารามิเตอร์ `--force-keys` เมื่อเพิ่มคำสั่งใหม่ ให้ใช้ไวยากรณ์ดังต่อไปนี้:

`tsm configuration set -k content_security_policy.report_only_directive.<directive_name> -v "<value>" --force-keys`

ตัวอย่างเช่น หากต้องการรายงานเฉพาะบนคำสั่ง `script_src` ให้รันคำสั่งต่อไปนี้:

`tsm configuration set -k content_security_policy.report_only_directive.script_src -v " http://*.example.com" --force-keys`

### ขั้นตอนที่ 4: เปิดใช้งาน CSP บน Tableau Server

หลังจากที่คุณกำหนดค่าคำสั่งแล้ว ให้เปิดใช้งาน CSP บน Tableau Server

ตัวเลือกต่อไปนี้ใช้เพื่อเปิดใช้งานการบังคับใช้หรือโหมดรายงานเท่านั้นสำหรับคำสั่งที่คุณตั้งไว้

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 45%;"><col style="width: 20%;"><col style="width: 25%;"></colgroup><tbody><tr><th>ตัวเลือก</th><th>ค่าเริ่มต้น</th><th><p>คำอธิบาย</p></th></tr><tr><td>content_security_policy.enforce_enabled</td><td>เท็จ</td><td><p>เพิ่มส่วนหัว CSP ให้กับคำขอทั้งหมดเพื่อให้เบราว์เซอร์บังคับใช้การละเมิดใดๆ</p></td></tr><tr><td>content_security_policy.report_only_enabled</td><td>จริง</td><td>เพิ่มส่วนหัว CSP ให้กับคำขอทั้งหมดเพื่อให้การละเมิดใดๆ ถูกบันทึกไว้ในบันทึก vizql-client ของเรา แต่จะไม่ถูกบังคับใช้โดยเบราว์เซอร์</td></tr></tbody></table>

หากต้องการเปิดใช้การบังคับใช้คำสั่ง CSP ที่คุณระบุ ให้รันคำสั่งต่อไปนี้

`tsm configuration set -k content_security_policy.enforce_enabled -v true`

### ขั้นตอนที่ 5: รัน tsm pending-changes apply

เมื่อคุณกำหนดค่า CSP เสร็จแล้ว ให้รัน [tsm pending-changes apply](https://help.tableau.com/current/server-linux/th-th/cli_pending-changes.htm#pending-changes-apply)

หากการเปลี่ยนแปลงที่รอดำเนินการจำเป็นต้องรีสตาร์ทเซิร์ฟเวอร์ คำสั่ง `pending-changes apply` จะแสดงข้อความแจ้งเพื่อแจ้งให้คุณทราบว่าจะรีสตาร์ท โดยข้อความแจ้งนี้จะปรากฏขึ้นแม้ว่าเซิร์ฟเวอร์จะหยุดทำงาน แต่ในกรณีนี้จะไม่มีการรีสตาร์ท คุณสามารถระงับข้อความแจ้งได้โดยใช้ตัวเลือก `--ignore-prompt` แต่การดำเนินการนี้จะไม่เปลี่ยนลักษณะการรีสตาร์ท หากการเปลี่ยนแปลงไม่จำเป็นต้องใช้การรีสตาร์ท ระบบจะปรับใช้การเปลี่ยนแปลงนั้นโดยไม่มีข้อความแจ้ง หากต้องการข้อมูลเพิ่มเติม โปรดดู [tsm pending-changes apply](https://help.tableau.com/current/server-linux/th-th/cli_pending-changes.htm#pending-changes-apply)

## ดูรายงาน CSP

หากต้องการดูการละเมิด CSP สำหรับการแสดงเป็นภาพที่ระบุ ให้โหลดการแสดงเป็นภาพในเบราว์เซอร์ที่มีเครื่องมือสำหรับนักพัฒนาซอฟต์แวร์ ตัวอย่างนี้ใช้เบราว์เซอร์ Chrome

1. โหลดการทดสอบการแสดงเป็นภาพโดยมีการละเมิดที่โฮสต์ในการปรับใช้ Tableau Server ที่คุณกำหนดค่า CSP
2. ป้อน `CTRL+Shift+I` เพื่อเปิดเครื่องมือสำหรับนักพัฒนาซอฟต์แวร์ใน Chrome
3. คลิกแท็บ**เครือข่าย**
4. ในฟิลด์**ตัวกรอง** ให้ป้อน `csp-report` แล้วคลิก**ค้นหาทั้งหมด**
    
    - หากไม่มีการละเมิด การค้นหาจะไม่ส่งคืนรายงาน CSP ใดๆ
    - หากมีการละเมิด ให้คลิกแท็บส่วนหัวในบานหน้าต่างผลลัพธ์ และเลื่อนลงมาด้านล่างเพื่อดู**เพย์โหลดของคำขอ**