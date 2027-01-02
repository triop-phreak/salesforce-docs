---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11d9af5cf9bc021bbad9876060c1ab9d7729c2086b62620575b39044d23a488b
title: ติดตั้งจากบรรทัดคำสั่ง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/desktopdeploy/desktop_deploy_automate.md
canonical_url: https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_automate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30ec6a84531a1d0aced777c6fd76a0eb6a34d0e3d2c941544b634ce60d13cf68
description: Install Tableau Desktop and Prep Builder from the command line, including activation.
products:
  - Tableau Desktop
  - Tableau Prep
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ติดตั้งจากบรรทัดคำสั่ง

บทความนี้อธิบายวิธีการใช้บรรทัดคำสั่งเพื่อติดตั้ง Tableau Desktop, Tableau Prep Builder และ Tableau Desktop Public Edition และดำเนินการติดตั้งอื่นๆ เช่น การเปิดใช้งานและการลงทะเบียน รวมถึงวิธีการถอนการติดตั้งผลิตภัณฑ์

ดูรายละเอียดเพิ่มเติมเกี่ยวกับการค้นหาตัวติดตั้งและคีย์ผลิตภัณฑ์ของคุณได้ที่ [ตัวติดตั้งอยู่ที่ไหน](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_download.htm)และ[ค้นหาคีย์ผลิตภัณฑ์ของคุณ](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_product_key.htm)

**หมายเหตุ**: หากคุณกำลังอัปเกรด โปรดดู [อัปเกรด Tableau Desktop และ Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_upgrade.htm) หากต้องการข้อมูลเกี่ยวกับการเตรียมการอัปเกรด

และ Tableau จะเปิดใช้งานฟีเจอร์บางรายการให้คุณตามค่าเริ่มต้น เช่น การรายงานหรือการอัปเดจผลิตภัณฑ์อัตโนมัติ (Tableau Desktop เท่านั้น) หากต้องการข้อมูลเกี่ยวกับวิธีการปิดฟีเจอร์เหล่านี้และอื่นๆ โปรดดู [เปลี่ยนการตั้งค่าการติดตั้งหลังจากการติดตั้ง](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_setting_changes.htm)

## ก่อนที่คุณจะเริ่มต้น

