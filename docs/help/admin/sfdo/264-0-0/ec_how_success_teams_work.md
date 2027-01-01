---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 509fce11d3b5318c1088b81a820d84766605af57cc14d2b670151750e6536823
title: How Success Teams Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_how_success_teams_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_how_success_teams_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2991e583a5bd7edd861952d2bffd0b65f0c9794bb8fc5c20450011645f525486
description: Success teams bring advisors and other support staff together around a learner’s needs. Assign staff to advising workspaces, define their roles and access, and create reusable support pools for appointment scheduling.
products:
  - Education
release: "264"
---
# How Success Teams Work

Success teams bring advisors and other support staff together around a learner’s needs. Assign staff to advising workspaces, define their roles and access, and create reusable support pools for appointment scheduling.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Use these Salesforce case objects to model your institution's advising structure.

Case record types

Define the different advising workspaces that your institution supports, such as Academic Advising, Career Advising, or Wellbeing. Each record type represents a distinct support context with its own processes, visibility, and staffing model.

Case team roles

Define the role that each support staff member plays and their level of access to the learner's advising case. Roles control whether a member has read, write, or no access to case data.

Case team members

Represent the individual staff assigned directly to a learner's advising workspace and customize support to each learner's unique needs.

Predefined case teams

Group staff members and their roles into reusable teams. Assign these teams directly to a learner's advising workspace or use them as support pools to provide flexible access to unassigned advisors. When personnel changes, update the predefined case team once; your changes apply everywhere you use that team.

## Success Team Records

In an educational institution, a success team is a full network of support staff involved in the learner’s educational journey. At the same time, Success Team is an object in Education Cloud. After you define your advising workspaces and support structures, create success team records to configure how to deliver learner support.

A success team record serves two purposes:

- A success team record identifies a case record type as an advising workspace, enabling it for learner support.
- A success team record can optionally associate a predefined case team as a support pool, making unassigned advisors available for appointment scheduling.

Institutions have flexibility in how they structure support. Some advising workspaces use only assigned members and teams, requiring a success team record solely to activate the workspace. Others can also connect one or more support pools to provide broader access to unassigned advisors.

Use multiple success team records when a single advising workspace needs multiple support pools.

See Also:

- [Success Teams for Learners](https://help.salesforce.com/s/articleView?id=sfdo.ec_success_teams_for_learners.htm&release=264.0.0&type=5 "Success teams connect learners with the advisors and support staff who help them throughout their entire educational journey. A learner's success team represents the full network of support staff involved in their journey. A team can include academic advisors, financial aid counselors, career coaches, wellbeing specialists, and other campus staff.")
- [Support Pool Appointment Scheduling](https://help.salesforce.com/s/articleView?id=sfdo.ec_success_teams_and_scheduling.htm&release=264.0.0&type=5 "Success team records connect advising workspaces to support pools, making eligible advisors available in Appointment Scheduler. Turn on Allow Self-Scheduling for learners to book appointments through the self-service portal. Otherwise, staff can schedule for students.")
- [Set Up Success Teams](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_success_teams.htm&release=264.0.0&type=5 "Configure case team objects, create success team records, and assign support staff to learner advising cases.")