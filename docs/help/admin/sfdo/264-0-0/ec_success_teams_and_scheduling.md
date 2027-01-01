---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fa2d3c53490bae11dbf9bec55be50079880edb9ca7eaa49e6dc8c747ce41b1e
title: How Success Teams Connect Support Pools to Appointment Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_success_teams_and_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_success_teams_and_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 180b3403c27c7cddfc47a2703656750de7162002877722aad422081054a38467
description: Success team records connect advising workspaces to support pools, making eligible advisors available in Appointment Scheduler. Turn on Allow Self-Scheduling for learners to book appointments through the self-service portal. Otherwise, staff can schedule for students.
products:
  - Education
release: "264"
---
# How Success Teams Connect Support Pools to Appointment Scheduling

Success team records connect advising workspaces to support pools, making eligible advisors available in Appointment Scheduler. Turn on Allow Self-Scheduling for learners to book appointments through the self-service portal. Otherwise, staff can schedule for students.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Success teams and Appointment Scheduler work together to connect learners with the right advisors. Success team records bridge your support pools (unassigned predefined case teams) to appointment availability by linking each team to a case record type.

An advisor must meet these requirements to be available for scheduling:

- Be a member of the associated predefined case team.
- Be configured as a service resource.
- Have a success team record that links a predefined case team to an advising case record type.

## Schedule Appointments on Self-Service Portal

Set up success teams to determine which case teams are available for appointments. For learners to schedule appointments with a support pool through the self-service portal, turn on Allow Self-Scheduling on the success team record. When self-scheduling is turned off, staff can still schedule appointments with that support pool on the learner's behalf.

This setup makes sure that appointment availability aligns with each institution's advising model while preserving flexibility across support teams.

See Also:

- [Success Teams for Learners](https://help.salesforce.com/s/articleView?id=sfdo.ec_success_teams_for_learners.htm&release=264.0.0&type=5 "Success teams connect learners with the advisors and support staff who help them throughout their entire educational journey. A learner's success team represents the full network of support staff involved in their journey. A team can include academic advisors, financial aid counselors, career coaches, wellbeing specialists, and other campus staff.")
- [How Success Teams Work](https://help.salesforce.com/s/articleView?id=sfdo.ec_how_success_teams_work.htm&release=264.0.0&type=5 "Success teams bring advisors and other support staff together around a learner’s needs. Assign staff to advising workspaces, define their roles and access, and create reusable support pools for appointment scheduling.")
- [Set Up Success Teams](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_success_teams.htm&release=264.0.0&type=5 "Configure case team objects, create success team records, and assign support staff to learner advising cases.")