---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a250cab283d2a01da4d97ade089a27d062a13d8c7ddf2bb6ea82a6c9c2373ca7
title: Term
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_term.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_term.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cc67d1fde27c18cf0e0d920cc9c5547a24b8b4bca73ac40b60f6a14a587bebe
description: Term represents an academic period when your institution is in session.
products:
  - Education
release: "264"
---
# Term

Term represents an academic period when your institution is in session.

- **[Sample Uses for Term](https://help.salesforce.com/s/articleView?id=sfdo.k12_term.htm&release=264.0.0&type=5)**  
    The Term object defines not only the dates when a Course is offered, but also the Term Type, Grading Period Sequence, Instructional Days, and a Parent Term (if it's part of a period defined by a larger Term).
- **[Create Term Records](https://help.salesforce.com/s/articleView?id=sfdo.k12_term.htm&release=264.0.0&type=5)**  
    Create Term records for specific periods of time you want to track at your school. Typically, you create multiple records when you first start implementing Term data.

## Sample Uses for Term

The Term object defines not only the dates when a Course is offered, but also the Term Type, Grading Period Sequence, Instructional Days, and a Parent Term (if it's part of a period defined by a larger Term).

- University—Set up one set of Terms for the Business School and a different set for the Law School.
- Any educational institution—Specify a hierarchy of Terms, such as a 2018-2019 School Year parent Term with nested child Terms, 2018-2019 School Year Fall Semester and 2018-2019 School Year Spring Semester.

## Create Term Records

Create Term records for specific periods of time you want to track at your school. Typically, you create multiple records when you first start implementing Term data.

Before you create a Term, you must have an Account set up to relate to it (for example, an Account that represents the entire school, or a school within a school).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/images/icon_tip.png)

Tip When creating Term records, consider:

- Specifying "Part of Term" for the Type option if you offer six-week mini-terms or you segment your summer session into periods A through D.
- Providing details about a Term’s relationship to other Terms. For example, enter the Parent Term that a Term is nested under, or enter a Grading Period Sequence that this Term represents ("1" for the first quarter, “2” for the second quarter, and so on).
    
    With Terms, you can define as many levels of detail as needed for your institution’s model. For example, some schools define an Academic Year with a Summer Term that then has Summer 1 (8 weeks) and Summer 2 (8 weeks) nested under it.

1. From an Account record, like a Department, click **New** in the Terms related list.
2. Enter start and end dates for the Term. Don’t change the Account name.
3. Fill in optional fields as needed. Click **Save & New**, and continue creating additional Term records as needed.