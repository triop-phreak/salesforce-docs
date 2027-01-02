---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d46cde5ccccb4748f6f46856654b1261433a1e9e52f5f32019d686b1d7ec69a
title: ใช้เซิร์ฟเวอร์ Web Map Service (WMS)
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/maps_mapsources_wms.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/maps_mapsources_wms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4eeccbc78ce974bb84bdd7ffa49c4c9a43a64e3f03c110735b36fde64ed6550d
description: Connect to and use Web Map Service (WMS) servers as background maps in Tableau.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ใช้เซิร์ฟเวอร์ Web Map Service (WMS)

ใน Tableau Desktop คุณสามารถเชื่อมต่อกับเซิร์ฟเวอร์แผนที่ด้วยโปรโตคอล Web Map Service (WMS) WMS เป็นโปรโตคอลมาตรฐานสำหรับการขอและรับภาพที่อ้างอิงทางภูมิศาสตร์

คุณสามารถเชื่อมต่อกับเซิร์ฟเวอร์ WMS ที่รองรับมาตรฐาน WMS 1.0.0, 1.1.0 หรือ 1.1.1

## เชื่อมต่อกับเซิร์ฟเวอร์ WMS

1. ใน Tableau Desktop ให้เลือกแผนที่ > แผนที่พื้นหลัง > เซิร์ฟเวอร์ WMS
2. ในกล่องโต้ตอบ "เพิ่มเซิร์ฟเวอร์ WMS" ให้พิมพ์ URL สำหรับเซิร์ฟเวอร์ที่คุณต้องการเชื่อมต่อกับ Tableau จากนั้นคลิกตกลง

![กล่องโต้ตอบเพิ่มเซิร์ฟเวอร์ WMS พร้อมฟิลด์ว่างสำหรับ URL ของเซิร์ฟเวอร์](/tableau/current/th-th/public/desktop/th-th/Img/map_mapsources_wms1.png)

คุณสามารถเพิ่มเซิร์ฟเวอร์แผนที่ลงในเวิร์กบุ๊กได้มากเท่าที่คุณต้องการ แต่ละเซิร์ฟเวอร์ WMS ที่คุณเพิ่มจะปรากฏเป็นแผนที่พื้นหลังในเมนู**แผนที่พื้นหลัง**

### บันทึกเซิร์ฟเวอร์ WMS เป็น Tableau Map Source

หลังจากที่คุณเพิ่มเซิร์ฟเวอร์ WMS ลงในเวิร์กบุ๊กของคุณ เซิร์ฟเวอร์จะถูกบันทึกพร้อมกับเวิร์กบุ๊กและพร้อมสำหรับทุกคนที่คุณแชร์เวิร์กบุ๊กให้ คุณยังสามารถบันทึกเซิร์ฟเวอร์ WMS เป็นไฟล์ Tableau Map Source (.tms) ซึ่งคุณสามารถแชร์กับผู้อื่นเพื่อให้พวกเขาสามารถเชื่อมต่อและใช้เซิร์ฟเวอร์ ในเวิร์กบุ๊กของพวกเขาเองได้อย่างรวดเร็ว

