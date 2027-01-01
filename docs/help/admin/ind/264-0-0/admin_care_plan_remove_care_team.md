---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 364fbaa5f1ce742c464b711de52d39bc9f7ebc4dc5dff9855aef72f9bf925b38
title: Remove the Care Team from Care Plan Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_plan_remove_care_team.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_plan_remove_care_team.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1501f5500cfc8fe4146fce743aaa21dc18b014ed6e48f0955521aaf13945223
description: When you create care plans in Lightning Experience, you create a case for the care plan, add care team members, and apply care plan templates in a single flow. But if you prefer to use your custom triggers to add care teams, you can remove the care team section from the New Care Plan page.
products:
  - Health
release: "264"
---
# Remove the Care Team from Care Plan Creation

When you create care plans in Lightning Experience, you create a case for the care plan, add care team members, and apply care plan templates in a single flow. But if you prefer to use your custom triggers to add care teams, you can remove the care team section from the New Care Plan page.

To automatically add care teams when a care plan is created, set up custom triggers in your Salesforce org.

1. From Setup, in the Quick Find box, enter Custom Metadata and select **Custom Metadata Types**.
2. Click **Health Cloud Setting**, and then click **Manage Health Cloud Settings**.
3. Click **ConfigureCareTeamInNewCarePlan** and click **Edit**.
4. Clear the **Active** checkbox, and then click **Save**.

After you remove the care team section from the care plan creation flow, tasks in new care plans are assigned as follows:

- If your custom trigger adds a user who has the care coordinator role to the care team, all tasks are assigned to that user.
- If your custom trigger adds multiple users who have the care coordinator role to the care team, all tasks are assigned to the first care coordinator.
- If your custom trigger doesn't add any care coordinators, the care coordinator role is assigned to the user it adds. All tasks are then assigned to that user.