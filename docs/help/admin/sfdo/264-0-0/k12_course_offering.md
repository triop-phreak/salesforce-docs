---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90937caba1e1346ab85645700a0ab09294756c64dd0503ce582d566d06fcdf3c
title: Course Offering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_course_offering.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_course_offering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0db20f48df617f55e59411202bf2d82742c276fc6899942da4861c1d1d992f7
description: Course Offering represents a specific instance of a Course that's offered during a specific Term.
products:
  - Education
release: "264"
---
# Course Offering

Course Offering represents a specific instance of a Course that's offered during a specific Term.

- **[Sample Uses for Course Offering](https://help.salesforce.com/s/articleView?id=sfdo.k12_course_offering.htm&release=264.0.0&type=5)**  
    A Course like _Introduction to Statistics_ is often offered on a recurring basis, such as every fall semester. A Course Offering like _Introduction to Statistics - Fall 2020_ might appear as an entry in the course catalog of courses available in the _Fall 2020_ Term.
- **[Configure Course Offering](https://help.salesforce.com/s/articleView?id=sfdo.k12_course_offering.htm&release=264.0.0&type=5)**  
    Keep the Course Offering object up to date.
- **[Create a Course Offering Record](https://help.salesforce.com/s/articleView?id=sfdo.k12_course_offering.htm&release=264.0.0&type=5)**  
    Before creating Course Offering records, make sure you've created the Course and Term records they're related to.

## Sample Uses for Course Offering

A Course like _Introduction to Statistics_ is often offered on a recurring basis, such as every fall semester. A Course Offering like _Introduction to Statistics - Fall 2020_ might appear as an entry in the course catalog of courses available in the _Fall 2020_ Term.

- Any educational institution—Track each discrete offering of Courses, term by term.

A Course Offering is always related to a Term. Other commonly related records are Course Offering Schedule, Course Connection, and Facility records.

## Configure Course Offering

Keep the Course Offering object up to date.

### Keep Up with Course Offering Updates

If you intend to track the physical locations of Course Offerings by relating them to Facility records, add the Facility field to your Course Offering page layout. The Facility field is not included by default.

## Create a Course Offering Record

Before creating Course Offering records, make sure you've created the Course and Term records they're related to.

1. From the Course record, click **New** in the Course Offerings related list.
2. Select a Term or click **\+ New Term** to create a new one.
3. Enter the Course Offering ID, which should match the ID naming format that your institution uses.
4. If you select a faculty member in the Primary Faculty field, we automatically create a Course Connection record for that faculty member. The faculty member is also marked as Primary on the Course Connection.
5. Fill in other details as needed. Only select a Time Block if you aren't going to relate a Course Offering Schedule to this Course Offering. See [Create Time Block Records](https://help.salesforce.com/s/articleView?id=sfdo.k12_time_block.htm&release=264.0.0&type=5 "Create Time Block records for specific blocks of time you want to track at your school. Typically, you create multiple records when you first start implementing Time Block data.") for information about using these settings correctly.
6. Click **Save**.