สำหรับข้อมูลเพิ่มเติมเกี่ยวกับวิธีการบันทึกแผนที่เป็น Tableau Map Source โปรดดู[บันทึกแหล่งที่มาของแผนที่](https://help.tableau.com/current/public/desktop/th-th/maps_mapsources_export.htm)

## ใช้แผนที่พื้นหลัง WMS

หลังจากที่คุณเชื่อมต่อกับเซิร์ฟเวอร์ WMS คุณสามารถสร้างมุมมองแผนที่โดยใช้แผนที่พื้นหลัง WMS ที่ Tableau สร้างขึ้น

**หากต้องการสร้างมุมมองแผนที่โดยใช้เซิร์ฟเวอร์ WMS:**

1. ใน Tableau Desktop ให้เลือกแผนที่ > แผนที่พื้นหลัง จากนั้นเลือกแผนที่พื้นหลัง WMS เพื่อใช้ในมุมมอง
    
    ![เมนูแผนที่ขยายพร้อมด้วยแผนที่พื้นหลังและบริการแผนที่เว็บ GeoServer ที่ถูกเลือก](/tableau/current/th-th/public/desktop/th-th/Img/map_mapsources_wms4.png)
2. เพิ่มฟิลด์ข้อมูลด้านภูมิศาสตร์ไปยังมุมมอง
    
    หากต้องการข้อมูลเพิ่มเติม โปรดดู[แนวคิดการแมปใน Tableau](https://help.tableau.com/current/public/desktop/th-th/maps_build.htm)
    
    ![เพิ่มฟิลด์ภูมิศาสตร์สองฟิลด์ (ประเทศและรัฐ) ลงในมุมมองแผนที่สหรัฐอเมริกา](/tableau/current/th-th/public/desktop/th-th/Img/map_mapsources_wms5.png)
3. เลือกแผนที่ > เลเยอร์แผนที่ จากนั้นเลือกเลเยอร์แผนที่ที่คุณต้องการแสดงในมุมมอง
    
    หากต้องการข้อมูลเพิ่มเติม โปรดดู[ปรับแต่งรูปลักษณ์ของแผนที่ของคุณ](https://help.tableau.com/current/public/desktop/th-th/maps_options.htm)
    
    ![รายการเลเยอร์แผนที่ที่สามารถนำไปใช้กับมุมมองได้](/tableau/current/th-th/public/desktop/th-th/Img/map_mapsources_wms6.png)

## ข้อควรพิจารณาด้านประสิทธิภาพ

เนื้อหา ความเร็ว และประสิทธิภาพของเซิร์ฟเวอร์ WMS ขึ้นอยู่กับเครือข่ายและผู้ให้บริการ WMS หากการเชื่อมต่ออินเทอร์เน็ตของคุณถูกรบกวนหรือหากคุณกำลังทำงานภายใต้ข้อจำกัดของไฟร์วอลล์ คุณสามารถใช้แผนที่พื้นหลังแบบออฟไลน์ที่ติดตั้งใน Tableau Desktop เพื่อหลีกเลี่ยงปัญหาด้านประสิทธิภาพในขณะที่คุณสร้างมุมมองแผนที่ของคุณ คุณสามารถสลับเป็นเซิร์ฟเวอร์ WMS ได้ตลอดเวลา

**หมายเหตุ:** ด้วยแผนที่พื้นหลังแบบออฟไลน์ คุณอาจเข้าถึงการซูมได้สูงสุดสี่ระดับเท่านั้น หากต้องการข้อมูลเพิ่มเติม โปรดดู[เลือกแผนที่พื้นหลัง](https://help.tableau.com/current/public/desktop/th-th/maps_mapsources.htm)

## ระบบอ้างอิงเชิงพื้นที่ที่รองรับ

Tableau รองรับรายการรหัสระบบอ้างอิงเชิงพื้นที่ (SRS) / European Petroleum Survey Group (EPSG) ต่อไปนี้อัตโนมัติ เซิร์ฟเวอร์ WMS ต้องรองรับระบบอ้างอิงเชิงพื้นที่อย่างน้อยหนึ่งระบบเพื่อใช้งานกับฟีเจอร์การสร้างแผนที่ของ Tableauได้

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p><b>รหัส SRS/EPSG ที่รองรับใน Tableau:</b></p></td></tr><tr><td><p>3857 - WGS 84 / Pseudo-Mercator [ค่าเริ่มต้น]</p><p>4326 - WGS 84</p><p>4269 - NAD83</p><p>3824 - TWD97</p><p>3889 - IGRS</p><p>4019 - ไม่ทราบดาตั้มอ้างอิงตามวงรี GRS 80</p><p>4023 - MOLDREF99</p><p>4030 - ไม่ทราบดาตั้มอ้างอิงตามวงรี WGS 84</p><p>4031 - ไม่ทราบดาตั้มอ้างอิงตามวงรี GEM 10C</p><p>4046 - RGRDC 2005</p><p>4075 - SREF98</p><p>4081 - REGCAN95</p><p>4126 - LKS94 (ETRS89)</p><p>4130 - Moznet</p><p>4140 - NAD83(CSRS98)</p><p>4148 - Hartebeesthoek94</p><p>4151 - CHTRF95</p><p>4152 - NAD83(HARN)</p><p>4163 - Yemen NGN96</p><p>4166 - Korean 1995</p><p>4167 - NZGD2000</p><p>4170 - SIRGAS 1995</p><p>4171 - RGF93</p><p>4172 - POSGAR</p><p>4173 - IRENET95</p><p>4176 - Australian Antarctic</p><p>4180 - EST97</p><p>4189 - REGVEN</p><p>4190 - POSGAR 98</p><p>4258 - ETRS89</p><p>4283 - GDA94</p><p>4319 - KUDAMS</p><p>4612 - JGD2000</p><p>4617 - NAD83(CSRS)</p><p>4619 - SWEREF99</p><p>4627 - RGR92</p><p>4640 - RRAF 1991</p><p>4645 - RGNC 1991</p><p>4659 - ISN93</p><p>4661 - LKS92</p><p>4667 - IKBD-92</p><p>4669 - LKS94</p><p>4670 - IGM95</p><p>4674 - SIRGAS 2000</p><p>4686 - MAGNA-SIRGAS</p><p>4687 - RGPF</p><p>4693 - Nakhl-e Ghanem</p><p>4694 - POSGAR 94</p><p>4702 - Mauritania 1999</p><p>4737 - Korea 2000</p><p>4742 - GDM2000</p><p>4747 - GR96</p><p>4749 - RGNC91-93</p><p>4755 - DGN95</p><p>4756 - VN-2000</p><p>4757 - SVY21</p><p>4758 - JAD2001</p><p>4759 - NAD83(NSRS2007)</p><p>4761 - HTRS96</p><p>4762 - BDA2000</p><p>4763 - Pitcairn 2006</p><p>4764 - RSRGD2000</p><p>4765 - Slovenia 1996</p><p>102100 - WGS 84 Web Mercator (ทรงกลม)</p></td></tr></tbody></table>

## ดูเพิ่มเติม:

[ใช้แผนที่ Mapbox](https://help.tableau.com/current/public/desktop/th-th/maps_mapsources_mapbox.htm)

[บันทึกแหล่งที่มาของแผนที่](https://help.tableau.com/current/public/desktop/th-th/maps_mapsources_export.htm)

[นำเข้าแหล่งที่มาของแผนที่](https://help.tableau.com/current/public/desktop/th-th/maps_mapsources_import.htm)

[เลือกแผนที่พื้นหลัง](https://help.tableau.com/current/public/desktop/th-th/maps_mapsources.htm)

[ปรับแต่งรูปลักษณ์ของแผนที่ของคุณ](https://help.tableau.com/current/public/desktop/th-th/maps_options.htm)