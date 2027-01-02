---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ad75c18049409ace66d548e355cccdbaf5227efefd163958de7d6a99aae0105
title: ข้อผิดพลาดเกี่ยวกับคุกกี้ของบุคคลที่สาม
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/trusted_auth_trouble_cookie.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/trusted_auth_trouble_cookie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b275c5615a43634b7fb421ba6b343bc2d726ceb25b9b9de05debba8fbe73fc0
description: Resolve third-party and first-party cookie restriction errors.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ข้อผิดพลาดเกี่ยวกับการจำกัดคุกกี้

เมื่อผู้ใช้เข้าสู่ระบบ Tableau Server คุกกี้ของเซสชันจะถูกเก็บไว้ในเบราว์เซอร์ในเครื่องของตน การเก็บคุกกี้คือวิธีที่ Tableau Server คอยตรวจสอบว่าผู้ใช้ที่เข้าสู่ระบบได้รับการตรวจสอบสิทธิ์และสามารถเข้าถึงเซิร์ฟเวอร์ได้ เนื่องจากคุกกี้ถูกกำหนดด้วยโดเมนหรือโดเมนย่อยเดียวกันกับแถบที่อยู่ของเบราว์เซอร์ จึงถือว่าเป็นคุกกี้ของบุคคลที่หนึ่ง หากเบราว์เซอร์ของผู้ใช้ถูกกำหนดค่าให้บล็อกคุกกี้ของบุคคลที่หนึ่ง บุคคลที่หนึ่งจะเข้าสู่ระบบ Tableau Server ไม่ได้

เมื่อผู้ใช้เข้าสู่ระบบ Tableau Server ผ่านมุมมองแบบฝังหรืออยู่ในสภาพแวดล้อมที่มีการกำหนดค่าการตรวจสอบสิทธิ์ที่เชื่อถือได้จะเกิดสิ่งเดียวกันขึ้น: คุกกี้จะถูกเก็บไว้ อย่างไรก็ตาม ในกรณีนี้ที่เบราว์เซอร์ถือว่าคุกกี้เป็นคุกกี้ของบุคคลที่สาม เนื่องจากคุกกี้ถูกกำหนดด้วยโดเมนที่ต่างจากที่แสดงในแถบที่อยู่ของเบราว์เซอร์ หากเว็บเบราว์เซอร์ของผู้ใช้ถูกกำหนดให้บล็อกคุกกี้ของบุคคลที่สาม การตรวจสอบสิทธิ์ใน Tableau Server จะล้มเหลว เพื่อป้องกันไม่ให้เกิดขึ้น ต้องกำหนดค่าเว็บเบราว์เซอร์เพื่ออนุญาตคุกกี้ของบุคคลที่สาม