- **ความเข้ากันได้กับเซิร์ฟเวอร์**: ผลิตภัณฑ์ของ Tableau ไม่ได้เปิดตัวพร้อมกันเสมอไป เมื่อติดตั้ง Tableau Desktop เวอร์ชันใหม่ โปรดตรวจสอบให้แน่ใจว่าเวอร์ชันนั้นเข้ากันได้กับ Tableau Server โปรดดู[การค้นหาและแก้ไขปัญหาความเข้ากันได้](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_compatibility.htm)
- **ติดตั้ง Desktop และ Prep บนคอมพิวเตอร์เครื่องเดียวกัน**: Tableau Prep Builder ออกแบบมาเพื่อทำงานกับ Tableau Desktop เราขอแนะนำให้คุณติดตั้ง Tableau Prep Builder บนคอมพิวเตอร์เครื่องเดียวกับ Tableau Desktop
- **อย่าติดตั้ง Tableau Prep Builder บนคอมพิวเตอร์ที่ใช้ Tableau Server**: Tableau Server Resource Manager (SRM) ไม่สามารถแยกแยะระหว่างกระบวนการเซิร์ฟเวอร์โปรโตคอลของ Tableau Server และกระบวนการเซิร์ฟเวอร์โปรโตคอลของ Tableau Prep Builder ได้ หากถึงขีดจำกัดของทรัพยากรคอมพิวเตอร์ SRM อาจยุติกระบวนการเซิร์ฟเวอร์โปรโตคอลที่เป็นของ Tableau Prep Builder ซึ่งไม่มีกลไกการคืนค่า
- **ข้อกำหนดของตัวติดตั้ง Windows**: หากคุณใช้เครื่องมือการปรับใช้ที่ต้องใช้ตัวติดตั้ง Windows (ไฟล์ `.msi`) เพื่อติดตั้ง Tableau Desktop หรือ Tableau Prep Builder ให้ทำตามคำแนะนำใน[แยกข้อมูลและเรียกใช้ตัวติดตั้ง Windows (MSI)](#msi) เพื่อแยกข้อมูลไฟล์ `.msi` จากไฟล์ `.exe` ของตัวติดตั้ง Tableau

คลิกที่แท็บด้านล่างสำหรับผลิตภัณฑ์ที่คุณกำลังทำการติดตั้งเพื่อดูขั้นตอนการติดตั้ง

### Windows

1. เรียกใช้ไฟล์ `.exe` ตัวติดตั้งจากบรรทัดคำสั่งของคอมพิวเตอร์ในฐานะผู้ดูแลระบบ  
    หากคุณต้องการแยกข้อมูลไฟล์ .msi ให้ทำตามคำแนะนำในส่วน[แยกข้อมูลและเรียกใช้ตัวติดตั้ง Windows (MSI)](#msi)ของบทความนี้
    
    ไวยากรณ์สำหรับการเรียกใช้ตัวติดตั้ง Tableau จากบรรทัดคำสั่งคือ:
    
    `tableau__<product_installer_name>_.exe /option1 /option2 PROPERTY1 PROPERTY2`
    
    - `tableau__<product_installer_name>_.exe`: เป็นตัวติดตั้ง Tableau สำหรับผลิตภัณฑ์และเวอร์ชันที่คุณกำลังติดตั้งอยู่
    - **ตัวเลือก**: ตัวเลือกที่คุณใช้เพื่อระบุว่าควรเรียกใช้กระบวนการติดตั้งอย่างไร ตัวอย่างเช่น ควรแสดงเอาต์พุตขณะติดตั้งหรือควรสร้างไฟล์บันทึก โปรดดู [ตัวเลือกของตัวติดตั้ง](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_cli_ref.htm#Installer_options) เพื่อดูรายการตัวเลือกที่มี
    - **พร็อพเพอร์ตี้**: การตั้งค่าเหล่านี้จะระบุการตั้งค่าการกำหนดค่าที่ตัวติดตั้งควรทำในระหว่างกระบวนการติดตั้ง โปรดดู [พร็อพเพอร์ตี้ของตัวติดตั้ง](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_cli_ref.htm#installer_properties) เพื่อดูรายการพร็อพเพอร์ตี้ที่มี
2. เรียกใช้คำสั่งจากไดเร็กทอรีที่ระบุตำแหน่งไฟล์ `.exe` หรือระบุพาธแบบเต็มไปยังตำแหน่งของไฟล์ `.exe` บนคอมพิวเตอร์ อย่าเรียกใช้โปรแกรมการติดตั้งจากไดเร็กทอรีที่แชร์บนเครือข่ายของคุณ ให้ดาวน์โหลดไฟล์ `.exe` ไปยังไดเร็กทอรีบนคอมพิวเตอร์ที่คุณติดตั้งแทน
    
    **ตัวอย่าง**
    
    ตัวอย่างต่อไปนี้จะแสดงคำสั่งตัวติดตั้งพร้อมตัวเลือกบางอย่างและการตั้งค่าฟีเจอร์บางฟีเจอร์
    
    `tableauDesktop-64bit-2021-4-4.exe /quiet /norestart ACCEPTEULA=1 AUTOUPDATESERVER="assets.intranet.lan" REPORTINGSERVER="http://mytableau"`
    
    คำสั่งในตัวอย่างจะทำสิ่งดังต่อไปนี้:
    
    - ติดตั้ง Tableau Desktop 2021.4.4. เวอร์ชัน 64-bit
    - เรียกใช้ตัวติดตั้งในโหมดเงียบ หมายความว่ากระบวนการติดตั้งจะไม่แสดงข้อความแจ้ง, UI หรือกล่องโต้ตอบใบอนุญาต
    - ตั้งค่าให้การติดตั้งเสร็จสิ้นโดยไม่ต้องรีสตาร์ท
    - ยอมรับข้อตกลงสิทธิ์การใช้งานของผู้ใช้ (EULA)
    - กำหนดค่าเซิร์ฟเวอร์การอัปเดตผลิตภัณฑ์ที่ไม่ใช่ค่าเริ่มต้น
    - กำหนดค่าผลิตภัณฑ์เพื่อส่งรายงานใบอนุญาตไปยัง Tableau Server ภายใน

### Mac

> [!IMPORTANT]
> 
> **สำคัญ**: ติดตั้ง Tableau บนไดรฟ์รากเท่านั้นเพื่อให้ FlexNet และไดรเวอร์อุปกรณ์ติดตั้งในตำแหน่งที่ถูกต้อง

1. อัปโหลดสำเนาของไฟล์ Tableau Desktop DMG ไปยังการแชร์เครือข่ายและแจ้งให้ผู้ใช้ดาวน์โหลดลงในคอมพิวเตอร์ Mac ของตนจากที่นั่น คุณสามารถทำตามข้อความแจ้งเตือนเพื่อทำการติดตั้งให้เสร็จสมบูรณ์
    
    นอกจากนี้ คุณสามารถสร้างสคริปต์ `.sh` ที่ติดตั้งไฟล์ DMG และคัดลอก Tableau ไปยังคอมพิวเตอร์ของผู้ใช้ของคุณ ตัวอย่างต่อไปนี้แสดงสคริปต์ที่ดำเนินทาสก์นี้สำหรับ Tableau Desktop เวอร์ชันต่างๆ
    
    **ตัวอย่าง: Tableau Desktop เวอร์ชัน 10.2 ขึ้นไป**
    
    #!/usr/bin/env bash
    # mount the DMG and copy Tableau.app to a folder
    output=\`yes | hdiutil attach "_<DMG\_name>_.dmg"\`
    sleep 10
    volName=\`echo "$output" | tail -n 1 |sed 's;^.\*\\(/Volumes.\*$\\);\\1;'\`
    open "/Volumes/Tableau/Tableau Desktop.pkg"
    # dismount the Tableau DMG volume
    hdiutil detach " "${volName}" " -force
2. (ไม่บังคับ) เรียกใช้แอปพลิเคชันตัวติดตั้งเพื่อทำการติดตั้งแบบเงียบ พิมพ์ข้อความแจ้งเตือนเทอร์มินัลต่อไปนี้
    
    `sudo installer -pkg <path and name of .pkg file> -target /`
    
    ซึ่งจะเป็นการแจ้งเตือนสำหรับรหัสผ่านผู้ดูแลระบบ จากนั้นดำเนินการติดตั้งแบบเงียบที่สุด คุณจะเห็นสามบรรทัดเหล่านี้
    
    - `installer: Package name is Tableau Desktop`
    - `installer: Upgrading at base path /`
    - `installer: The upgrade was successful.`

#### เลือกไดรเวอร์ที่จะติดตั้งโดยอัตโนมัติ

ตามค่าเริ่มต้น ไดรเวอร์แหล่งข้อมูลหลายตัวจะได้รับการติดตั้งโดยอัตโนมัติมากับ Tableau Desktop ดูรายการทั้งหมดได้ที่ [ก่อนที่คุณจะติดตั้ง](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_intro.htm)

**หมายเหตุ**: เฉพาะไดรเวอร์ PostgreSQL เท่านั้นที่จะได้รับการติดตั้งบน Mac โดยอัตโนมัติ

เพื่อหลีกเลี่ยงไม่ให้ไดรเวอร์หนึ่งตัวหรือทั้งหมดติดตั้งโดยอัตโนมัติ อันดับแรกให้เรียกใช้แอปพลิเคชันตัวติดตั้ง Mac กับ Desktop.pkg พร้อมกับ `‑showChoiceChangesXML` เพื่อสร้างไฟล์ Plist ที่ประกอบด้วยการปรับแต่งทั้งหมดที่เป็นไปได้ ไวยากรณ์คือ

`installer -showChoiceChangesXML -pkg <path and name of .pkg file> –target / > <name of plist>`

**ตัวอย่าง**:

`installer -showChoiceChangesXML -pkg Install\ Tableau\ Desktop.pkg –target / > InstallTableauDesktopChoices.xml`

สำหรับไดรเวอร์ Oracle ส่วนในไฟล์ Plist ที่เป็นผลลัพธ์ที่ได้จะมีลักษณะดังนี้

<dict>
	<key>attributeSetting</key>
	<integer>1</integer>
	<key>choiceAttribute</key>
	<string>selected</string>
	<key>choiceIdentifier</key>
	<string>com.tableau.oracle</string>
</dict>

เพื่อหลีกเลี่ยงไม่ให้มีการติดตั้งไดรเวอร์ ให้ทำดังต่อไปนี้

1. ในไฟล์ .plist ให้เปลี่ยนแปลงค่า `<integer>` จาก 1 เป็น 0 สำหรับไดรเวอร์ใดก็ตามที่คุณไม่ต้องการติดตั้งโดยอัตโนมัติ
2. บันทึกไฟล์ จากนั้นส่งต่อไปยังตัวติดตั้งด้วยการเพิ่มลงในบรรทัดคำสั่งโดยใช้คำสั่งต่อไปนี้
    
    `-applyChoiceChangesXML <pathToXMLFile>`

บรรทัดคำสั่งแบบเต็มอาจมีลักษณะดังต่อไปนี้หลังจากที่คุณได้สร้างไฟล์ Plist พร้อมการเปลี่ยนแปลงที่คุณต้องการในไฟล์นั้น

`sudo installer -pkg Install\ Tableau\ Desktop.pkg -applyChoiceChangesXML InstallTableauDesktopChoices.xml -pkg -target /`

ดูเอกสารเกี่ยวกับแอปพลิเคชันตัวติดตั้ง Mac ได้ที่เอกสาร[นักพัฒนาของ Apple](https://developer.apple.com/documentation/)

#### ปิดใช้งานทางลัดบนเดสก์ท็อป

เพื่อหลีกเลี่ยงไม่ให้ตัวติดตั้ง Tableau สร้างทางลัดบนเดสก์ท็อปสำหรับ Tableau Desktop ให้สร้างไฟล์ XML ตามส่วนก่อนหน้าและเปลี่ยนแปลงค่าจำนวนเต็มจาก 0 เป็น 1 ในส่วนต่อไปนี้

<dict>
	<key>attributeSetting</key>
	<integer>0</integer>
	<key>choiceAttribute</key>
	<string>selected</string>
	<key>choiceIdentifier</key>
	<string>com.tableau.desktopShortcut</string>
</dict>

หากต้องการรายการตัวเลือกบรรทัดคําสั่งทั้งหมดที่รองรับใน Tableau Prep โปรดดู[การอ้างอิงบรรทัดคําสั่ง Tableau Prep](https://help.tableau.com/current/prep/th-th/prep_command_line_reference.htm)

**หมายเหตุ:** ตัวเลือกการติดตั้งนี้พร้อมใช้งานกับ Windows เท่านั้น

1. เรียกใช้ไฟล์ `.exe` ตัวติดตั้งจากบรรทัดคำสั่งของคอมพิวเตอร์ในฐานะผู้ดูแลระบบ
    
    ไวยากรณ์สำหรับการเรียกใช้ตัวติดตั้ง Tableau จากบรรทัดคำสั่งคือ:
    
    `tableau__<product_installer_name>_.exe /option1 /option2 PROPERTY1 PROPERTY2`
    
    - `tableau__<product_installer_name>_.exe`: เป็นตัวติดตั้ง Tableau สำหรับผลิตภัณฑ์และเวอร์ชันที่คุณกำลังติดตั้งอยู่
    
    - **ตัวเลือก**: ตัวเลือกที่คุณใช้เพื่อระบุว่าควรเรียกใช้กระบวนการติดตั้งอย่างไร ตัวอย่างเช่น ควรแสดงเอาต์พุตขณะติดตั้งหรือควรสร้างไฟล์บันทึก โปรดดู [ตัวเลือกของตัวติดตั้ง](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_cli_ref.htm#Installer_options) เพื่อดูรายการตัวเลือกที่มี
    - **พร็อพเพอร์ตี้**: การตั้งค่าเหล่านี้จะระบุการตั้งค่าการกำหนดค่าที่ตัวติดตั้งควรทำในระหว่างกระบวนการติดตั้ง โปรดดู [พร็อพเพอร์ตี้ของตัวติดตั้ง](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_cli_ref.htm#installer_properties) เพื่อดูรายการพร็อพเพอร์ตี้ที่มี
2. เรียกใช้คำสั่งจากไดเร็กทอรีที่ระบุตำแหน่งไฟล์ `.exe` หรือระบุพาธแบบเต็มไปยังตำแหน่งของไฟล์ `.exe` บนคอมพิวเตอร์ อย่าเรียกใช้โปรแกรมการติดตั้งจากไดเร็กทอรีที่แชร์บนเครือข่ายของคุณ ให้ดาวน์โหลดไฟล์ `.exe` ไปยังไดเร็กทอรีบนคอมพิวเตอร์ที่คุณติดตั้งแทน
    
    **ตัวอย่าง**
    
    ตัวอย่างต่อไปนี้จะแสดงคำสั่งตัวติดตั้งพร้อมตัวเลือกบางอย่างและการตั้งค่าฟีเจอร์บางฟีเจอร์
    
    `tableauPrepBuilder-64bit-2021-4-4.exe /quiet /norestart ACCEPTEULA=1 CRASHDUMP="0" SENDTELEMETRY="0"`
    
    คำสั่งในตัวอย่างจะทำสิ่งดังต่อไปนี้:
    
    - ติดตั้ง Tableau Prep Builder 2021.4.4
    - เรียกใช้ตัวติดตั้งในโหมดเงียบ หมายความว่ากระบวนการติดตั้งจะไม่แสดงข้อความแจ้ง, UI หรือกล่องโต้ตอบใบอนุญาต
    - ตั้งค่าให้การติดตั้งเสร็จสิ้นโดยไม่ต้องรีสตาร์ท
    - ยอมรับข้อตกลงสิทธิ์การใช้งานของผู้ใช้ (EULA)
    - ตั้งค่าการรายงานข้อผิดพลาดเป็น "ปิด"
    - ตั้งค่าการรายงานการใช้งานเป็น "ปิด"

## แยกข้อมูลและเรียกใช้ตัวติดตั้ง Windows (MSI)

หากคุณกำลังใช้เครื่องมือการปรับใช้ที่จำเป็นต้องใช้ไฟล์ตัวติดตั้ง Windows (`.msi`) เพื่อติดตั้ง Tableau Desktop หรือ Tableau Prep Builder คุณสามารถแยกข้อมูลไฟล์ `.msi` จากตัวไฟล์ติดตั้ง Tableau `.exe` ได้ เมื่อคุณแยกข้อมูลไฟล์ `.msi` คุณจะเห็นไฟล์ `.msi` และไฟล์ `.msi` สำหรับไดรเวอร์ฐานข้อมูลแต่ละตัวที่รวมอยู่ในกระบวนการติดตั้ง Tableau Desktop

หากต้องการแยกข้อมูลไฟล์ `.msi` คุณสามารถใช้เครื่องมือของบุคคลที่สามอย่างเช่น WiX Toolset ได้

**ข้อจำกัดความรับผิด:** โซลูชันนี้มีข้อมูลเกี่ยวกับผลิตภัณฑ์ของบริษัทอื่น ในขณะที่เราพยายามอย่างสุดความสามารถเพื่อรักษาข้อมูลอ้างอิงตามความแม่นยำของเนื้อหาของบุคคลที่สาม ตัวเลือก WiX Toolset อาจมีการเปลี่ยนแปลงโดยไม่มีการแจ้งให้ทราบ สำหรับข้อมูลที่เป็นปัจจุบันที่สุด โปรดศึกษาจากเอกสาร WiX ติดต่อรายชื่อผู้รับจดหมายผู้ใช้ WiX เพื่อขอรับความช่วยเหลือเกี่ยวกับยูทิลิตี้ WiX

1. บนคอมพิวเตอร์ที่คุณได้ดาวน์โหลดตัวติดตั้ง Tableau ไว้ให้ดาวน์โหลดและติดตั้ง WiX Toolset เวอร์ชันล่าสุดจากเว็บไซต์ WiX ([http://wixtoolset.org/](http://wixtoolset.org/))
2. เปิดหน้าต่างคำสั่งในฐานะผู้ดูแลระบบและนำทางไปยังรากของโฟลเดอร์ที่คุณได้ติดตั้ง WiX Toolset ไว้
3. เรียกใช้คำสั่งต่อไปนี้:
    
    `Dark.exe _<path_to_the_Tableau_exe_installer>_ -x _<output_folder>_`
    
    ตัวอย่างเช่น ให้เรียกใช้คำสั่งดังต่อไปนี้:
    
    `Dark.exe C:\tableau-setup-std-tableau-2021-1.21.0125.1838-x64.exe -x c:\output`

โฟลเดอร์เอาต์พุตจะประกอบด้วยโฟลเดอร์ที่ชื่อ `AttachedContainer` ที่มีไฟล์ `.msi`

## เปิดใช้งาน Tableau Desktop และ Tableau Prep Builder

หลังจากติดตั้ง Tableau Desktop หรือ Tableau Prep Builder แล้ว คุณสามารถเปิดใช้งานโดยใช้ การจัดการใบอนุญาตตามการเข้าสู่ระบบ ด้วยการเข้าสู่ระบบใน Tableau Cloud หรือ Tableau Server มิฉะนั้น คุณจะต้องระบุคีย์ผลิตภัณฑ์เพื่อเปิดใช้งานผลิตภัณฑ์ด้วยการส่งคำขอเปิดใช้งานไปยัง Tableau คุณสามารถป้อนคีย์ผลิตภัณฑ์ได้จากบรรทัดคำสั่งระหว่างการติดตั้ง (Windows) หรือหลังจากติดตั้ง (Windows และ Mac)

**หมาย เหตุ:** Tableau Desktop Free Edition ไม่ได้เปิดใช้งาน แต่ต้องลงทะเบียนโดยเข้าสู่ระบบ Tableau.com หากไม่มีบัญชี คุณสามารถสร้างบัญชีได้

เพื่อปรับกระบวนการนี้ให้เป็นแบบอัตโนมัติระหว่างการติดตั้ง ให้เพิ่มบรรทัดคำสั่งเดียวที่มีตัวเลือกตัวติดตั้ง ACTIVATE\_KEY "<key>" และป้อนคีย์ผลิตภัณฑ์ในเครื่องหมายคำพูด ตัวติดตั้งจะนำคีย์ผลิตภัณฑ์ไปใช้เป็นส่วนหนึ่งของกระบวนการติดตั้ง

เพื่อปรับกระบวนการนี้ให้เป็นแบบอัตโนมัติหลังจากติดตั้ง ให้เรียกใช้ Tableau.exe หรือ Tableau Prep Builder.exe หลังจากทำการติดตั้งพร้อมตัวเลือก -activate <key> ตัวอย่างเช่น `tableau.exe -activate <my_product_key>`

> [!TIP]
> 
> **หมายเหตุ**: หากคุณต้องการเปิดใช้ทาสก์ Tableau Server โดยใช้สคริปต์แบบอัตโนมัติ โปรดดู[ปรับทาสก์การให้สิทธิ์อนุญาตให้เป็นแบบอัตโนมัติ](https://help.tableau.com/current/server/th-th/license_automating.htm)ในความช่วยเหลือของ Tableau Server

### Windows

เรียกใช้ `tableau.exe` หรือ `Tableau Prep Builder.exe` พร้อมตัวเลือก `-activate` และคีย์ผลิตภัณฑ์

ตัวอย่าง:

**Tableau Desktop**: `"C:\Program Files\Tableau\Tableau <version>\bin\tableau.exe" -activate <product_key>`

**Tableau Prep Builder**: `"C:\Program Files\Tableau\Tableau Prep Builder <version>\Tableau Prep Builder.exe" -activate <product_key>`

### Mac

เรียกใช้ไฟล์ปฏิบัติการ Tableau หรือ Tableau Prep Builder พร้อมตัวเลือก `-activate` และคีย์ผลิตภัณฑ์ในพาธ `/Applications`

ตัวอย่าง:

**Tableau Desktop**: `"Tableau Desktop <version>.app/Contents/MacOS/Tableau" –activate _<product_key>_`

**Tableau Prep Builder**: `"Tableau Prep Builder <vesion>.app/Contents/MacOS./Tableau Prep Builder" –activate <product_key>`

สำหรับข้อมูลเกี่ยวกับโค้ดการออกที่คุณสามารถรวบรวมและคำนวณได้หากการให้สิทธิ์อนุญาตล้มเหลว ให้ดูที่[แก้ไขข้อผิดพลาดด้านการเปิดใช้งานโดยใช้โค้ดการออกการเปิดใช้งาน](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_troubleshoot_licensing.htm#Troubleshoot_activation)ในบทความแก้ไขปัญหาการติดตั้งในคู่มือนี้

## ลงทะเบียน Tableau Desktop และ Tableau Prep Builder

คุณจะมั่นใจในการลงทะเบียนที่มีความสม่ำเสมอทั่วทั้งองค์กรของคุณได้ด้วยการปรับทาสก์การลงทะเบียนสำเนาของ Tableau แต่ละฉบับให้เป็นแบบอัตโนมัติ หากต้องการปรับกระบวนการนี้ให้เป็นแบบอัตโนมัติสำหรับ Windows ให้เพิ่มบรรทัดคำสั่งเดียวที่มีตัวเลือกตัวติดตั้ง REGISTER="1" ตัวติดตั้งจะเรียกใช้ -register และลงทะเบียนผลิตภัณฑ์

หากต้องการลงทะเบียน Tableau จากบรรทัดคำสั่ง คุณต้องกรอกค่ารีจิสทรี (Windows) หรือ .plist (Mac) ล่วงหน้าบนคอมพิวเตอร์แต่ละเครื่องที่จะเรียกใช้ Tableau Desktop และ Tableau Prep Builder สำหรับ Windows คุณสามารถเรียกใช้กระบวนการนี้ระหว่างการติดตั้งได้ สำหรับ Windows และ Mac คุณสามารถดำเนินกระบวนการติดตั้งแล้วใช้ตัวเลือกบรรทัดคำสั่งการลงทะเบียน เมื่อ Tableau เริ่มต้นขึ้น จะทำการอ่านข้อมูลการลงทะเบียนและลงทะเบียน Tableau สำหรับผู้ใช้นั้น

ข้อมูลการลงทะเบียนจัดเก็บอยู่บนคอมพิวเตอร์ที่ติดตั้ง Tableau ไว้

- **Windows**: ข้อมูลอยู่ในรีจิสทรี
- **Mac**: ข้อมูลอยู่ในไฟล์ (`.plist`) รายการพร็อพเพอร์ตี้

ข้อมูลการลงทะเบียนประกอบด้วยฟิลด์ตำแหน่งต่างๆ ที่อาจเหมือนกันสำหรับผู้ใช้หลายราย (ตัวอย่างเช่น `city`, `country` และ `zip`) และฟิลด์ต่างๆ ที่มีความแตกต่างกันในผู้ใช้แต่ละราย (อีเมล, `first_name`, `last_name`, `title`)

> [!IMPORTANT]
> 
> สำหรับ Tableau Desktop คุณต้องรวมฟิลด์ `"opt_in"` และ `"privac_consent"` เพื่อลงทะเบียนผลิตภัณฑ์โดยใช้ตัวเลือกบรรทัดคำสั่งให้สำเร็จ

ข้อมูลการลงทะเบียนจะได้รับการบันทึกไว้ภายใต้ตำแหน่งใดตำแหน่งหนึ่งต่อไปนี้

- **Windows** รีจิสทรี: `HKEY_CURRENT_USER\Software\Tableau\Registration\Data`
- **Mac** ตำแหน่งไฟล์ `.plist`: `/Users/<user_name>/Library/Preferences/_<.plist_file_name>_`

วิธีการที่ง่ายที่สุดในการกรอกค่ารีจิสทรีหรือรายการพร็อพเพอร์ตี้ล่วงหน้าบนคอมพิวเตอร์หลายเครื่องคือการติดตั้งและลงทะเบียน Tableau บนคอมพิวเตอร์เครื่องหนึ่งด้วยตนเอง จากนั้นใช้รายการรีจิสทรีหรือไฟล์รายการพร็อพเพอร์ตี้ที่เติมโดยกระบวนการนั้นเป็นเทมเพลตสำหรับการอัปเดตรีจิสทรีบนคอมพิวเตอร์เครื่องอื่นๆ

### Windows

**ลงทะเบียน Tableau และสร้างเทมเพลต**

1. ในฐานะผู้ดูแลระบบบนคอมพิวเตอร์ ให้สำรองข้อมูลไฟล์รีจิสทรีก่อนที่คุณจะทำการเปลี่ยนแปลงใดๆ กับไฟล์
2. ติดตั้งและลงทะเบียนผลิตภัณฑ์ด้วยตนเองบนคอมพิวเตอร์ Windows อย่างน้อยหนึ่งเครื่อง คุณสามารถใช้ข้อมูลการลงทะเบียนเป็นเทมเพลตเมื่อทำการติดตั้ง Tableau บนคอมพิวเตอร์เครื่องอื่นๆ ได้
    
    ข้อมูลการลงทะเบียนจะได้รับการบันทึกไว้ในรีจิสทรี Windows ภายใต้คีย์ต่อไปนี้
    
    `HKEY_CURRENT_USER\Software\Tableau\Registration\Data`
3. ส่งออกข้อมูล (คีย์) ไปยังไฟล์ข้อความรีจิสทรี
4. สร้างสคริปต์ที่จะทำสิ่งดังต่อไปนี้
    
    1. ทำสำเนาของไฟล์ข้อความรีจิสทรีเทมเพลตและอัปเดตฟิลด์ต่างๆ ที่ไม่ซ้ำกันสำหรับผู้ใช้
    2. คัดลอกไฟล์ข้อความรีจิสทรีที่อัปเดตไปยังคอมพิวเตอร์ของผู้ใช้
    3. อัปเดตรีจิสทรีบนคอมพิวเตอร์เครื่องนั้น
    
    ฟิลด์ที่คุณอัปเดตจะขึ้นอยู่กับข้อมูลที่คุณต้องการส่งไปพร้อมกับการลงทะเบียน ดูข้อมูลเกี่ยวกับวิธีการปรับการอัปเดตไปยังรีจิสทรีให้เป็นแบบอัตโนมัติได้ที่เอกสาร Microsoft
    
    ต่อไปนี้คือการแสดงตัวอย่างของค่ารีจิสทรีที่คุณอาจพบในไฟล์รีจิสทรีที่ส่งออก
    
    `[HKEY_CURRENT_USER\Software\Tableau\Registration\Data]   "campaign_id"="   "company"="   "country"="   "db_title"="   "department"="   "elqCustomerGUID"="   "elqFormName"="   "email"="   "first_name"="   "form_environment"="   "form_variant"="   "ga_client_id"="   "job_role"="   "last_name"="   "lead_source"="   "lead_source_detail"="   "phone"="   "product_key"="   "product_name"="   "state"="   "title"="   "zip"="   "registration_date"="   "city"="   "industry"="   "opt_in"="   "privac_consent"="`

**ใช้เทมเพลตเพื่อลงทะเบียน Tableau บนคอมพิวเตอร์เครื่องอื่น**

1. บนคอมพิวเตอร์เครื่องอื่น ให้ติดตั้ง Tableau Desktop หรือ Tableau Prep Builder
2. เรียกใช้ `tableau.exe` หรือ `Tableau Prep Builder.exe` พร้อมตัวเลือก `-register`
    
    ตัวอย่าง:
    
    **Tableau Desktop**: “`Program Files\Tableau\Tableau <version>\bin\tableau.exe -register`”
    
    **Tableau Prep Builder**: "`Program Files\Tableau\Tableau Prep Builder<version>\Tableau Prep Builder.exe -register`"
    
    หากการลงทะเบียนสำเร็จ ไฟล์บันทึกการติดตั้งจะมีรายการคือ
    
    `Current registration state: complete / not needed`
    
    หากการลงทะเบียนไม่สำเร็จ Tableau จะปิดลงพร้อมรหัสข้อผิดพลาด `error 117` นอกจากนี้ คุณสามารถตรวจสอบไฟล์บันทึก ซึ่งมีข้อมูลเกี่ยวกับฟิลด์ที่ไม่ถูกต้องหรือหายไป ไฟล์บันทึกจะอยู่ในตำแหน่งนี้
    
    เอกสาร >ที่เก็บใน Tableau ของฉัน หรือ ที่เก็บใน Tableau Prep Builder ของฉัน > บันทึก\> log.txt
    
    หากการลงทะเบียนล้มเหลว จะต้องอัปเดตสคริปต์แบบอัตโนมัติที่คุณสร้างไว้ ดูเคล็ดลับการแก้ไขปัญหาได้ที่[แก้ไขปัญหาการติดตั้ง Tableau Desktop หรือ Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_troubleshoot.htm)

### Mac

**ลงทะเบียน Tableau และสร้างเทมเพลต**

หากต้องการลงทะเบียน Tableau Desktop หรือ Tableau Prep Builder บน Mac คุณสามารถใช้ Xcode หรือคำสั่ง `defaults` เพื่ออัปเดตไฟล์รายการพร็อพเพอร์ตี้ต่อไปนี้: `com.tableau.Registration.plist`

คุณสามารถค้นหาข้อมูลเพิ่มเติมเกี่ยวกับวิธีการแก้ไขไฟล์รายการพร็อพเพอร์ตี้ OS X ได้ที่ฝ่ายสนับสนุนของ Apple

1. ติดตั้งและลงทะเบียนผลิตภัณฑ์ด้วยตนเองบนคอมพิวเตอร์ Mac อย่างน้อยหนึ่งเครื่อง ซึ่งจะเป็นการสร้างไฟล์ `.plist` ที่คุณสามารถใช้เป็นเทมเพลตในการลงทะเบียน Tableau Desktop หรือ Tableau Prep Builder บนคอมพิวเตอร์เครื่องอื่นๆ
2. ไปที่ `/Users/_<user_name>_/Library/Preferences` และทำการสำรองข้อมูลไฟล์ `com.tableau.Registration.plist` ที่คุณต้องการใช้เป็นเทมเพลต
3. คัดลอกไฟล์ `com.tableau.Registration.plist` เทมเพลตไปยังโฟลเดอร์ `/Users/_<user_name<_/Library/Preferences` บน Mac ที่คุณต้องการติดตั้ง Tableau Desktop
4. เรียกใช้คำสั่งต่อไปนี้:
    
    `cd /Users/_<user_name>_/Library/Preferences`
    
    ตัวอย่าง:
    
    `cd /Users/agarcia/Library/Preferences`
5. สำหรับคีย์ `.plist` แต่ละรายการที่คุณต้องการอัปเดต ให้เรียกใช้คำสั่งต่อไปนี้:
    
    `defaults write com.tableau.Registration.plist _<key_value>_`
    
    ตัวอย่าง:
    
    `defaults write com.tableau.Registration.plist Data.first_name Ashley`
    
    `defaults write com.tableau.Registration.plist Data.last_name Garcia`

**ใช้เทมเพลตเพื่อลงทะเบียน Tableau บนคอมพิวเตอร์เครื่องอื่น**

- บนคอมพิวเตอร์เครื่องอื่น ให้ติดตั้ง Tableau Desktop หรือ Tableau Prep Builder
    
    ระหว่างการติดตั้ง คุณจะได้รับข้อความแจ้งเตือนสำหรับคีย์ผลิตภัณฑ์ตามด้วยตัวช่วยการเปิดใช้งาน หากคุณออกจากโปรแกรมก่อนที่การเปิดใช้งานหรือการลงทะเบียนจะเสร็จสมบูรณ์ หรือกำลังทำการติดตั้งแบบเงียบ ให้เริ่มแอปพลิเคชันเทอร์มินัล จากนั้นเรียกใช้คำสั่งต่อไปนี้
    
    - หากต้องการเปิดใช้งาน Tableau Desktop หรือ Tableau Prep Builder ให้เรียกใช้คำสั่งต่อไปนี้:
        
        **Tableau Desktop**: `"Tableau Desktop <version>.app/Contents/MacOS/Tableau" –activate _<product_key>_`
        
        **Tableau Prep Builder**: `"Tableau Prep Builder <vesion>.app/Contents/MacOS./Tableau Prep Builder" –activate <product_key>`
    - หากต้องการลงทะเบียน Tableau Desktop หรือ Tableau Prep Builder ให้เรียกใช้คำสั่งต่อไปนี้:
        
        **Tableau Desktop**: `"Tableau Desktop <version>.app/Contents/MacOS./Tableau" –register`
        
        **Tableau Prep Builder**: `"Tableau Prep Builder <vesion>.app/Contents/MacOS./Tableau Prep Builder" –register`

## ถอนการติดตั้ง Tableau Desktop และ Tableau Prep Builder

แม้ว่าจะไม่จำเป็นต้องถอนการติดตั้ง Tableau Desktop และ Tableau Prep Builder เวอร์ชันก่อนหน้าเมื่อทำการติดตั้งเวอร์ชันใหม่ แต่คุณสามารถถอนการติดตั้งแอปพลิเคชันเหล่านี้เวอร์ชันใดก็ได้หากคุณไม่ต้องการให้แอปพลิเคชันอยู่บนคอมพิวเตอร์อีกต่อไป

### Windows

หากต้องการถอนการติดตั้ง Tableau Desktop หรือ Tableau Prep Builder แบบเงียบจากบรรทัดคำสั่ง ให้ทำดังต่อไปนี้

1. เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลระบบ
2. ในตำแหน่งที่ติดตั้ง .exe ให้เรียกใช้คำสั่งดังต่อไปนี้:
    
    `TableauDesktop-<product_installer_name>.exe /uninstall /quiet`
    
    หรือ
    
    `TableauPrepBuilder-<product_installer_name>.exe /uninstall /quiet`
    
    ตัวอย่าง:
    
    `Downloads\TableauPrepBuilder-2021-1-4.exe /uninstall /quiet`

หากต้องการถอนการติดตั้ง Tableau Desktop หลายเวอร์ชันจากบรรทัดคำสั่ง ให้ทำดังต่อไปนี้

**หมายเหตุ**: ตัวเลือกนี้ไม่พร้อมใช้งานกับ Tableau Prep Builder

1. ติดตั้ง Tableau Desktop เวอร์ชันล่าสุดพร้อมตัวเลือก REMOVEINSTALLEDAPP
    
    ตัวอย่าง: `tableauDesktop-64bit-2021-4-4.exe /quiet /norestart ACCEPTEULA=1 REMOVEINSTALLEDAPP=1`
2. ยืนยันว่าเวอร์ชันที่เก่ากว่าทั้งหมดได้รับการถอนการติดตั้งยกเว้นเวอร์ชันล่าสุด
3. ถอนการติดตั้งเวอร์ชันล่าสุด ตัวอย่าง: `tableauDesktop-64bit-2021-4-4.exe /uninstall /quiet /norestart`
4. ลบโฟลเดอร์ทั้งหมดที่ไม่ได้ใช้ตามขั้นตอนใน[การลบ Tableau Desktop ออกทั้งหมด](https://kb.tableau.com/articles/howto/completely-removing-tableau-desktop?lang=th-th)

### Mac

หากต้องการถอนการติดตั้ง Tableau Desktop บน Mac ให้ทำดังต่อไปนี้

1. หากจำเป็นต้องมีการปิดใช้งานหรือส่งคืนคีย์ผลิตภัณฑ์ ให้เรียกใช้ตัวเลือก `-return` บนออบเจ็กต์ Tableau ในพาธ `/Applications` หากต้องการข้อมูลเพิ่มเติม โปรดดู[ย้ายหรือปิดใช้งานคีย์ผลิตภัณฑ์](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_move_or_deactivate.htm).
2. ลากแอปพลิเคชันและทางลัดบนเดสก์ท็อป (หากมี) ไปยังโฟลเดอร์ขยะ จากนั้นล้างข้อมูลขยะของคุณ
3. ถอนการติดตั้งไดรเวอร์ใดๆ ที่ได้มีการติดตั้งไว้โดยอัตโนมัติ

## บทความอื่นๆ ในส่วนนี้