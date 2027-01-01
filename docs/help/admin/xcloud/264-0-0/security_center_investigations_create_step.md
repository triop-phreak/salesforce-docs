---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bb6011f879c54724e4b8f47d3a01448517e1528ac6bf9bdb5b78b9d431dac62
title: Create or Modify a Remediation Step for a Security Investigation Remediation Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_investigations_create_step.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_investigations_create_step.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17b08e1c94585a4d447aef8d8bff23f6516a60f6a2dfadcae742e1f9850dde27
description: Security Center's Security Investigations feature includes several pre-defined remediation plans and remediation steps. Remediation steps tell a remediation plan what actions need to be followed to remediate security detections. A step can have multiple versions, but only one version can be active at a time. An active step can be used in multiple remediation plans.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create or Modify a Remediation Step for a Security Investigation Remediation Plan

Security Center's Security Investigations feature includes several pre-defined remediation plans and remediation steps. Remediation steps tell a remediation plan what actions need to be followed to remediate security detections. A step can have multiple versions, but only one version can be active at a time. An active step can be used in multiple remediation plans.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To view Security Center pages: | View Security Center Pages |
| To create and edit security investigation remediation plan steps and versions: | Manage Security Center |

You can create a step or modify an existing step and save it as a new version and add it to a remediation plan. Steps can also be rearranged within a plan.

1. From the App Launcher, find and select Security Center.
2. Click the **Configuration** tab and then click **Security Investigations** in the left panel.
3. Click **Remediation Steps**.
4. To create a new step, click **New Step**, give your step a name related to its purpose, and then define the remaining fields. To create a new version of a step, click the name of the step and click **New Version**.
    
    ![Detail page for a remediation plan step called Freeze User. The step detail shows the action the step will take. The New Version button is shown. The user can click it to create a new version of the Freeze User step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_sc_remediation_plan_step.png)
5. Select the action the step should take during the security investigation.
    
    - An external action is performed by a user, such as a security admin. For example, validating a login anomaly detection or notifying stakeholders when the investigation reaches the Remediated stage.
    - A standard action is initiated by a user and performed by the system. For example, freezing a user during a session hijacking investigation.
    - A flow can be selected for the step and started later by a security admin directly from the security investigation.
6. When you're satisfied with the new step or version, save it and activate it. Add the step to any remediation plan that needs to include it. Any plan that already uses the step is updated to use the active version.