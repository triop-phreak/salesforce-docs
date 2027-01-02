---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0839f13a464048a9b97138e438e06ffce9bf328328dffc260fa0f70af7901d6e
title: เข้าถึงไซต์โดยตรงจากไคลเอ็นต์ที่เชื่อมต่อ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/to_connected_clients.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32bf071e8fc341c1a4ecdac81bd4b27708a780470ad70e3f29aa3f1926c1014a
description: Manage direct access to sites from connected Tableau clients.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เข้าถึงไซต์จากไคลเอ็นต์ที่เชื่อมต่อ

ตามค่าเริ่มต้น Tableau Server จะอนุญาตให้ผู้ใช้เข้าถึงไซต์ของตนได้โดยตรงจาก_ไคลเอ็นต์_ Tableau โดยจะอนุญาตให้เข้าถึงหลังจากที่ผู้ใช้ให้ข้อมูลเข้าสู่ระบบในครั้งแรกที่เข้าสู่ระบบจากไคลเอ็นต์ ไคลเอ็นต์ในกรณีนี้คือแอปพลิเคชันหรือบริการของ Tableau ที่สามารถแลกเปลี่ยนข้อมูลกับ Tableau Server ได้ ตัวอย่างไคลเอ็นต์ Tableau ได้แก่ Tableau Desktop, Tableau Prep Builder, Tableau Bridge และ Tableau Mobile

Tableau Server จะสร้าง_ไคลเอ็นต์ที่เชื่อมต่อ_โดยการสร้างโทเค็นการรีเฟรช ที่ปลอดภัยที่จะระบุผู้ใช้โดยไม่ซ้ำกันเมื่อผู้ใช้เข้าสู่ระบบจากไคลเอ็นต์