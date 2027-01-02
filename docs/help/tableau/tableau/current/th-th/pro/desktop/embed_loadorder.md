---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb5c730083310f8535f9ab0f5cfeb4f148cf287b6eba0c5c42163d135ad01e20
title: ควบคุมลำดับการโหลดสำหรับมุมมองแบบฝังหลายรายการ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/embed_loadorder.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/embed_loadorder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 596e93ad6e92dd0c81f781626b9e7b8bda309a522bec87c820b97b553bd6a9c1
description: โค้ดฝังสำหรับ Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ควบคุมลำดับการโหลดสำหรับมุมมองแบบฝังหลายรายการ

> [!TIP]
> 
> โค้ดฝังสำหรับ Tableau Server 2022.3 และใหม่กว่านั้นและ Tableau Cloud ได้เปลี่ยนไปใช้ “การฝัง API v3” แล้ว หากต้องการข้อมูลปัจจุบันเกี่ยวกับการฝัง โปรดดู[ความช่วยเหลือเกี่ยวกับการฝัง API](https://help.tableau.com/current/api/embedding_api/th-th/index.html) ข้อมูลในหัวข้อนี้มีไว้สำหรับการฝังเวอร์ชันก่อนหน้า (โดยใช้ Tableau JavaScript API v1 และ v2)

ควบคุมลำดับการโหลดโดยใช้การฝังเวอร์ชันก่อนหน้า

คุณสามารถควบคุมลำดับการโหลดมุมมองหลายรายการสำหรับคนที่กำลังทำงานกับมุมมองของคุณได้ คุณจะเข้าถึงฟีเจอร์นี้ได้โดยใช้โค้ดฝังที่ใช้ไฟล์ JavaScript ของ Tableau เท่านั้น

ในตัวอย่างต่อไปนี้มีการฝังมุมมองสองรายการ มุมมองที่สองโหลดก่อน แล้วตามด้วยมุมมองด้านบน หากคุณฝังมุมมองหลายรายการและระบุค่าลำดับการโหลดเดียวกัน หรือหากไม่ได้ระบุพารามิเตอร์ลำดับการโหลด มุมมองเหล่านั้นจะโหลดตามลำดับที่ปรากฏในหน้า

**ตัวอย่างแท็กสคริปต์**

<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'> 
</script> 
<object class='tableauViz' width='600' height='400' style='display:none;'> 
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='MyCoSales/TopPerformers' /> 
   <param name='tabs' value='yes' /> 
   <param name='toolbar' value='yes' /> 
   <param name='filter' value='Salesperson=Top 5' /> 
   <param name='load-order' value='0' /> 
</object> 
<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'> 
</script> 
<object class='tableauViz' width='600' height='400' style='display:none;'> 
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='MyCoSales/SalesScoreCard' /> 
   <param name='tabs' value='yes' /> 
   <param name='toolbar' value='yes' />  
   <param name='load-order' value='-1' /> 
</object>