---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cf9030d25b7e0b16d3201734cf254ac415f4b83606f89162f67fb9120bcc531
title: Plan Degree Pathways with Intelligent Degree Planner
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_intelligent_degree_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_intelligent_degree_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9345af277c6fea61bbd4d1afe5308e7d36e5b3a1dfda565f45878996241d2731
description: Intelligent Degree Planner helps learners map courses by year, term, and session, and check planned pathways against program requirements. Advisors can create pathway templates and review learner submissions.
products:
  - Education
release: "264"
---
# Plan Degree Pathways with Intelligent Degree Planner

Intelligent Degree Planner helps learners map courses by year, term, and session, and check planned pathways against program requirements. Advisors can create pathway templates and review learner submissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

The Intelligent Degree Planner enables learners to visualize their possible paths to degree completion. Learner Progress helps them understand what they’ve completed and what remains so they can stay progress toward graduation. Intelligent Degree Planner and Learner Progress work together to help learners plan their time accurately and efficiently.

Advisors access Intelligent Degree Planner in the CRM, and learners access it through Experience Cloud. Both experiences have the same intuitive user interface.

Learners lay out courses on their pathways to graduation by year, term, and session by using an intuitive drag-and-drop canvas. And, if a learner knows that they select from a group of elective courses but don't know which course they want to take, they can add a requirement placeholder and select a course later.

Providing a clear visual cue of whether a plan meets program requirements, the planner calculates and shows the number of planned, unplanned, and required units (as in credits, credit hours, or other learning measurements) in real time. Depending on configuration, learners can submit their completed pathway for approval and see status updates as their advisor reviews it.

To simplify planning for learners, advisors can create learner pathway templates to serve as a starting point. Advisors and students can stay up to date with learners’ progress as they proceed along their pathways with[Learner Progress](https://help.salesforce.com/s/articleView?id=sfdo.ec_learner_progress_for_learners_and_advisors.htm&release=264.0.0&type=5 "Help your learners track their progress toward completing their learning programs with Learner Progress in Education Cloud. To get started, set up access and sharing for the required objects, and then add the Learner Progress component to your learner portal. Your advisors can also review a learner's progress from their case record in Student Success.").

## Verify Program Requirements

The Learner Pathway Builder includes a **Verify Program Requirements** button that checks whether the prerequisites and corequisites in a learner’s pathway are in the proper order to fulfill course requirements. The same validation runs automatically when a learner or advisor clicks **Save** or **Save & Close**.

When validation finds an issue, a warning icon appears on the affected course cards. Click the icon to see a message that explains the specific issue. Validation warnings don’t block the learner or advisor from saving the pathway.

The button appears for all users who can view the Learner Pathway Builder, but only when the **Automatically Validate Pathway Selections** setting is off. When that setting is on, validation runs automatically and the button doesn’t appear.

- **[Org Setup for Intelligent Degree Planner](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_org_for_intelligent_degree_planner.htm&release=264.0.0&type=5)**  
    To give your learners the best intelligent degree planning experience, consider the planner’s behavior when modeling your data, create a learner pathway global action, and configure sharing to suit the planner. You can also create learner pathway templates, or you can let your learners plan their pathways from scratch.
- **[Add Intelligent Degree Planner to Your Education Portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_add_intelligent_degree_planner_to_your_education_portal.htm&release=264.0.0&type=5)**  
    Use Experience Builder to add Intelligent Degree Planner to your Experience Cloud site.
- **[How Learners Experience the Intelligent Degree Planner](https://help.salesforce.com/s/articleView?id=sfdo.ec_understand_how_learners_experience_intelligent_degree_planner.htm&release=264.0.0&type=5)**  
    Learners access the Intelligent Degree Planner through your Education Portal. They can use the drag-and-drop interface to visualize their complete learning journey with your institution.