---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe376bfc7d8da3eff660c6d5f4b55d2c26aa15347c33b419a4a146991c85973a
title: Considerations for Intelligent Degree Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_considerations_for_intelligent_degree_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_considerations_for_intelligent_degree_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab7bd10ba186b4d197e23dd9cfa51b35813e9af5a69a217ed580d6e867957094
description: Understand how Intelligent Degree Planning uses Academic Operations data in learner pathways. Review key factors like term status, naming, requirements, and sharing settings that affect the planner.
products:
  - Education
release: "264"
---
# Considerations for Intelligent Degree Planning

Understand how Intelligent Degree Planning uses Academic Operations data in learner pathways. Review key factors like term status, naming, requirements, and sharing settings that affect the planner.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

As you model your Academic Operations data, consider the implications for Intelligent Degree Planning.

## Active and Inactive Terms and Sessions

After a learner selects a year, the pathway planner offers all terms and sessions that staff shares with the learner and make available for the selected year. The planner includes active and inactive terms and sessions so that you can deactivate terms and sessions without affecting degree planning. To offer only active terms and sessions, use sharing rules.

## Term and Session Naming

After a learner selects a year, term, and session, the degree planner combines the term and session names into the format AcademicTerm.Name + AcademicSession.Name. For example, a term named “2024 Fall” and a session named “Session 1” appear as “2024 Fall Session 1.” To avoid repetitive or confusing titles in the degree planner, don’t include year or term names in session names.

## Picklist Values for Participation Status

Review the picklist values for the Participation Status field on the Course Offering Participant object. The Participation Status field is a dynamic picklist, which means that you create the values. See [Review Picklist Values for Education Cloud Fields](https://help.salesforce.com/s/articleView?id=sfdo.ec_review_picklist_values.htm&release=264.0.0&type=5 "To function properly and give your users a consistent experience, Education Cloud requires picklist values on certain fields.").

## Requirements Panel

The requirements panel shows requirements when the learner is associated with a learner program that includes learner program requirements.

## Requirement Placeholders

The Elective Courses node in the learning program plan determines which requirement placeholders are available.

## Sharing Rights

Sharing rights for staff and learners affect these pathway objects.

- Learner Pathway
- Academic Year
- Academic Term
- Academic Session
- Course Offering
- Course Offering Participant
- Course Offering Participant Result
- Learning Pathway Template
- Learning
- Learner Program

## Data Required

Intelligent Degree Planning requires this data.

- Learning, Learning Program, and Learning Course
- Learning Outcome, Learning Outcome Item, and Learning Achievement
- Learning Foundation Item (represents prerequisites and corequisites)
- Learning Program Plan and Learning Program Plan Requirement
- Learner Program and Learner Program Plan Requirement
- Academic Year, Term, and Session
- Products

All data saves in a learner pathway, and the courses within the pathway saves as learner pathway items. Use the Learning Wizard to create courses and programs, and the Program Plan Builder to create program plans. Both are available in the Academic Operations app and create year or term data for you. Records that you configured in setup, such as achievements, outcome items, and foundations, are created automatically.