---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a37f855ca0f0ec66b09b50abaaa42083028c180158c766b2b31c3752c344791
title: Model Courses and Curricula
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_model_courses_and_curricula.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_model_courses_and_curricula.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6a7c2230207e274ccc93edd251b53fd2b765a87624e13387eeb6c67ebdfa0ef
description: Use Education Cloud objects to model your institution's learnings, courses, course offerings, and schedules.
products:
  - Education
release: "264"
---
# Model Courses and Curricula

Use Education Cloud objects to model your institution's learnings, courses, course offerings, and schedules.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To model courses and curricula: | Education Cloud Full Access |

Modeling courses and curricula in Education Cloud relies on these objects:

 
| Object | What the Object Represents |
| --- | --- |
| Learning | Information that defines a curriculum that can be made available as a course, program, or on-site experience for a contact. |
| Learning Course | Information about a course that's required in a learning framework. |
| Learning Program | Information about curricula in a program that's required to obtain a credential. |
| Course Offering | An instance of a training course with location and date details of the training course. |
| Course Offering Schedule | Information about the schedule defined for a course offering. |

This diagram shows how these objects relate to one another:

![Diagram showing the relationships between objects related to courses and curricula.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/courses_curricula.png)

## Learnings and Learning Courses

Learning represents information about a curriculum that you can make available to a contact as a course, program, or on-site experience.

When you create a new learning record, designate whether it's represented as a learning program or learning course. For example, Biology 101 could be a learning program, or it could be an individual learning course. Astro University has Biology 101 as part of their curriculum, so they create a learning record for Biology 101. When they create that learning record, they decide that Biology 101 is best represented as a learning course. Next, they create a learning course record for Biology 101, which stores details such as course number, field of study, and course level.

## Course Offerings

A course offering makes a learning course concrete in time and space.

The course offering record provides specific details, including the academic session, faculty, location, start and end dates, and so on. In our example, Astro University creates a course offering record for each instance of Biology 101 that learners can choose.

## Course Offering Schedule

After you create a course offering, it's important that students know when and where to show up for class. A course offering schedule captures these details and schedule variations.

For example, on Mondays, Wednesdays, and Fridays, class meets from 1-2 PM in Dixit Building, Lecture Hall A. On Tuesdays and Thursdays, it meets from 2-3:30 PM in the adjacent Data Lab. Model these day-by-day schedule variations using two course offering schedules. One course offering schedule record (CSH-149723) accounts for the Monday, Wednesday, and Friday occurrences. A second course offering schedule record (CSH-149724) accounts for the Tuesday and Thursday occurrences.

Manage your course offerings in the Academic Operations app.

SEE ALSO:

- [Academic Operations](https://help.salesforce.com/s/articleView?id=sfdo.ec_manage_academic_operations_2.htm&release=264.0.0&type=5 "Use the Academic Operations in Education Cloud to create courses and programs, define learning outcomes, build program plans, and manage academic schedules.")
- [Create a Learning Course](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_learning_course.htm&release=264.0.0&type=5 "Use the Learning Wizard in the Education Cloud Academic Operations app to create a learning course.")