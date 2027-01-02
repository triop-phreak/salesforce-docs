---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1e0e532e0cf2bec32629c599cf4e79df05c8a9142b53029cbe715ce443ab102
title: "บทแนะนำ: เริ่มต้นใช้งาน Tableau Desktop"
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/guides/get-started-tutorial/get-started-tutorial-home.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-home.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87a2b255f2c51dc923a3edf6493004652549b4d2d5bbf259eaf18aea43690067
description: Overview of the Get Started with Tableau Desktop tutorial and its story.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บทแนะนำ: เริ่มต้นใช้งาน Tableau Desktop

##### เรียนรู้วิธีเชื่อมต่อกับข้อมูล สร้างการแสดงข้อมูลเป็นภาพ นำเสนอสิ่งที่คุณค้นพบ และแชร์ข้อมูลเชิงลึกของคุณกับผู้อื่น

บทแนะนำนี้จะแนะนำคุณเกี่ยวกับฟีเจอร์และฟังก์ชันต่างๆ ของ Tableau Desktop ขณะที่คุณเรียนรู้อยู่ในบทแนะนำนี้ คุณจะได้สร้างการแสดงเป็นภาพที่หลากหลายในเวิร์กบุ๊ก Tableau ขั้นตอนและเวิร์กบุ๊กที่คุณจะทำนั้นขึ้นอยู่กับเรื่องราวเกี่ยวกับพนักงานที่ทำงานในสำนักงานใหญ่ของเครือข่ายค้าปลีกขนาดใหญ่ เรื่องราวจะเผยออกมาเมื่อคุณถามคำถามเกี่ยวกับธุรกิจและประสิทธิภาพของธุรกิจ

คุณจะได้เรียนรู้วิธีเชื่อมต่อกับข้อมูล สร้าง นำเสนอ และแชร์มุมมองที่เป็นประโยชน์ ตลอดจนปรับใช้ฟีเจอร์ที่สำคัญใน Tableau Desktop ไปพร้อมกัน งบประมาณระหว่าง 1 ถึง 3 ชั่วโมงเพื่อทำตามขั้นตอนให้เสร็จสมบูรณ์

## นี่คือเรื่องราว...

สมมติว่าคุณเป็นพนักงานของเครือข่ายค้าปลีกขนาดใหญ่ ผู้จัดการของคุณเพิ่งได้รับรายงานการขายรายประจำไตรมาส และสังเกตเห็นว่ายอดขายของบางผลิตภัณฑ์ดีกว่าผลิตภัณฑ์อื่นๆ และกำไรในบางพื้นที่ไม่เป็นไปตามที่เธอคาดหวังไว้ เจ้านายของคุณให้ความสนใจกับสรุปของรายงานนี้ว่า: เป็นหน้าที่ของคุณที่จะต้องพิจารณายอดขายโดยรวมและความสามารถในการทำกำไร เพื่อดูว่าคุณสามารถหาสิ่งที่กระตุ้นตัวเลขเหล่านี้ได้หรือไม่

เธอยังขอให้คุณระบุจุดที่ต้องปรับปรุงและนำเสนอสิ่งที่คุณค้นพบต่อทีม ทีมสามารถสำรวจผลลัพธ์ของคุณและดำเนินการเพื่อปรับปรุงยอดขายและกำไรสำหรับสายผลิตภัณฑ์ของบริษัท

คุณจะใช้ Tableau Desktop เพื่อสร้างมุมมองที่เรียบง่ายของข้อมูลผลิตภัณฑ์ สร้างแผนที่การขายผลิตภัณฑ์และกำไรตามภูมิภาค สร้างแดชบอร์ดของสิ่งที่คุณค้นพบ จากนั้นสร้างเรื่องราวของคุณที่จะนำเสนอ หลังจากนั้น คุณจะแชร์สิ่งที่คุณค้นพบบนเว็บเพื่อให้สมาชิกในทีมที่อยู่ห่างไกลได้ดู

ขยายส่วน**เรียนรู้เพิ่มเติม**สำหรับพื้นหลังและตัวอย่าง ลองทำตามนี้:

เรียนรู้เพิ่มเติม: การเชื่อมต่อกับข้อมูล

เริ่มแรกให้ทำตามขั้นตอนใน "ตัวอย่าง" - แหล่งข้อมูล "Superstore" (เราจะแสดงให้คุณเห็นว่าทำอย่างไร) หลังจากที่คุณได้ใช้ฟังก์ชันหลักใน Tableau Desktop แล้ว ให้ลองทำตามขั้นตอนเหล่านี้โดยใช้ข้อมูลของคุณเอง

