---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c52cf99b5d0c33019674f29142e9b750e2b4c85ad7a2862a24616c066115f90e
title: Define Your Response to Security Investigations with Remediation Plans and Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_security_center_investigations_remediation_plan_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_investigations_remediation_plan_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53be5a7eefc40e3d0e2ce8cdc66dd1dfae5cb311f933939403468f206e9c8a0f
description: Security Investigations in Security Center comes with predefined remediation plans for detections such as credential stuffing, login anomalies, and session hijackings. Create versions of plans and steps, add or reorder steps, and activate the version that matches how your team responds to threats. You can run a test threat detection event to refine your plans and steps.
products:
  - Cross Cloud
release: "264"
---
# Define Your Response to Security Investigations with Remediation Plans and Steps

Security Investigations in Security Center comes with predefined remediation plans for detections such as credential stuffing, login anomalies, and session hijackings. Create versions of plans and steps, add or reorder steps, and activate the version that matches how your team responds to threats. You can run a test threat detection event to refine your plans and steps.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Security Center add-on license. Security Center is available for free in Developer Edition.

**When:** This functionality is available starting in November 2026.

**Who:** To view the Configuration pages, you need the View Security Center Pages permission. To create and edit remediation plan versions, steps, and step versions, you need the Manage Security Center permission.

**Why:** A plan version is a set of steps in a specific order. A step version defines the action that the step takes. Only one version of a plan or step is active at a time, so you can draft and review a version before it takes effect. You can use an active step in multiple plans, and when you activate a new step version, every plan that uses the step picks up the active version.

**How:**

From the App Launcher, find and select Security Center. On the **Configuration** tab, click **Security Investigations**, and then click **Remediation Plans** or **Remediation Steps**.

There's no required order for working with plans and steps, so start where it makes sense for you. If you start with steps, create or modify the steps you need, and then add them to a new plan version. If you start with a plan, open it, click **New Version**, create or modify the steps you want it to use, and then add them to the plan.

To change a plan, open it, click **New Version**, and add, reorder, or delete steps. Save the version, and then activate it when you're ready to use it. To change a step, open it and click **New Version**, or click **New Step** to create one. Select the step's action, save it, and activate it.

![A remediation plan for login anomaly remediation. Its steps are shown being rearranged. The plan is in draft status.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sc_investigations_new_plan_version.png)

To refine your plans and steps, generate a test threat detection event and watch how it progresses through the Security Investigations dashboard. Test events are labeled \[TEST\].

#### See Also

- [_Salesforce Help:_ Create or Modify a Remediation Step for a Security Investigation Remediation Plan](https://help.salesforce.com/s/articleView?id=xcloud.security_center_investigations_create_step.htm&type=5&language=en_US)
- [_Salesforce Help:_ Create and Configure a Security Investigation Remediation Plan Version](https://help.salesforce.com/s/articleView?id=xcloud.security_center_investigations_create_plan.htm&type=5&language=en_US)