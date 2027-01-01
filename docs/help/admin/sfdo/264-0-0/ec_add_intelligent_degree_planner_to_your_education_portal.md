---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 244ce4bac6b95ee8805d38e09d3f37571f964613b73bc2d44d592517ca31200c
title: Add Intelligent Degree Planner to Your Education Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_add_intelligent_degree_planner_to_your_education_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_add_intelligent_degree_planner_to_your_education_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27c35ff7dc2144e83b0b37b813fddd613f6a8d8307f32649a8af26cd7b345268
description: Use Experience Builder to add Intelligent Degree Planner to your Experience Cloud site.
products:
  - Education
release: "264"
---
# Add Intelligent Degree Planner to Your Education Portal

Use Experience Builder to add Intelligent Degree Planner to your Experience Cloud site.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To customize Experience Cloud sites: | Education Cloud Full Access |

To implement Intelligent Degree Planner, add the Learner Pathway Builder component to your Education Portal site.

To enable students to submit their degree plans for advisor review, see [Approvals in Intelligent Degree Planning](https://help.salesforce.com/s/articleView?id=sfdo.ec_approvals_in_intelligent_degree_planning.htm&release=264.0.0&type=5 "Use approvals in Intelligent Degree Planning to route learners' degree plans for advisor review. Configure the approval process in Salesforce, then add the Submit for Approval button to the Intelligent Degree Planner. The approval process controls how to submit, evaluate, and route records. The planner-specific configuration exposes the submission action to learners.").

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites** under Digital Experiences.
2. Click **Builder** for the site that you want to modify.
3. Go to the **Learner Pathway Detail** page.
4. In the Components menu, find **Learner Pathway Builder** under Other Components and drag it to the desired location.
5. In Record ID, enter {!recordId}**.**
6. Customize and add features to the page as needed. See [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleview?id=experience.community_designer_overview.htm).