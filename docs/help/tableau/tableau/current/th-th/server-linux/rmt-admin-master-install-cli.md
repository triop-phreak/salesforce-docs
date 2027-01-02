---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b633e1658668527e3e5d04f1593e0029b21e1eb421e3492a882266f70e44ab57
title: ติดตั้งเซิร์ฟเวอร์ RMT โดยใช้บรรทัดคำสั่ง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-admin-master-install-cli.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-admin-master-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a2a2914ccc1bcadc2d8f529ceb2ff2119240d30cf0de8b762ca1d4d561f8025
description: Install the RMT Server using the command line on Windows or Linux.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ติดตั้งเซิร์ฟเวอร์ RMT โดยใช้บรรทัดคำสั่ง

เซิร์ฟเวอร์ Resource Monitoring Tool (เซิร์ฟเวอร์ RMT) โฮสต์เว็บแอปพลิเคชันที่ผู้ใช้โต้ตอบด้วย และยังทำขั้นตอนที่ดำเนินการในพื้นหลังโดยส่วนใหญ่ด้วย เพื่อตรวจเทียบและตรวจข้อมูลจากเอเจนต์ เซิร์ฟเวอร์ RMT ต้องติดตั้งในฮาร์ดแวร์ที่กำหนดโดยเฉพาะ

หัวข้อนี้อธิบายขั้นตอนที่คุณสามารถใช้ในการติดตั้งเซิร์ฟเวอร์ RMT โดยใช้บรรทัดคำสั่ง การติดตั้งบรรทัดคำสั่งรองรับในทั้งระบบปฏิบัติการ Windows และ Linux

