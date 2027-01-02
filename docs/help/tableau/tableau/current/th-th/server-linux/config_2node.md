---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1adc580dded4f8c405e2e3bdb7bcd2cf4077417b8431eeaa4c1984ccc81e3903
title: ติดตั้ง Tableau Server บนคลัสเตอร์แบบสองโหนด
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/config_2node.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/config_2node.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 955268624e863a9b9ac04d44a082c0cec5e2281ace3107d9f1cf814816c936c0
description: Install Tableau Server on a two-node cluster to spread work across machines for performance.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ติดตั้ง Tableau Server บนคลัสเตอร์แบบสองโหนด

เมื่อคุณติดตั้ง Tableau Server บนคลัสเตอร์แบบสองโหนด คุณสามารถติดตั้งกระบวนการของเซิร์ฟเวอร์บนโหนดหนึ่งหรือทั้งสองโหนดได้ คลัสเตอร์แบบสองโหนดสามารถปรับปรุงประสิทธิภาพของ Tableau Server ได้ เนื่องจากงานจะกระจายไปยังหลายเครื่อง

โปรดสังเกตสิ่งต่อไปนี้เกี่ยวกับคลัสเตอร์แบบสองโหนด

- คลัสเตอร์แบบสองโหนดไม่ได้จัดเตรียมการเปลี่ยนระบบเมื่อผิดพลาดหรือการรองรับความพร้อมใช้งานสูง
- คุณไม่สามารถติดตั้งที่เก็บมากกว่าหนึ่งอินสแตนซ์บนคลัสเตอร์แบบสองโหนด และที่เก็บต้องอยู่บนโหนดเริ่มต้น

หากคุณต้องการเปลี่ยนระบบเมื่อผิดพลาดหรือความพร้อมใช้งานสูง หรือต้องการอินสแตนซ์ที่สองของที่เก็บ คุณต้องติดตั้ง Tableau Server บนคอมพิวเตอร์คลัสเตอร์อย่างน้อยสามเครื่อง ในคลัสเตอร์ที่มีโหนดอย่างน้อยสามโหนด คุณสามารถกำหนดค่าอินสแตนซ์ของที่เก็บได้สองอินสแตนซ์ ซึ่งจะทำให้คลัสเตอร์ของคุณมีความสามารถในการเปลี่ยนระบบเมื่อผิดพลาด