---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8780ccccab094fbefb9dbb63d5f1b6b31de3d59760f77b8f0351684318321de
title: สร้างแผนที่ใน Tableau
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/public/desktop/maps_build2.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/th-th/maps_build2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96fe944010ab79e61c742073af257c0f0950f023ece13a019ff2bcaefc075150
description: Overview of building different map types in Tableau, from simple to choropleth.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างแผนที่ใน Tableau

  
  

## คุณต้องการสร้างแผนที่ประเภทใด

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td style="text-align: center;"><a href="https://help.tableau.com/v0.0/public/desktop/th-th/maps_howto_simple.htm"><h3 is="heading-item" :level="3" id="แผนที่แบบง่าย">แผนที่แบบง่าย</h3><p><img src="https://help.tableau.com/v0.0/public/desktop/th-th/Img/maps_build2.1.1.png" alt="แผนที่เรียบง่ายของสหรัฐอเมริกา"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/v0.0/public/desktop/th-th/maps_shapefiles.htm"><h3 is="heading-item" :level="3" id="แผนที่จากไฟล์เชิงพื้นที่">แผนที่จากไฟล์เชิงพื้นที่</h3><p><img src="https://help.tableau.com/v0.0/public/desktop/th-th/Img/spatialdata12.png" alt="แผนที่แอฟริกาพร้อมไฮไลต์ประเทศ 3 ประเทศ"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/v0.0/public/desktop/th-th/maps_howto_symbol.htm"><h3 is="heading-item" :level="3" id="แผนที่สัญลักษณ์ตามสัดส่วน">แผนที่สัญลักษณ์ตามสัดส่วน</h3><p><img src="https://help.tableau.com/v0.0/public/desktop/th-th/Img/maps_symbol6.png" alt="แผนที่แสดงศูนย์กลางแผ่นดินไหวและขอบเขตของแผ่นเปลือกโลก"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/v0.0/public/desktop/th-th/maps_howto_pointdistribution.htm"><h3 is="heading-item" :level="3" id="แผนที่การกระจายจุด">แผนที่การกระจายจุด</h3><p><img src="https://help.tableau.com/v0.0/public/desktop/th-th/Img/pointdistribution_maps1.png" alt="แผนที่ที่มีจุดข้อมูลรวมกลุ่มกันในภาคตะวันออกของสหรัฐอเมริกา"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/v0.0/public/desktop/th-th/maps_howto_heatmap.htm"><h3 is="heading-item" :level="3" id="ฮีตแมป-แผนที่ความหนาแน่น">ฮีตแมป (แผนที่ความหนาแน่น)</h3><p><img src="https://help.tableau.com/v0.0/public/desktop/th-th/Img/maps_density.png" alt="แผนที่ความหนาแน่นของเมืองนิวยอร์ก"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/v0.0/public/desktop/th-th/maps_howto_choropleth.htm"><h3 is="heading-item" :level="3" id="แผนที่เต็ม-แถบสี">แผนที่เต็ม (แถบสี)</h3><p><img src="https://help.tableau.com/v0.0/public/desktop/th-th/Img/choropleth_maps1.png" alt="แผนที่โคโรเพลธของสหรัฐอเมริกา"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/v0.0/public/desktop/th-th/maps_howto_flow.htm"><h3 is="heading-item" :level="3" id="แผนผังโฟลว์-เส้นทาง">แผนผังโฟลว์ (เส้นทาง)</h3><p><img src="https://help.tableau.com/v0.0/public/desktop/th-th/Img/flow_maps1.png" alt="แผนที่พร้อมเส้นรหัสสีเหนือเอเชียตะวันออกและมหาสมุทรแปซิฟิก เพื่อระบุเส้นทางการบิน"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/v0.0/public/desktop/th-th/maps_howto_origin_destination.htm"><h3 is="heading-item" :level="3" id="แผนที่ต้นทางปลายทาง">แผนที่ต้นทาง-ปลายทาง</h3><p><img src="https://help.tableau.com/v0.0/public/desktop/th-th/Img/spidermap1.png" alt="แผนที่ต้นทาง-ปลายทางที่มีเส้นสีน้ำเงินทอดยาวจากจุดบนแนวชายฝั่ง"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/v0.0/public/desktop/th-th/maps_dualaxis.htm"><h3 is="heading-item" :level="3" id="แผนที่แกนคู่-แบบเลเยอร์">แผนที่แกนคู่ (แบบเลเยอร์)</h3><p><img src="https://help.tableau.com/v0.0/public/desktop/th-th/Img/maps_build2.3.png" alt="แผนที่แกนคู่ (หลายชั้น) ของสหรัฐอเมริกา"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/v0.0/public/desktop/th-th/maps_howto_filledpiechart.htm"><h3 is="heading-item" :level="3" id="แผนที่เต็มพร้อมแผนภูมิวงกลม">แผนที่เต็มพร้อมแผนภูมิวงกลม</h3><p><img src="https://help.tableau.com/v0.0/public/desktop/th-th/Img/maps_build2.2.png" alt="แผนที่เต็มไปด้วยแผนภูมิวงกลมของสหรัฐอเมริกา"></p></a></td></tr></tbody></table>

## บทความอื่นๆ ในส่วนนี้