เพื่อความสอดคล้องกับค่านิยมความเท่าเทียมของบริษัทของเรา เราได้เปลี่ยนการใช้คำศัพท์ที่ไม่แบ่งแยกเท่าที่เป็นไปได้ เนื่องจากการเปลี่ยนแปลงคำศัพท์บางคำในตำแหน่งต่าง ๆ อาจก่อให้เกิดการเปลี่ยนแปลงอย่างชัดเจน เราจึงใช้คำศัพท์เดิม ดังนั้นคุณจึงอาจเห็นคำศัพท์เหล่านั้นในคำสั่งและตัวเลือก CLI, โฟลเดอร์การติดตั้ง, ไฟล์การกำหนดค่า และอินสแตนซ์อื่น ๆ ต่อไป หากต้องการข้อมูลเพิ่มเติม โปรดดู [เกี่ยวกับความช่วยเหลือของ Tableau](https://help.tableau.com/current/tableau/th-th/about-tableau-help.htm)

**วิธีการติดตั้งเซิร์ฟเวอร์ RMT:**

1. **ติดตั้งเซิร์ฟเวอร์ RMT:**
    
    1. ดาวน์โหลดตัวติดตั้งเซิร์ฟเวอร์ RMT rpm หรือ .deb และบันทึกไว้ในตำแหน่งที่คุณสามารถเข้าถึงได้จากเครื่องที่คุณวางแผนจะติดตั้งเซิร์ฟเวอร์ RMT
    2. เข้าสู่ระบบเครื่องที่คุณต้องการติดตั้งเซิร์ฟเวอร์ RMT ในฐานะผู้ใช้ที่มีสิทธิ์การเข้าถึงเทียม
    3. เรียกใช้คำสั่งต่อไปนี้เพื่อติดตั้งเซิร์ฟเวอร์ RMT เมื่อกำหนดรูปแบบ <version> ให้เป็น major-minor-maintenance:
        
        สำหรับการกระจายแบบ RHEL รวมถึง CentOS:
        
        `sudo yum install <pathtormtserverinstaller>/Tabrmt-Master-x86_64-<version>.rpm`
        
        สำหรับการกระจายแบบ Ubuntu:
        
        `sudo apt install ./<pathtormtserverinstaller>/Tabrmt-Master-amd_64-<version>.deb`
    
    การทำเช่นนี้จะติดตั้งแพ็กเกจและสิ่งที่ต้องติดตั้งก่อน เช่น RabbitMQ, Erlang และฐานข้อมูล PostgreSQL ฐานข้อมูล PostgreSQL จะใช้สำหรับการจัดเก็บข้อมูลการใช้งานที่รวบรวมจาก Tableau Server จากนั้นระบบจะดำเนินการติดตั้งเซิร์ฟเวอร์ RMT
2. **เริ่มต้นเซิร์ฟเวอร์ RMT:**
    
    คุณต้องยอมรับข้อตกลงสิทธิ์การใช้งานของผู้ใช้ (EULA) อย่างชัดเจนเมื่อคุณเริ่มต้นเซิร์ฟเวอร์ RMT คุณยังมีตัวเลือกในการระบุการกำหนดค่าที่ไม่ใช่ค่าเริ่มต้น หากต้องการเริ่มต้นเซิร์ฟเวอร์ RMT ด้วยการกำหนดค่าเริ่มต้น ให้เรียกใช้คำสั่งนี้:
    
    sudo /opt/tableau/tabrmt/master/install-scripts/initialize-rmt-master --accepteula
    
    คุณจะพบ EULA ในโฟลเดอร์ `/opt/tableau/tabrmt/master/docs`
    
    ตั้งแต่เวอร์ชัน 2023.1 คุณสามารถระบุบัญชี Run As แบบกำหนดเองที่จะใช้โดย RMT รวมถึงตัวเลือกการกำหนดค่าอื่นๆ ตามค่าเริ่มต้น RMT จะสร้างและใช้บัญชีที่เรียกว่า `rmt-master` เพื่อเรียกใช้ หากต้องการระบุบัญชี Run As แบบกำหนดเองที่จะใช้โดยเซิร์ฟเวอร์ RMT ให้รวมตัวเลือก `--unprivileged-user` เมื่อคุณเรียกใช้สคริปต์การเริ่มต้น หากต้องการข้อมูลเกี่ยวกับสวิตช์ที่มีอยู่ทั้งหมดสำหรับสคริปต์ `initialize-rmt-master` โปรดดู[ตัวเลือกสคริปต์การเริ่มต้นเซิร์ฟเวอร์ RMT](https://help.tableau.com/current/server-linux/th-th/rmt-install-init-server-opts.htm#RMTServerInitOpts)
3. **กำหนดค่าเซิร์ฟเวอร์ RMT:**
    1. เรียกใช้คำสั่งต่อไปนี้ในฐานะผู้ใช้ `tabrmt-master`:
        
        `sudo su --login tabrmt-master`
        
        `rmtadmin master-setup [options]`
        
        ตัวเลือกการกำหนดค่าจะระบุได้ทั้งผ่านข้อความแจ้งคำสั่งและไฟล์การกำหนดค่า หากคุณไม่ได้ระบุตัวเลือก ระบบจะใช้ค่าเริ่มต้นยกเว้นสำหรับรหัสผ่านของผู้ดูแลระบบ ชื่อผู้ใช้ของผู้ดูแลจะกำหนดเป็น admin และคุณจะได้รับแจ้งให้ระบุรหัสผ่าน
        
        ตัวอย่างคำสั่งที่ประกอบไปด้วยพารามิเตอร์รหัสผ่านที่จำเป็น:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        ตารางต่อไปนี้จะระบุตัวเลือกที่จำเป็นและตัวเลือกที่ใช้กันโดยทั่วไปบางรายการเพื่อกำหนดค่าของเซิร์ฟเวอร์ RMT หากต้องการดูรายการตัวเลือกการกำหนดค่าทั้งหมด ให้ดูที่ [ยูทิลิตี้บรรทัดคำสั่ง rmtadmin](https://help.tableau.com/current/server-linux/th-th/rmt-admin-cmdline.htm)
        
        **หมายเหตุ:** ตัวเลือก HTTPS ที่จำเป็นจะช่วยให้แน่ใจถึงการสื่อสารที่ปลอดภัยระหว่างเซิร์ฟเวอร์ RMT กับผู้ใช้ เมื่อคุณกำหนด HTTPS สำหรับการสื่อสาร คุณจะต้องเลือกโหมดสำหรับใบรับรองที่ควรใช้สำหรับการสื่อสารเหล่านี้ด้วย ตารางด้านล่างนี้รวมตัวเลือกต่าง ๆ ที่มี หากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับโหมดและใบรับรองเหล่านี้ ให้ดูที่ [โหมดและข้อกำหนดของใบรับรอง SSL](https://help.tableau.com/current/server-linux/th-th/rmt-admin-installation.htm#SSL-Linux)
        
        <table class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>ตัวเลือก</th><th>จำเป็นหรือไม่</th><th><p>ค่าเริ่มต้น</p></th><th>คำอธิบาย</th></tr></thead><tbody><tr><td>admin-password</td><td><p>ใช่</p><p>สามารถระบุรหัสผ่านในบรรทัดคำสั่งหรือระบุไฟล์ที่มีรหัสผ่านที่จะใช้ หากไม่มีทั้งคู่ ระบบจะแจ้งให้คุณกรอกรหัสผ่าน</p></td><td>ไม่ระบุ</td><td>รหัสผ่านสำหรับผู้ใช้ที่เป็นผู้ดูแลระบบ</td></tr><tr><td>--api-password-file</td><td><p>ไม่</p><p>สามารถระบุรหัสผ่านในบรรทัดคำสั่งหรือระบุไฟล์ที่มีรหัสผ่านที่จะใช้ หากไม่มีทั้งคู่ ระบบจะแจ้งให้คุณกรอกรหัสผ่าน</p></td><td>ไม่ระบุ</td><td><p>ไฟล์ที่มีการจัดเก็บรหัสผ่านสำหรับผู้ใช้ที่เป็นผู้ดูแลระบบ</p><p class="note"><b>หมายเหตุ:</b> ผู้ใช้ <code>tabrmt-master</code> ต้องมีสิทธิ์เข้าถึงไฟล์นี้</p></td></tr><tr><td>admin-username</td><td>ไม่</td><td>admin</td><td>ชื่อผู้ใช้สำหรับผู้ใช้ที่เป็นผู้ดูแลระบบ</td></tr><tr><td>http-port</td><td>No</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>ไม่</td><td>True</td><td>เปลี่ยนเส้นทางการเข้าชม http เป็น HTTPS</td></tr><tr><td>https-certificate-mode</td><td>ไม่</td><td><p><b>“ค่าเริ่มต้น”</b></p><p>ตัวเลือกที่มี:</p><p>ค่าเริ่มต้น</p><p>ในเครื่อง</p></td><td><p>ประเภทของการค้นหาใบรับรองเพื่อปฏิบัติงานสำหรับใบรับรอง HTTPS</p><p><b>ค่าเริ่มต้น:</b> โหมดนี้จะใช้ใบรับรองที่ได้รับการรับรองด้วยตนเองที่เป็นค่าเริ่มต้นจากตัวติดตั้ง</p><p><b>Local (ในเครื่อง):</b> อนุญาตให้คุณระบุใบรับรองจากไฟล์ในโฟลเดอร์ <i>/var/opt/tableau/tabrmt/master/config</i> ได้</p></td></tr><tr><td>https-certificate-local-name</td><td><p>ไม่</p><p>หมายเหตุ: หากไม่ระบุ ระบบจะติดตั้ง <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> พร้อมใบรับรองแบบลงนามเองและจะใช้ใบรับรองนั้นในการสื่อสาร HTTPS</p></td><td>ค่า null</td><td>ชื่อของไฟล์ใบรับรอง HTTPS ที่ไม่มีนามสกุลไฟล์</td></tr><tr><td>https-certificate-local-password</td><td>ไม่</td><td>ค่า null</td><td>รหัสผ่านที่จะใช้สำหรับใบรับรอง HTTPS</td></tr><tr><td>https-certificate-local-password-file</td><td>ไม่</td><td>ค่า null</td><td>เส้นทางไปยังไฟล์ที่มีรหัสผ่านที่จะใช้สำหรับใบรับรอง HTTPS</td></tr></tbody></table>
4. **สร้างสภาพแวดล้อม**
    
    1. เรียกใช้คำสั่งต่อไปนี้เพื่อสร้างสภาพแวดล้อม:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        กำหนดค่าสภาพแวดล้อมโดยใช้ตัวเลือกที่มีสำหรับคำสั่งนี้ ตัวเลือกการกำหนดค่าของคีย์ที่ควรพิจารณามีดังต่อไปนี้:
        
        - การกำหนดค่า REST API ของ Tableau Server และที่เก็บของ Tableau Server จะนำมาใช้เพื่อสื่อสารกับ Tableau Server การกำหนดค่าที่เก็บของ Tableau Server น้ันไม่บังคับ แต่เป็นวิธีที่แนะนำเพื่อเข้าถึง Tableau Server
        - คุณมีตัวเลือกที่จะกำหนดค่าการเชื่อมต่อที่เข้ารหัสอย่างปลอดภัย เมื่อ RMT เชื่อมต่อกับที่เก็บของ Tableau Server หากต้องการใช้การเชื่อมต่อ SSL ระหว่าง RMT และฐานข้อมูลในที่เก็บของ Tableau Server คุณจะต้องกำหนดค่า Tableau Server ให้ใช้ SSL หากต้องการข้อมูลเพิ่มเติม โปรดดู [กำหนดค่า SSL สำหรับการสื่อสารภายใน Postgres](https://help.tableau.com/current/server-linux/th-th/ssl_config_postgres.htm)
        
        ตารางต่อไปนี้ระบุตัวเลือกที่ใช้กันโดยทั่วไปบางตัวเลือก หากต้องการดูรายการตัวเลือกแบบเต็ม ให้ดูที่ [ยูทิลิตี้บรรทัดคำสั่ง rmtadmin](https://help.tableau.com/current/server-linux/th-th/rmt-admin-cmdline.htm)
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>ตัวเลือก</th><th>จำเป็นหรือไม่</th><th>ค่าเริ่มต้น</th><th>คำอธิบาย</th></tr></thead><tbody><tr><td>--name</td><td>ใช่</td><td>ไม่ระบุ</td><td>ชื่อของสภาพแวดล้อม</td></tr><tr><td>--gateway-url</td><td><p>ใช่</p><p>&nbsp;</p></td><td>ไม่ระบุ</td><td><p>URL ที่ใช้เพื่อเข้าถึงเกตเวย์ของ Tableau Server</p></td></tr><tr><td>--version</td><td>ใช่</td><td>ไม่ระบุ</td><td>เวอร์ชันของ Tableau Server ที่สภาพแวดล้อมจะตรวจ</td></tr><tr><td>--api-username</td><td>ไม่</td><td>ค่า null</td><td>ชื่อผู้ใช้ของบัญชีที่ใช้เพื่อเชื่อมต่อกับ API ของ Tableau Server บัญชีผู้ใช้ควรเป็นผู้ดูแลระบบ Tableau Server ที่มีสิทธิ์เข้าถึงไซต์ทั้งหมดของ Tableau Server</td></tr><tr><td>--api-password</td><td><p>ไม่</p><p>(หากคุณระบุชื่อผู้ใช้ API ของ Tableau คุณจะต้องให้รหัสผ่าน หรือระบุเส้นทางไฟล์และไฟล์ที่มีรหัสผ่าน)</p></td><td><p>ค่า null</p></td><td><p>รหัสผ่านของบัญชีผู้ใช้ API ของ Tableau Server ที่ใช้เพื่อเชื่อมต่อกับ API ของ Tableau Server</p></td></tr><tr><td>--api-password-file</td><td>ไม่</td><td>ค่า null</td><td>เส้นทางไปยังไฟล์และชื่อไฟล์ที่มีรหัสผ่านบัญชีผู้ใช้ API ของ Tableau Server</td></tr><tr><td>--repository-server</td><td>ใช่</td><td><p>ค่า null</p></td><td>นี่คือชื่อเซิร์ฟเวอร์ของฐานข้อมูล PostgreSQL ที่ติดตั้งไว้กับ Tableau Server</td></tr><tr><td>--repository-port</td><td>ใช่</td><td>ค่า null</td><td>หมายเลขพอร์ตของฐานข้อมูลในที่เก็บของ Tableau Server</td></tr><tr><td>--repository-username</td><td>ใช่</td><td>ค่า null</td><td><p>ชื่อผู้ใช้ที่ใช้เพื่อเชื่อมต่อกับฐานข้อมูล PostgreSQL ที่ติดตั้งไว้กับที่เก็บของ Tableau Server</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> เข้าถึงฐานข้อมูลในที่เก็บของ Tableau Server ได้โดยตรงด้วยเหตุผลด้านประสิทธิภาพ เพื่อให้การทำเช่นนี้ได้ผล คุณจะต้องเปิดใช้การเข้าถึงที่เก็บ โดยตั้งรหัสผ่านไว้สำหรับผู้ใช้ฐานข้อมูลแบบ <b>อ่านอย่างเดียว</b> ดูรายละเอียดที่<a href="https://help.tableau.com/current/server-linux/th-th/perf_collect_server_repo.htm#Get" class="xref">เปิดใช้งานการเข้าถึงที่เก็บของ Tableau Server</a></p></td></tr><tr><td>--repository-password</td><td>ใช่</td><td>ค่า null</td><td><p>รหัสผ่านของบัญชีผู้ใช้ที่ใช้เพื่อเชื่อมต่อกับฐานข้อมูล PostgreSQL ที่ติดตั้งด้วย Tableau Server</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> เข้าถึงฐานข้อมูลในที่เก็บของ Tableau Server ได้โดยตรงด้วยเหตุผลด้านประสิทธิภาพ เพื่อให้การทำเช่นนี้ได้ผล คุณจะต้องเปิดใช้การเข้าถึงที่เก็บ โดยตั้งรหัสผ่านไว้สำหรับผู้ใช้ฐานข้อมูลแบบ <b>อ่านอย่างเดียว</b> ดูรายละเอียดที่<a href="https://help.tableau.com/current/server-linux/th-th/perf_collect_server_repo.htm#Get" class="xref">เปิดใช้งานการเข้าถึงที่เก็บของ Tableau Server</a></p></td></tr><tr><td>--api-password-file</td><td>ไม่</td><td>ค่า null</td><td>เส้นทางจะประกอบไปด้วยชื่อไฟล์ที่ใช้รหัสผ่านของบัญชีผู้ใช้เพื่อเชื่อมต่อกับฐานข้อมูล PostgreSQL ที่ติดตั้งด้วย Tableau Server</td></tr><tr><td>--repository-ssl-mode</td><td><p>ไม่</p></td><td>ที่แนะนำ</td><td><p>โหมด SSL ของที่เก็บของ Tableau Server :</p><p>SSL <b>ที่แนะนำ</b> หรือ SSL <b>ที่จำเป็น</b> เพื่อกำหนดค่าการเชื่อมต่อ SSL ไปยังที่เก็บของ Tableau</p><p><b>ปิดใช้งาน</b> เพื่อไม่ต้องใช้ SSL เลยในการเชื่อมต่อกับที่เก็บของ Tableau Server</p></td></tr><tr><td>--repository-ssl-mode</td><td><p>ไม่</p></td><td>ค่า null</td><td>คุณสามารถเลือกที่จะระบุข้อมูลประจำตัวที่ Tableau Server สร้างขึ้น หรือคัดลอกไฟล์ <b>server.crt</b> ไปยังเครื่องเซิร์ฟเวอร์ Resource Monitoring Tool (เซิร์ฟเวอร์ RMT) ก็ได้ หากคุณเลือกที่จะคัดลอกไฟล์ใบรับรอง คุณไม่จำเป็นต้องใช้รหัสประจำตัว หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/ssl_config_direct_cx.htm" class="xref">กำหนดค่า Postgres SSL ให้อนุญาตการเชื่อมต่อโดยตรงจากไคลเอ็นต์</a></td></tr></tbody></table>
    2. ดาวน์โหลดไฟล์ Bootstrap ไปยังตำแหน่งที่เข้าถึงได้จากโหนด Tableau Server
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
5. **ขั้นตอนที่ไม่บังคับ หากคุณไม่ได้ใช้ SSD เท่านั้น** Resource Monitoring Tool ถูกปรับให้เหมาะสมกับ SSD จากค่าเริ่มต้น หากคุณไม่ได้ใช้ฮาร์ดแวร์ SSD ให้เรียกใช้คำสั่งดังนี้:
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize --no-ssd`

**วิธีการติดตั้งเซิร์ฟเวอร์ RMT:**

1. **เรียกใช้โปรแกรมติดตั้งเซิร์ฟเวอร์ RMT**
    
    1. ดาวน์โหลดตัวติดตั้งเซิร์ฟเวอร์ RMT และบันทึกไว้ในตำแหน่งที่คุณสามารถเข้าถึงได้จากเครื่องที่คุณวางแผนจะติดตั้งเซิร์ฟเวอร์ RMT
    2. เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลระบบ
    3. ไปยังตำแหน่งของเซิร์ฟเวอร์ RMT แล้วเรียกใช้ไฟล์ exe ด้วยการใช้คำสั่งต่อไปนี้
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1`
        
        > [!TIP]
        > 
        > **หมายเหตุ:** ใช้สวิตช์ /silent หรือ /quiet เพื่อเรียกใช้การตั้งค่าโดยไม่ต้องควบคุมเอง และโดยไม่ต้องแสดง UI หรือข้อความแจ้งใด ๆ
        
        โฟลเดอร์การติดตั้งที่เป็นค่าเริ่มต้นมักเป็นดังนี้ : _C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\master_ หากต้องการระบุตำแหน่งการติดตั้งที่แตกต่างออกไป ให้เรียกใช้คำสั่งดังนี้:
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1 InstallFolder="D:\Tableau Resource Monitoring Tool\master"`
        
        ดูรายการแบบสมบูรณ์ของพร็อพเพอร์ตี้และสวิตช์คำสั่งการติดตั้งทั้งหมดได้ที่ [ส่วนนี้](#Windows-install-switches) ด้านล่าง
    
    การทำเช่นนี้จะติดตั้งแพ็กเกจและสิ่งที่ต้องติดตั้งก่อน เช่น RabbitMQ, Erlang และฐานข้อมูล PostgreSQL ฐานข้อมูล PostgreSQL จะใช้สำหรับการจัดเก็บข้อมูลการใช้งานที่รวบรวมจาก Tableau Server จากนั้นระบบจะดำเนินการติดตั้งเซิร์ฟเวอร์ RMT
2. **กำหนดค่าเซิร์ฟเวอร์ RMT:**
    1. เรียกใช้คำสั่งต่อไปนี้และระบุตัวเลือก:
        
        `rmtadmin master-setup [options]`
        
        ตัวเลือกการกำหนดค่าจะระบุได้ทั้งผ่านข้อความแจ้งคำสั่งและไฟล์การกำหนดค่า หากคุณไม่ได้ระบุตัวเลือก ระบบจะใช้ค่าเริ่มต้นยกเว้นสำหรับรหัสผ่านของผู้ดูแลระบบ ชื่อผู้ใช้ของผู้ดูแลระบบจะกำหนดเป็น admin และคุณจะได้รับแจ้งให้ระบุรหัสผ่าน
        
        ตัวอย่างคำสั่งที่ประกอบไปด้วยพารามิเตอร์รหัสผ่านที่จำเป็น:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        ตารางต่อไปนี้จะระบุตัวเลือกที่จำเป็นและตัวเลือกที่ใช้กันโดยทั่วไปบางรายการเพื่อกำหนดค่าของเซิร์ฟเวอร์ RMT หากต้องการดูรายการตัวเลือกการกำหนดค่าทั้งหมด ให้ดูที่ [ยูทิลิตี้บรรทัดคำสั่ง rmtadmin](https://help.tableau.com/current/server-linux/th-th/rmt-admin-cmdline.htm)
        
        **หมายเหตุ:** ตัวเลือก HTTPS ที่จำเป็นจะช่วยให้แน่ใจถึงการสื่อสารที่ปลอดภัยระหว่างเซิร์ฟเวอร์ RMT กับผู้ใช้ เมื่อคุณกำหนด HTTPS สำหรับการสื่อสาร คุณจะต้องเลือกโหมดสำหรับใบรับรองที่ควรใช้สำหรับการสื่อสารเหล่านี้ด้วย ตารางด้านล่างนี้รวมตัวเลือกต่าง ๆ ที่มี หากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับโหมดและใบรับรองเหล่านี้ ให้ดูที่ [ติดตั้ง Resource Monitoring Tool ของ Tableau](https://help.tableau.com/current/server-linux/th-th/rmt-admin-installation.htm#ssl-win)
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col></colgroup><thead><tr><th>ตัวเลือก</th><th>จำเป็นหรือไม่</th><th>ค่าเริ่มต้น</th><th>คำอธิบาย</th></tr></thead><tbody><tr><td>admin-password</td><td><p>ใช่</p><p>สามารถระบุรหัสผ่านในบรรทัดคำสั่งหรือระบุไฟล์ที่มีรหัสผ่านที่จะใช้ หากไม่มีทั้งคู่ ระบบจะแจ้งให้คุณกรอกรหัสผ่าน</p></td><td>ไม่ระบุ</td><td>รหัสผ่านสำหรับผู้ใช้ที่เป็นผู้ดูแลระบบ</td></tr><tr><td>--api-password-file</td><td><p>ไม่</p><p>สามารถระบุรหัสผ่านในบรรทัดคำสั่งหรือระบุไฟล์ที่มีรหัสผ่านที่จะใช้ หากไม่มีทั้งคู่ ระบบจะแจ้งให้คุณกรอกรหัสผ่าน</p></td><td>ไม่ระบุ</td><td>ไฟล์ที่มีการจัดเก็บรหัสผ่านสำหรับผู้ใช้ที่เป็นผู้ดูแลระบบ</td></tr><tr><td>admin-username</td><td>ไม่</td><td>admin</td><td>ชื่อผู้ใช้สำหรับผู้ใช้ที่เป็นผู้ดูแลระบบ</td></tr><tr><td>http-port</td><td>No</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>ไม่</td><td>True</td><td>เปลี่ยนเส้นทางการเข้าชม http เป็น HTTPS</td></tr><tr><td>https-certificate-mode</td><td>ไม่</td><td><p><b>ค่าเริ่มต้น </b></p><p>ตัวเลือกที่มี:</p><ul><li>ค่าเริ่มต้น</li><li>ที่เก็บ</li><li>ในเครื่อง</li></ul></td><td><p>ประเภทของการค้นหาใบรับรองเพื่อปฏิบัติงานสำหรับใบรับรอง HTTPS</p><p><b>ค่าเริ่มต้น:</b> โหมดนี้จะใช้ใบรับรองที่ได้รับการรับรองด้วยตนเองที่เป็นค่าเริ่มต้นจากตัวติดตั้ง</p><p><b>ที่เก็บ:</b> อนุญาตให้คุณสามารถป้อนข้อมูลประจำตัวของใบรับรองในที่เก็บใบรับรอง Windows ได้</p><p><b>Local (ในเครื่อง):</b> อนุญาตให้คุณระบุใบรับรองจากไฟล์ในโฟลเดอร์ <i>&lt;installation directory&gt;\config</i> ได้ โดยค่าเริ่มต้นจะเป็น <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config</i></p></td></tr><tr><td>https-certificate-store-thumbprint</td><td>ไม่</td><td>ค่า null</td><td>ใบรับรอง HTTPS จะแฮช/มีข้อมูลส่วนตัวสำหรับการค้นหาในโหมดใบรับรองแบบ 'ที่เก็บ'</td></tr><tr><td>https-certificate-local-name</td><td>ไม่</td><td><p>ค่า null</p><p>หมายเหตุ: หากไม่ระบุ ระบบจะติดตั้ง <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> พร้อมใบรับรองแบบลงนามเองและจะใช้ใบรับรองนั้นในการสื่อสาร HTTPS</p></td><td>ชื่อของไฟล์ใบรับรอง HTTPS ที่ไม่มีนามสกุลไฟล์</td></tr><tr><td>https-certificate-local-password</td><td>ไม่</td><td>ค่า null</td><td>รหัสผ่านที่จะใช้สำหรับใบรับรอง HTTPS</td></tr><tr><td>https-certificate-local-password-file</td><td>ไม่</td><td>ค่า null</td><td>เส้นทางไปยังไฟล์ที่มีรหัสผ่านที่จะใช้สำหรับใบรับรอง HTTPS</td></tr></tbody></table>
3. **สร้างสภาพแวดล้อม**
    
    1. เรียกใช้คำสั่งต่อไปนี้เพื่อสร้างสภาพแวดล้อม:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        กำหนดค่าสภาพแวดล้อมโดยใช้ตัวเลือกที่มีสำหรับคำสั่งนี้ ตัวเลือกการกำหนดค่าของคีย์ที่ควรพิจารณามีดังต่อไปนี้:
        
        - การกำหนดค่า REST API ของ Tableau Server และที่เก็บของ Tableau Server จะนำมาใช้เพื่อสื่อสารกับ Tableau Server การกำหนดค่าที่เก็บของ Tableau Server น้ันไม่บังคับ แต่เป็นวิธีที่แนะนำเพื่อเข้าถึง Tableau Server
        - คุณมีตัวเลือกที่จะกำหนดค่าการเชื่อมต่อที่เข้ารหัสอย่างปลอดภัย เมื่อ RMT เชื่อมต่อกับที่เก็บของ Tableau Server หากต้องการใช้การเชื่อมต่อ SSL ระหว่าง RMT และฐานข้อมูลในที่เก็บของ Tableau Server คุณจะต้องกำหนดค่า Tableau Server ให้ใช้ SSL หากต้องการข้อมูลเพิ่มเติม โปรดดู [กำหนดค่า SSL สำหรับการสื่อสารภายใน Postgres](https://help.tableau.com/current/server-linux/th-th/ssl_config_postgres.htm)
        
        ตารางต่อไปนี้ระบุตัวเลือกที่ใช้กันโดยทั่วไปบางตัวเลือก หากต้องการดูรายการตัวเลือกแบบเต็ม ให้ดูที่ [ยูทิลิตี้บรรทัดคำสั่ง rmtadmin](https://help.tableau.com/current/server-linux/th-th/rmt-admin-cmdline.htm)
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>ตัวเลือก</th><th>จำเป็นหรือไม่</th><th>ค่าเริ่มต้น</th><th>คำอธิบาย</th></tr></thead><tbody><tr><td>--name</td><td>ใช่</td><td>ไม่ระบุ</td><td>ชื่อของสภาพแวดล้อม</td></tr><tr><td>--gateway-url</td><td><p>ใช่</p><p>&nbsp;</p></td><td>ไม่ระบุ</td><td><p>URL ที่ใช้เพื่อเข้าถึงเกตเวย์ของ Tableau Server</p></td></tr><tr><td>--version</td><td>ใช่</td><td>ไม่ระบุ</td><td>เวอร์ชันของ Tableau Server ที่สภาพแวดล้อมจะตรวจ</td></tr><tr><td>--api-username</td><td>ไม่</td><td>ค่า null</td><td>ชื่อผู้ใช้ของบัญชีที่ใช้เพื่อเชื่อมต่อกับ API ของ Tableau Server บัญชีผู้ใช้ควรเป็นผู้ดูแลระบบ Tableau Server ที่มีสิทธิ์เข้าถึงไซต์ทั้งหมดของ Tableau Server</td></tr><tr><td>--api-password</td><td><p>ไม่</p><p>(หากคุณระบุชื่อผู้ใช้ API ของ Tableau คุณจะต้องให้รหัสผ่าน หรือระบุเส้นทางไฟล์และไฟล์ที่มีรหัสผ่าน)</p></td><td><p>ค่า null</p></td><td><p>รหัสผ่านของบัญชีผู้ใช้ API ของ Tableau Server ที่ใช้เพื่อเชื่อมต่อกับ API ของ Tableau Server</p></td></tr><tr><td>--api-password-file</td><td>ไม่</td><td>ค่า null</td><td>เส้นทางไปยังไฟล์และชื่อไฟล์ที่มีรหัสผ่านบัญชีผู้ใช้ API ของ Tableau Server</td></tr><tr><td>--repository-server</td><td>ใช่</td><td><p>ค่า null</p></td><td>นี่คือชื่อเซิร์ฟเวอร์ของฐานข้อมูล PostgreSQL ที่ติดตั้งไว้กับ Tableau Server</td></tr><tr><td>--repository-port</td><td>ใช่</td><td>ค่า null</td><td>หมายเลขพอร์ตของฐานข้อมูลในที่เก็บของ Tableau Server</td></tr><tr><td>--repository-username</td><td>ใช่</td><td>ค่า null</td><td><p>ชื่อผู้ใช้ที่ใช้เพื่อเชื่อมต่อกับฐานข้อมูล PostgreSQL ที่ติดตั้งไว้กับที่เก็บของ Tableau Server</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> เข้าถึงฐานข้อมูลในที่เก็บของ Tableau Server ได้โดยตรงด้วยเหตุผลด้านประสิทธิภาพ เพื่อให้การทำเช่นนี้ได้ผล คุณจะต้องเปิดใช้การเข้าถึงที่เก็บ โดยตั้งรหัสผ่านไว้สำหรับผู้ใช้ฐานข้อมูลแบบ <b>อ่านอย่างเดียว</b> ดูรายละเอียดที่<a href="https://help.tableau.com/current/server-linux/th-th/perf_collect_server_repo.htm#Get" class="xref">เปิดใช้งานการเข้าถึงที่เก็บของ Tableau Server</a></p></td></tr><tr><td>--repository-password</td><td>ใช่</td><td>ค่า null</td><td><p>รหัสผ่านของบัญชีผู้ใช้ที่ใช้เพื่อเชื่อมต่อกับฐานข้อมูล PostgreSQL ที่ติดตั้งด้วย Tableau Server</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> เข้าถึงฐานข้อมูลในที่เก็บของ Tableau Server ได้โดยตรงด้วยเหตุผลด้านประสิทธิภาพ เพื่อให้การทำเช่นนี้ได้ผล คุณจะต้องเปิดใช้การเข้าถึงที่เก็บ โดยตั้งรหัสผ่านไว้สำหรับผู้ใช้ฐานข้อมูลแบบ <b>อ่านอย่างเดียว</b> ดูรายละเอียดที่<a href="https://help.tableau.com/current/server-linux/th-th/perf_collect_server_repo.htm#Get" class="xref">เปิดใช้งานการเข้าถึงที่เก็บของ Tableau Server</a></p></td></tr><tr><td>--api-password-file</td><td>ไม่</td><td>ค่า null</td><td>เส้นทางจะประกอบไปด้วยชื่อไฟล์ที่ใช้รหัสผ่านของบัญชีผู้ใช้เพื่อเชื่อมต่อกับฐานข้อมูล PostgreSQL ที่ติดตั้งด้วย Tableau Server</td></tr><tr><td>--repository-ssl-mode</td><td><p>ไม่</p></td><td>ที่แนะนำ</td><td><p>โหมด SSL ของที่เก็บของ Tableau Server :</p><p>SSL <b>ที่แนะนำ</b> หรือ SSL <b>ที่จำเป็น</b> เพื่อกำหนดค่าการเชื่อมต่อ SSL ไปยังที่เก็บของ Tableau</p><p><b>ปิดใช้งาน</b> เพื่อไม่ต้องใช้ SSL เลยในการเชื่อมต่อกับที่เก็บของ Tableau Server</p></td></tr><tr><td>--repository-ssl-mode</td><td><p>ไม่</p></td><td>ค่า null</td><td>คุณสามารถเลือกที่จะระบุข้อมูลประจำตัวที่ Tableau Server สร้างขึ้น หรือคัดลอกไฟล์ <b>server.crt</b> ไปยังเครื่องเซิร์ฟเวอร์ Resource Monitoring Tool (เซิร์ฟเวอร์ RMT) ก็ได้ หากคุณเลือกที่จะคัดลอกไฟล์ใบรับรอง คุณไม่จำเป็นต้องใช้รหัสประจำตัว หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/ssl_config_direct_cx.htm" class="xref">กำหนดค่า Postgres SSL ให้อนุญาตการเชื่อมต่อโดยตรงจากไคลเอ็นต์</a></td></tr></tbody></table>
    2. ดาวน์โหลดไฟล์ Bootstrap ไปยังตำแหน่งที่เข้าถึงได้จากโหนด Tableau Server
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`

### สวิตช์และพร็อพเพอร์ตี้การติดตั้งของ Windows

สวิตช์:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>สลับ</th><th>คำอธิบาย</th><th>ความคิดเห็น</th></tr></thead><tbody><tr><td><code>/install | /uninstall</code></td><td>เรียกใช้การติดตั้งเพื่อติดตั้งหรือถอนการติดตั้ง <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span></td><td><p>ค่าเริ่มต้นคือการติดตั้งที่แสดง UI และข้อความแจ้งทั้งหมด หากไม่มีการระบุไดเรกทอรีใดโดยเฉพาะ ระบบจะใช้พร็อพเพอร์ตี้ InstallFolder ในการติดตั้งครั้งแรก C<i>:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i> หากติดตั้ง <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> ไว้แล้ว ระบบจะใช้ตำแหน่งเดียวกันกับการติดตั้งในปัจจุบัน</p><p>หากต้องการนำ <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> ออกทั้งหมดรวมถึงไดเรกทอรีข้อมูล ให้ใช้ <code>/uninstall DELTEDATADIR=1</code></p></td></tr><tr><td><code>/passive</code></td><td>เรียกใช้การติดตั้งด้วย UI น้อยที่สุดและไม่ต้องมีข้อความแจ้งเลย</td><td>&nbsp;</td></tr><tr><td><code>/quiet | /silent</code></td><td>เรียกใช้การติดตั้งแบบไม่ต้องควบคุมเอง อยู่ในโหมดเงียบอย่างสมบูรณ์ ไม่มีการแสดงอินเทอร์เฟซเว็บหรือข้อความแจ้ง</td><td>ให้ใช้ /quiet หรือ /silent อย่างใดอย่างหนึ่ง ห้ามใช้ทั้งสองอย่างร่วมกัน</td></tr><tr><td><code>/norestart</code></td><td>เรียกใช้การติดตั้งโดยไม่ต้องรีสตาร์ท Windows แม้จะจำเป็นต้องรีสตาร์ท</td><td>ในกรณีที่พบได้ยาก คุณจะยับยั้งการรีสตาร์ทไม่ได้แม้จะใช้ตัวเลือกนี้ก็ตาม ซึ่งมักจะเกิดขึ้นเมื่อมีการข้ามการรีสตาร์ทระบบก่อนหน้านี้ เช่น มีการข้ามการรีสตาร์ทในระหว่างการติดตั้งซอฟต์แวร์อื่น</td></tr><tr><td><code>/log &lt;log-file&gt;</code></td><td>ข้อมูลบันทึกไปยังไฟล์และเส้นทางที่เฉพาะเจาะจง โดยค่าเริ่มต้นแล้ว ไฟล์บันทึกจะสร้างขึ้นใน %TEMP% โดยมีหลักการตั้งชื่อดังนี้ Tableau_Resource_Monitoring_Tool_&lt;version_code&gt;</td><td><p>หากไม่มีการระบุตำแหน่งไฟล์ ไฟล์บันทึกจะเขียนลงในโฟลเดอร์ TEMP - <i>C:\Users\&lt;username&gt;\AppData\Local\Temp</i> ตรวจดูไฟล์บันทึกนี้เพื่อดูข้อผิดพลาดที่เกิดขึ้นหลังจากการติดตั้ง</p><p>ตัวอย่าง: <code>&lt;Setup file&gt; /quiet /log="C:\Tableau\Logs\RmtInstall</code></p></td></tr></tbody></table>

พร็อพเพอร์ตี้:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>พร็อพเพอร์ตี้</th><th>คำอธิบาย</th><th>ความคิดเห็น</th></tr></thead><tbody><tr><td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code></td><td>ติดตั้งไปยังตำแหน่งการติดตั้งที่ไม่ใช่ค่าเริ่มต้นที่ระบุไว้</td><td><p>ระบุตำแหน่งที่จะติดตั้ง RMT หากไม่ได้ใช้งาน RMT จะติดตั้งไปยัง <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i></p><p>ตัวอย่าง: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\master"</code></p></td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>ยอมรับข้อตกลงสิทธิ์การใช้งานของผู้ใช้ (EULA) จำเป็นสำหรับการติดตั้งแบบไร้เสียง เงียบ และพาสซีฟในทั้งโหนดตั้งต้นและโหนดเพิ่มเติม 1 = true หมายถึงยอมรับ EULA, 0 = false หมายถึงไม่ยอมรับ EULA</td><td>หากไม่ได้รวมไว้ขณะใช้ /passive, /silent หรือ /quiet การติดตั้งจะล้มเหลวโดยไม่ส่งเสียง หากรวมไว้แต่กำหนดไว้เป็น 0 การติดตั้งจะล้มเหลว</td></tr></tbody></table>

## ใครสามารถดำเนินการนี้ได้บ้าง

ในการติดตั้ง Resource Monitoring Tool คุณจะต้องมีทุกสิ่งต่อไปนี้

**Windows**

- สิทธิ์ของผู้ดูแลในเครื่องที่คุณกำลังติดตั้ง Resource Monitoring Tool
- บทบาทในไซต์เป็นผู้ดูแลระบบ Tableau Server
- บัญชีผู้ดูแลระบบ Resource Monitoring Tool

Linux

- การเข้าถึงเทียมแบบเต็มของบัญชีผู้ใช้ที่ใช้ติดตั้งเอเจนต์
- บัญชีผู้ดูแลระบบ Resource Monitoring Tool

## ขั้นตอนถัดไป

[ติดตั้งเอเจนต์ด้วยการใช้บรรทัดคำสั่ง](https://help.tableau.com/current/server-linux/th-th/rmt-admin-agent-install-cli.htm)