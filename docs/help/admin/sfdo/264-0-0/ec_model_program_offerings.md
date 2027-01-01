---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8a94be382bb7dd2f57776d97b867aecb33ec6a5eeef2efb96ed2b67845dd50d
title: Model Learning Program Offerings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_model_program_offerings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_model_program_offerings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c57244a8b0a953b70c2fd5cefb2333c95c782e85f381621af03639201c20fc8a
description: Use Education Cloud objects to model your institution's learning offerings. Learning objects track the structure, administration, and enrollment and completion requirements for your offerings.
products:
  - Education
release: "264"
---
# Model Learning Program Offerings

Use Education Cloud objects to model your institution's learning offerings. Learning objects track the structure, administration, and enrollment and completion requirements for your offerings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To model learning offerings: | Education Cloud Full Access |

![Education Cloud objects used in modeling program offerings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_AcademicOperations_DataModel.png)

Learning programs can be degree or credential programs, academic support programs, recreational programs, continuing education, and so on. We use the same architectural building blocks to model each of them in Education Cloud.

Learning

Information that defines the curriculum that can be made available as a course, program, or on-site experience for a contact.

Learning Achievement

The outcome of a learning activity.

Learning Course

Detailed information about a specific course within a larger learning framework.

Learning Foundation Item

A prerequisite, co-requisite, or the recommended learning that's required for a learning outcome.

Learning Outcome Item

The mapping between a learning and its related outcome.

Learning Pathway Template

A template that a learner can apply to create a planned learning path.

Learning Pathway Template Item

A requirement with completion details in the learning pathway template.

Learning Pathway Template Program Plan

A junction between a specific learning program plan to a learning pathway template, showing how the program fits into the template.

Learning Program

Information about the curricula in a program that's required for a learner to obtain a credential.

Learning Program Plan

Details of a plan that's created to run a learning program.

Learning Program Plan Requirement

Information about the requirements of a learning outcome that's included in the learning program plan.

Learner Pathway

The learner's planned path to the completion of their enrolled learning programs.

Learner Pathway Item

A specific requirement within a learner's pathway, including completion details and status.

Learner Program Requirement

The requirement that a learner must complete in their assigned learning program plan.

Learner Program Requirement Progress

Information about the progress of a requirement that a learner must complete as a part of the assigned program plan.

## A Sample Degree Program Offering

See an example of how Education Cloud objects represent a program offering.

The Biological Sciences Department at Astro University offers an undergraduate Biology degree. This degree program is represented with these objects.

- At Astro University, Biology is an example of learning.
- The B.S. Biology degree is a learning program at Astro University.
- Biology Catalog Year 2023–2024 is the learning program plan for B.S. Biology.
- The learning program plan includes all of the learning program plan requirements, including biology, math, and general elective courses.

![Diagram showing a sample degree program offering](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/sample_degree_program_offering.png)

To earn the B.S. Biology degree, students complete a sequence of study defined in the university's course catalog. These high-level requirements for the degree are organized using the learning program plan object. For the student cohort enrolling in the 2023–2024 academic year, a learning program plan record named Biology Catalog Year 2023–2024 represents the set of requirements in effect at that time. When Astro University finalizes its catalog for the next academic year, requirements likely changed slightly and are captured in another Program Plan record named Biology Catalog Year 2024–2025.

![Diagram showing two different learning program plans](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/sample_learning_program_plan.png)

The learning program plan object represents a general set of requirements. The learning program plan requirement object represents the specific requirements, such as required courses, thesis work, or an internship.

To help organize your programs, we recommend that you create accounts for each department or college in your institution. Then, when you create records, assign them to the appropriate account.

Manage your program offerings with the Academic Operations app.

SEE ALSO:

- [Academic Operations](https://help.salesforce.com/s/articleView?id=sfdo.ec_manage_academic_operations_2.htm&release=264.0.0&type=5 "Use the Academic Operations in Education Cloud to create courses and programs, define learning outcomes, build program plans, and manage academic schedules.")
- [Create a Learning Program](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_learning_program.htm&release=264.0.0&type=5 "Use the Learning Wizard in the Education Cloud Academic Operations app to create a learning program.")
- [Create a Learning Program Plan](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_learning_program_plan.htm&release=264.0.0&type=5 "Use Program Plan Builder to view, edit, save, cancel, and publish all your program plans. You can also organize the program's specific elements, such as required and elective courses, and add active versions of learning courses to each element.")