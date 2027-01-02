---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd366e8c7de0a29b0395128bb68750076e52bf2baca2a7d190c9e964d60870da
title: การลดเวลาอัปโหลด
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3c96015f8a458c13bbadb4db5d8f236c82770214cdff1446987f9cd03005ed6
description: Reduce upload times when publishing workbooks to Tableau Server.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ลดเวลาอัปโหลดไปยัง Tableau Server

คุณได้สร้างเวิร์กบุ๊กของคุณและวิเคราะห์การบันทึกประสิทธิภาพของเวิร์กบุ๊กเพื่อตรวจสอบให้แน่ใจว่าเวิร์กบุ๊กได้รับการเพิ่มประสิทธิภาพความเร็วแล้ว ตอนนี้คุณก็พร้อมเผยแพร่เวิร์กบุ๊กไปยัง Tableau Server การลดเวลาอัปโหลดไปยัง Tableau Server อาจทำไม่ได้เสมอไป แต่โปรดคำนึงถึงข้อควรพิจารณาเหล่านี้

### หลีกเลี่ยงการเผยแพร่เวิร์กบุ๊กแบบแพ็กเกจ

วิธีที่ดีที่สุดคือเผยแพร่เวิร์กบุ๊ก (.twb files) และแหล่งข้อมูลแยกกัน แทนที่จะเผยแพร่พร้อมกันเป็นเวิร์กบุ๊กแบบแพ็กเกจ (.twbx files) วิธีนี้อาจไม่ได้ทำให้การอัปโหลดเวิร์กบุ๊กและแหล่งข้อมูลเริ่มต้นของคุณเร็วขึ้นกว่าการเผยแพร่พร้อมกัน แต่วิธีนี้ทำให้การเผยแพร่เวิร์กบุ๊กใหม่รวดเร็วยิ่งขึ้น (หากคุณไม่ต้องเผยแพร่แหล่งข้อมูลใหม่อีก) และทำให้แหล่งข้อมูลพร้อมใช้งานออนไลน์สำหรับเวิร์กบุ๊กใหม่ สำหรับแหล่งข้อมูลที่มีการแยกข้อมูล ยังช่วยให้คุณกำหนดเวลาการรีเฟรชอัตโนมัติได้

### ทำให้การแยกข้อมูลเล็กลง

สำหรับการแยกข้อมูล Tableau คุณช่วยทำให้การอัปโหลดเร็วขึ้นได้ด้วยการทำให้การแยกข้อมูลเล็กลง เมื่อคุณสร้างการแยกข้อมูล ให้พิจารณา

- ลบฟิลด์ที่ไม่ได้ใช้จากการแยกข้อมูล
- ทำให้การแยกข้อมูลเล็กลงด้วยการสุ่มตัวอย่างและการกรอง
- รวมข้อมูลสำหรับมิติข้อมูลที่มองเห็นได้

### ดูเพิ่มเติม

[แยกข้อมูลของคุณ](https://help.tableau.com/current/pro/desktop/th-th/extracting_data.htm)

[เผยแพร่แหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/publish_datasources.htm)