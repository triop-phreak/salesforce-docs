---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b08892e79dce7b51df30f98deaa919d9d61a3aee813bf2109d3df8e5796d1c75
title: "ปรับแต่งเรื่องราวข้อมูลใน Tableau ของคุณ: ฟังก์ชัน"
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/data_stories_customize_functions.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/data_stories_customize_functions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d937cb772b0549d185e2c41bdaff9fce90b5ecff6b78b45353dcd22979085f17
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปรับแต่งเรื่องราวข้อมูลใน Tableau ของคุณ: ฟังก์ชัน

**การเปลี่ยนแปลงที่สำคัญสำหรับเรื่องราวของข้อมูล Tableau**

เรื่องราวของข้อมูล Tableau ถูกเลิกใช้ใน Tableau Desktop, Tableau Cloud, และ Tableau Server ภายในเดือนมกราคม 2025 (2025.1) ด้วยความก้าวหน้าของเทคโนโลยีภาษาธรรมชาติ เรากำลังพัฒนาอินเทอร์เฟซที่ได้รับการปรับปรุง ซึ่งจะช่วยให้ถามคำถามเกี่ยวกับข้อมูลของคุณได้ง่ายขึ้น และติดตามการเปลี่ยนแปลงอยู่เสมอ หากต้องการข้อมูลเพิ่มเติม โปรดดู [Tableau Pulse ซึ่งขับเคลื่อนโดย Tableau AI จะพลิกโฉมประสบการณ์ด้านข้อมูลอย่างไร](https://www.tableau.com/th-th/blog/tableau-pulse-and-tableau-ai)

หากคุณต้องการปรับแต่งเรื่องราวข้อมูลใน Tableau ของคุณด้วยฟังก์ชัน การรู้สิ่งต่อไปนี้จะมีประโยชน์มาก เช่น คุณสามารถใช้ฟังก์ชันใดบ้าง แต่ละฟังก์ชันทำงานอย่างไร และมิติและการวัดใดที่คุณต้องใช้สำหรับแต่ละฟังก์ชัน

เรียนรู้วิธี[เพิ่มฟังก์ชัน](https://help.tableau.com/current/public/desktop/th-th/data_stories_customize.htm#Add)ลงในเรื่องราวข้อมูลของคุณ  
  

คลิกที่ตัวอักษรเพื่อดูฟังก์ชันที่เริ่มต้นด้วยตัวอักษรนั้น หากไม่มีฟังก์ชันขึ้นต้นด้วยตัวอักษรนั้น ฟังก์ชันที่ขึ้นต้นด้วยตัวอักษรถัดไปในลำดับตัวอักษรจะแสดงขึ้น คุณยังสามารถกด Ctrl+F (Command-F บน Mac) เพื่อเปิดกล่องค้นหา ซึ่งคุณจะใช้ค้นหาฟังก์ชันที่เจาะจงภายในหน้าได้

[A](#A) [B](#C) [C](#C) [D](#D) [E](#E) [F](#F) [G](#G) [H](#H) [I](#I) [J](#L) [K](#L) [L](#L) [M](#M) [N](#N) [O](#P) [P](#P) [Q](#R) [R](#R) [S](#S) [T](#T) [U](#U) [V](#V) [W](#W) [X](#X) [Y](#Y) [Z](#Z)

  

#### Average

คำอธิบาย: ค่าเฉลี่ยของการวัดผลที่กำหนด

ไวยากรณ์: Average(dimension, measure, filterDimensionValue)  
  

#### Count

คำอธิบาย: จำนวนค่ามิติภายในมิติที่กำหนด

ไวยากรณ์: Count(dimension)  
  

#### Difference

คำอธิบาย: ความแตกต่างของค่าที่วัดได้ระหว่างค่ามิติที่ให้สองค่า

ไวยากรณ์: Difference(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### DifferenceFromMean

คำอธิบาย: ความต่างระหว่างค่ากลางและค่าที่วัดได้จากค่ามิติที่กำหนด

ไวยากรณ์: DifferenceFromMean(dimension, measure, firstDimensionValue, filterDimensionValue)  
  

#### Direction

คำอธิบาย: ภาษาที่ใช้เพื่ออธิบายทิศทาง (เช่น เพิ่มขึ้น หรือ ลดลง) ระหว่างค่าที่วัดได้จากค่ามิติสองค่าที่ให้

ไวยากรณ์: Direction(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue, phrase)  
  

#### Ending Label

คำอธิบาย: ชื่อของช่วงสุดท้ายในซีรีส์

ไวยากรณ์: Label(measure)  
  

#### EndingValue

คำอธิบาย: ค่าที่ช่วงสุดท้ายของซีรีส์จากการวัดผลที่กำหนด

ไวยากรณ์: EndingValue(measure, filterDimensionValue)  
  

#### Label

คำอธิบาย: ป้ายกำกับสำหรับการวัดผลที่กำหนด

ไวยากรณ์: Label(measure)  
  

#### LargestNegativeChangeDifference

คำอธิบาย: ค่าของช่วงที่ติดลบมากที่สุดในช่วงของผลต่าง บนพื้นฐานความสัมบูรณ์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestNegativeChangeDifference(measure, filterDimensionValue)  
  

#### LargestNegativeChangeEndingLabel

คำอธิบาย: ชื่อของช่วงสิ้นสุดสำหรับช่วงที่ติดลบมากที่สุดในช่วงผลต่าง บนพื้นฐานความสัมบูรณ์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestNegativeChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestNegativeChangeEndingValue

คำอธิบาย: ค่าสิ้นสุดของช่วงที่ติดลบมากที่สุดในช่วงของผลต่าง บนพื้นฐานความสัมบูรณ์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestNegativeChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestNegativeChangePercentDifference

คำอธิบาย: ความเปลี่ยนแปลงเป็นเปอร์เซ็นต์ของช่วงที่ติดลบมากที่สุดในช่วงของผลต่าง บนพื้นฐานความสัมบูรณ์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestNegativeChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestNegativeChangeStartingLabel

คำอธิบาย: ชื่อของช่วงเริ่มต้นสำหรับช่วงที่ติดลบมากที่สุดในช่วงผลต่าง บนพื้นฐานความสัมบูรณ์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestNegativeChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestNegativeChangeStartingValue

คำอธิบาย: ค่าเริ่มต้นของช่วงที่ติดลบมากที่สุดในช่วงของผลต่าง บนพื้นฐานความสัมบูรณ์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestNegativeChangeStartingValue(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeDifference

คำอธิบาย: ค่าของช่วงที่ติดลบมากที่สุดในช่วงของผลต่าง บนพื้นฐานเปอร์เซ็นต์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestNegativePercentChangeDifference(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingLabel

คำอธิบาย: ชื่อของช่วงสิ้นสุดสำหรับช่วงที่ติดลบมากที่สุดในช่วงผลต่าง บนพื้นฐานเปอร์เซ็นต์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestNegativePercentChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingValue

คำอธิบาย: ค่าสิ้นสุดของช่วงที่ติดลบมากที่สุดในช่วงของผลต่าง บนพื้นฐานเปอร์เซ็นต์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestNegativePercentChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangePercentDifference

คำอธิบาย: ความเปลี่ยนแปลงเป็นเปอร์เซ็นต์ของช่วงที่ติดลบมากที่สุดในช่วงของผลต่าง บนพื้นฐานเปอร์เซ็นต์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestNegativePercentChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingLabel

คำอธิบาย: ชื่อของช่วงเริ่มต้นสำหรับช่วงที่ติดลบมากที่สุดในช่วงผลต่าง บนพื้นฐานเปอร์เซ็นต์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestNegativePercentChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingValue

คำอธิบาย: ค่าเริ่มต้นของช่วงที่ติดลบมากที่สุดในช่วงของผลต่าง บนพื้นฐานเปอร์เซ็นต์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestNegativePercentChangeStartingValue(measure, filterDimensionValue)  
  

#### LargestPositiveChangeDifference

คำอธิบาย: ค่าของช่วงที่เป็นบวกมากที่สุดในช่วงของผลต่าง บนพื้นฐานความสัมบูรณ์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestPositiveChangeDifference(measure, filterDimensionValue)  
  

#### LargestPositiveChangeEndingLabel

คำอธิบาย: ชื่อของช่วงสิ้นสุดสำหรับช่วงที่เป็นบวกมากที่สุดในช่วงผลต่าง บนพื้นฐานความสัมบูรณ์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestPositiveChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestPositiveChangeEndingValue

คำอธิบาย: ค่าสิ้นสุดของช่วงที่เป็นบวกมากที่สุดในช่วงของผลต่าง บนพื้นฐานความสัมบูรณ์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestPositiveChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestPositiveChangePercentDifference

คำอธิบาย: ความเปลี่ยนแปลงเป็นเปอร์เซ็นต์ของช่วงที่เป็นบวกมากที่สุดในช่วงของผลต่าง บนพื้นฐานความสัมบูรณ์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestPositiveChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestPositiveChangeStartingLabel

คำอธิบาย: ชื่อของช่วงเริ่มต้นสำหรับช่วงที่เป็นบวกมากที่สุดในช่วงผลต่าง บนพื้นฐานความสัมบูรณ์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestPositiveChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestPositiveChangeStartingValue

คำอธิบาย: ค่าเริ่มต้นของช่วงที่เป็นบวกมากที่สุดในช่วงของผลต่าง บนพื้นฐานความสัมบูรณ์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestPositiveChangeStartingValue(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeDifference

คำอธิบาย: ค่าของช่วงที่เป็นบวกมากที่สุดในช่วงของผลต่าง บนพื้นฐานเปอร์เซ็นต์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestPositivePercentChangeDifference(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingLabel

คำอธิบาย: ชื่อของช่วงสิ้นสุดสำหรับช่วงที่เป็นบวกมากที่สุดในช่วงผลต่าง บนพื้นฐานเปอร์เซ็นต์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestPositivePercentChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingValue

คำอธิบาย: ค่าสิ้นสุดของช่วงที่เป็นบวกมากที่สุดในช่วงของผลต่าง บนพื้นฐานเปอร์เซ็นต์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestPositivePercentChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangePercentDifference

คำอธิบาย: ความเปลี่ยนแปลงเป็นเปอร์เซ็นต์ของช่วงที่เป็นบวกมากที่สุดในช่วงของผลต่าง บนพื้นฐานเปอร์เซ็นต์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestPositivePercentChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingLabel

คำอธิบาย: ชื่อของช่วงเริ่มต้นสำหรับช่วงที่เป็นบวกมากที่สุดในช่วงผลต่าง บนพื้นฐานเปอร์เซ็นต์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestPositivePercentChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingValue

คำอธิบาย: ค่าเริ่มต้นของช่วงที่เป็นบวกมากที่สุดในช่วงของผลต่าง บนพื้นฐานเปอร์เซ็นต์ ในซีรีส์ที่กำหนด

ไวยากรณ์: LargestPositivePercentChangeStartingValue(measure, filterDimensionValue)  
  

#### LongestStreakDifference

คำอธิบาย: ความแตกต่างระหว่างช่วงที่ยาวนานที่สุดของการเพิ่มหรือการลดอย่างต่อเนื่องสำหรับซีรีส์ที่กำหนด

ไวยากรณ์: LongestStreakDifference(measure, filterDimensionValue)  
  

#### LongestStreakDirection

คำอธิบาย: ทิศทาง (บวกหรือลบ) ของช่วงที่ยาวนานที่สุดของการเพิ่มหรือการลดอย่างต่อเนื่องสำหรับซีรีส์ที่กำหนด

ไวยากรณ์: LongestStreakDirection(measure, filterDimensionValue)  
  

#### LongestStreakEndingLabel

คำอธิบาย: ชื่อของของช่วงสิ้นสุดของช่วงที่ยาวนานที่สุดของการเพิ่มหรือการลดอย่างต่อเนื่องสำหรับซีรีส์ที่กำหนด

ไวยากรณ์: LongestStreakEndingLabel(measure, filterDimensionValue)  
  

#### LongestStreakEndingValue

คำอธิบาย: ค่าสิ้นสุดของช่วงที่ยาวนานที่สุดของการเพิ่มหรือการลดอย่างต่อเนื่องสำหรับซีรีส์ที่กำหนด

ไวยากรณ์: LongestStreakEndingValue(measure, filterDimensionValue)  
  

#### LongestStreakLength

คำอธิบาย: จำนวนที่มากที่สุดของช่วงการเพิ่มหรือการลดอย่างต่อเนื่องสำหรับซีรีส์ที่กำหนด

ไวยากรณ์: LongestStreakLength(measure, filterDimensionValue)  
  

#### LongestStreakPercentDifference

คำอธิบาย: ความแตกต่างเป็นเปอร์เซ็นต์ระหว่างช่วงที่ยาวนานที่สุดของการเพิ่มหรือการลดอย่างต่อเนื่องสำหรับซีรีส์ที่กำหนด

ไวยากรณ์: LongestStreakPercentDifference(measure, filterDimensionValue)  
  

#### LongestStreakStartingLabel

คำอธิบาย: ชื่อของของช่วงเริ่มต้นของช่วงที่ยาวนานที่สุดของการเพิ่มหรือการลดอย่างต่อเนื่องสำหรับซีรีส์ที่กำหนด

ไวยากรณ์: LongestStreakStartingLabel(measure, filterDimensionValue)  
  

#### LongestStreakStartingValue

คำอธิบาย: ค่าเริ่มต้นของช่วงที่ยาวนานที่สุดของการเพิ่มหรือการลดอย่างต่อเนื่องสำหรับซีรีส์ที่กำหนด

ไวยากรณ์: LongestStreakStartingValue(measure, filterDimensionValue)  
  

#### MaxLabel

คำอธิบาย: ชื่อของเอนทิตีที่มีค่าสูงสุดสำหรับการวัดผลที่กำหนด

ไวยากรณ์: MaxLabel(dimension, measure, filterDimensionValue)  
  

#### MaxValue

คำอธิบาย: ค่าสูงสุดของการวัดผลที่กำหนด

ไวยากรณ์: MaxValue(measure)  
  

#### Median

คำอธิบาย: ค่ากลางของการวัดผลที่กำหนด

ไวยากรณ์: Median(dimension, measure, filterDimensionValue)  
  

#### MinLabel

คำอธิบาย: ชื่อของเอนทิตีที่มีค่าต่ำสุดสำหรับการวัดผลที่กำหนด ไวยากรณ์: MinLabel(dimension, measure, filterDimensionValue)  
  

#### MinValue

คำอธิบาย: ค่าต่ำสุดของการวัดผลที่กำหนด

ไวยากรณ์: MinValue(dimension, measure, filterDimensionValue)  
  

#### PercentDifference

คำอธิบาย: ความแตกต่างเป็นเปอร์เซ็นต์ของค่าที่วัดได้ระหว่างค่ามิติที่ให้สองค่า

ไวยากรณ์: PercentDifference(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### PercentOfWhole

คำอธิบาย: เปอร์เซ็นต์ในค่าที่วัดผลสำหรับค่ามิติที่กำหนดของค่าที่วัดผลทั้งหมดสำหรับมิตินั้น

ไวยากรณ์: PercentOfWhole(dimension, measure, dimensionvalue, filterDimensionValue)  
  

#### PeriodLabel

คำอธิบาย: ชื่อของช่วงที่ n ในซีรีส์ เริ่มต้นที่ 1

ไวยากรณ์: PeriodLabel(index)  
  

#### PeriodLabelNewest

คำอธิบาย: ชื่อของช่วงที่ n ในซีรีส์ เริ่มต้นที่ใหม่สุดแล้วนับถอยหลัง

ไวยากรณ์: PeriodLabelNewest(index)  
  

#### PeriodValue

คำอธิบาย: ค่าของการวัดผลที่กำหนดที่ช่วง n ในซีรีส์ เริ่มต้นที่ 1

ไวยากรณ์: PeriodValue(measure, index, filterDimensionValue)  
  

#### PeriodValueNewest

คำอธิบาย: ค่าของการวัดผลที่กำหนดที่ช่วง n ในซีรีส์ เริ่มต้นที่ใหม่สุดแล้วนับถอยหลัง

ไวยากรณ์: PeriodValueNewest(measure, index)  
  

#### Range

คำอธิบาย: ความแตกต่างระหว่างค่าสูงสุดและต่ำสุดสำหรับการวัดผลที่กำหนด

ไวยากรณ์: Range(dimension, measure, filterDimensionValue)  
  

#### SortAscendingLabel

คำอธิบาย: ชื่อเอนทิตีของการวัดที่กำหนด ซึ่งเรียงลำดับจากมากไปหาน้อย ณ อันดับที่กำหนด (เริ่มต้นที่ 1)

ไวยากรณ์: SortAscendingLabel(measure, rank, dimension, filterDimensionValue)  
  

#### SortAscendingValue

คำอธิบาย: ค่าของการวัดที่กำหนด ซึ่งเรียงลำดับจากน้อยไปหามาก ณ อันดับที่กำหนด (เริ่มต้นที่ 1)

ไวยากรณ์: SortAscendingValue(measure, rank, dimension, filterDimensionValue)  
  

#### SortDescendingLabel

คำอธิบาย: ชื่อเอนทิตีของการวัดที่กำหนด ซึ่งเรียงลำดับจากมากไปหาน้อย ณ อันดับที่กำหนด (เริ่มต้นที่ 1)

ไวยากรณ์: SortDescendingLabel(measure, rank, dimension, filterDimensionValue)  
  

#### SortDescendingValue

คำอธิบาย: ค่าของการวัดที่กำหนด ซึ่งเรียงลำดับจากมากไปหาน้อย ณ อันดับที่กำหนด (เริ่มต้นที่ 1)

ไวยากรณ์: SortDescendingValue(measure, rank, dimension, filterDimensionValue)  
  

#### StartingLabel

คำอธิบาย: ชื่อของช่วงแรกในซีรีส์

ไวยากรณ์: StartingLabel()  
  

#### StartingValue

คำอธิบาย: ค่าที่ช่วงแรกของซีรีส์จากการวัดผลที่กำหนด

ไวยากรณ์: StartingValue(measure, filterDimensionValue)  
  

#### StartToFinishDifference

คำอธิบาย: ความแตกต่างระหว่างค่าของช่วงเริ่มต้นและช่วงสิ้นสุดในซีรีส์ที่กำหนด

ไวยากรณ์: StartToFinishDifference(measure, filterDimensionValue)  
  

#### StartToFinishPercentDifference

คำอธิบาย: ความแตกต่างเป็นเปอร์เซ็นต์ระหว่างค่าของช่วงเริ่มต้นและช่วงสิ้นสุดในซีรีส์ที่กำหนด

ไวยากรณ์: StartToFinishPercentDifference(measure, filterDimensionValue)  
  

#### StdDev

คำอธิบาย: ค่าเบี่ยงเบนมาตรฐานของการวัดผลที่กำหนด

ไวยากรณ์: StdDev(dimension, measure, filterDimensionValue)  
  

#### Sum

คำอธิบาย: ผลรวมของค่าที่วัดได้จากค่ามิติที่ให้สองค่า

ไวยากรณ์: Sum(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### รวม

คำอธิบาย: ค่ารวมทั้งหมดของการวัดผลที่กำหนด

ไวยากรณ์: Total(dimension, measure, filterDimensionValue)  
  

#### Value

คำอธิบาย: ค่าเมตริกสำหรับมิติ การวัดผล และค่ามิติที่กำหนด

ไวยากรณ์: Value(dimension, measure, dimension value, filterDimensionValue)  
  

#### Z-Score

คำอธิบาย: Z-Score ของการวัดผลที่กำหนด

ไวยากรณ์: Z-Score(dimension, measure, firstDimensionValue, filterDimensionValue)