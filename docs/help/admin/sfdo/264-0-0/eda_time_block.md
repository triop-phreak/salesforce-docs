---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 509290fb77f78b583027462f976fbe42048e39a49c09d27513c6e1381d1bea6a
title: Time Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_time_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_time_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8f642e08fbc13fd768b02f55a2c5efa21e91a8a881f83dd62aaed9a7345a43b
description: Time Block represents a specific period of time, often as it relates to Course Offerings.
products:
  - Education
release: "264"
---
# Time Block

Time Block represents a specific period of time, often as it relates to Course Offerings.

- **[Sample Uses for Time Block](https://help.salesforce.com/s/articleView?id=sfdo.eda_time_block.htm&release=264.0.0&type=5)**  
    Let's look at some possible uses for the Time Block object.
- **[Prerequisites for Time Block](https://help.salesforce.com/s/articleView?id=sfdo.eda_time_block.htm&release=264.0.0&type=5)**  
    Before you create a Time Block, it's a good idea to have an Account set up to relate it to (for example, an Account that represents the entire school, or a school within a school).
- **[Configure Time Block](https://help.salesforce.com/s/articleView?id=sfdo.eda_time_block.htm&release=264.0.0&type=5)**  
    Consider these updates, depending on which version of Education Data Architecture you originally installed.
- **[Create Time Block Records](https://help.salesforce.com/s/articleView?id=sfdo.eda_time_block.htm&release=264.0.0&type=5)**  
    Create Time Block records for specific blocks of time you want to track at your school. Typically, you create multiple records when you first start implementing Time Block data.

## Sample Uses for Time Block

Let's look at some possible uses for the Time Block object.

- University—Define the hours when specific courses are offered.
- K-12—Define the hours when class periods are held.
- Any educational institution—Specify hours when certain facilities are available for use.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)

Note When deciding how to use Time Block, it's important to consider its relationship with Course Offering and Course Offering Schedule. See [Create Time Block Records](https://help.salesforce.com/s/articleView?id=sfdo.eda_time_block.htm&release=264.0.0&type=5 "Create Time Block records for specific blocks of time you want to track at your school. Typically, you create multiple records when you first start implementing Time Block data.") for more information.

## Prerequisites for Time Block

Before you create a Time Block, it's a good idea to have an Account set up to relate it to (for example, an Account that represents the entire school, or a school within a school).

## Configure Time Block

Consider these updates, depending on which version of Education Data Architecture you originally installed.

### Keep Up with Time Block Updates

 
| If Installed Before Version | Configuration Task |
| --- | --- |
| 1.74 | Add the Time Blocks related list to the appropriate Account page layouts. Learn about updating page layouts in [Display a New Custom Object After a Product Release](https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm). |

## Create Time Block Records

Create Time Block records for specific blocks of time you want to track at your school. Typically, you create multiple records when you first start implementing Time Block data.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png)

Tip When creating Time Block records:

- Use Time Block on a Course Offering only if you don’t expect to use the Course Offering Schedule object, which tracks the same kind of data.
- If you do use Time Block on a Course Offering and you create a Course Offering Schedule, the Time Block's Start Time and End Time on the Course Offering is _not_ copied to the Start Time and End Time on the Course Offering Schedule records.
- If you choose to use the Time Block on the Course Offering Schedule, the Start Time and End Time on the Course Offering Schedule automatically populates from the Time Block record. We recommend that you not manually update Course Offering Schedule values if you are using Time Blocks. Manual updates prompt an error asking you to adjust the start and end times to match the Time Block upon saving.

1. From an Account record, like an Educational Institution, click **New** in the Time Blocks related list.
2. Enter a name for the Time Block and start and end times. Don’t change the Account name.
3. Fill in optional fields as needed. Click **Save & New**, and continue creating additional Time Block records as needed.