หากคุณต้องการดาวน์โหลดชุดข้อมูล Superstore คุณสามารถเข้าถึงได้จากหน้า[ตัวอย่างข้อมูล Tableau Public](https://public.tableau.com/th-th/app/learn/sample-data)

<table class="table-list"><thead><tr><th><h2 is="heading-item" :level="2" id="ขั้นตอน">ขั้นตอน</h2></th><th></th></tr></thead><tbody><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-connect.htm" class="xref">ขั้นตอนที่ 1: เชื่อมต่อกับข้อมูลของคุณ</a></h5><div class="mobile-hide">เรียนรู้ทั้งหมดเกี่ยวกับหน้า "เริ่มต้น" และวิธีเชื่อมต่อกับข้อมูลของคุณ</div></td><td class="table-list__link"><p><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-connect.htm" class="link">ไปที่ขั้นตอน</a></p></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-drag.htm" class="xref">ขั้นตอนที่ 2: ลากแล้ววางเพื่อดูการแสดงผลแรก</a></h5><div class="mobile-hide">ทำความรู้จักกับพื้นที่ทำงาน Tableau เรียนรู้ภาษาของ Tableau และเริ่มตรวจสอบข้อมูลของคุณ</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-drag.htm" class="link">ไปที่ขั้นตอน</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-focus.htm" class="xref">ขั้นตอนที่ 3: มุ่งเน้นผลลัพธ์ของคุณ</a></h5><div class="mobile-hide">ถามคำถามที่ลึกยิ่งขึ้นและใช้เครื่องมือเพิ่มเติมเพื่อปรับแต่งมุมมอง และรับข้อมูลเชิงลึกเกี่ยวกับข้อมูลของคุณ</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-focus.htm" class="link">ไปที่ขั้นตอน</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-explore.htm" class="xref">ขั้นตอนที่ 4: สำรวจข้อมูลของคุณตามภูมิศาสตร์</a></h5><div class="mobile-hide">เรียนรู้วิธีพล็อตข้อมูลของคุณบนแผนที่เพื่อดูว่าคุณสามารถระบุแนวโน้มได้หรือไม่</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-explore.htm" class="link">ไปที่ขั้นตอน</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-drilldown.htm" class="xref">ขั้นตอนที่ 5: ดูรายละเอียดแบบเจาะลึก</a></h5><div class="mobile-hide">เจาะลึกรายละเอียดข้อมูลของคุณและเรียนรู้วิธีสร้างตัวกรอง "ยอดนิยม"</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-drilldown.htm" class="link">ไปที่ขั้นตอน</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-build.htm" class="xref">ขั้นตอนที่ 6: สร้างแดชบอร์ดเพื่อแสดงข้อมูลเชิงลึก</a></h5><div class="mobile-hide">เรียนรู้วิธีสร้างและจัดรูปแบบแดชบอร์ดเพื่อแสดงเป็นภาพที่คุณสร้างขึ้น</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-build.htm" class="link">ไปที่ขั้นตอน</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-story.htm" class="xref">ขั้นตอนที่ 7: สร้างเรื่องราวเพื่อนำเสนอ</a></h5><div class="mobile-hide">เรียนรู้วิธีสร้างและจัดรูปแบบเรื่องราวเพื่อนำเสนอสิ่งที่คุณค้นพบ</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-story.htm" class="link">ไปที่ขั้นตอน</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-share.htm" class="xref">ขั้นตอนที่ 8: แบ่งปันสิ่งที่คุณค้นพบ</a></h5><div class="mobile-hide">แชร์สิ่งที่คุณค้นพบกับองค์กรของคุณบน Tableau Server หรือ Tableau Cloud หรือแชร์กับโลกของ Tableau Public</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-share.htm" class="link">ไปที่ขั้นตอน</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-next.htm" class="xref">ไลบรารีการเรียนรู้</a></h5><div class="mobile-hide">ตอนนี้คุณคือผู้เชี่ยวชาญด้านข้อมูลแล้ว เรียนรู้ต่อไปด้วยแหล่งข้อมูลเพิ่มเติมเหล่านี้</div></td><td class="table-list__link"><p><a href="https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-next.htm" class="link">ไปที่ไลบรารี</a></p></td></tr></tbody></table>