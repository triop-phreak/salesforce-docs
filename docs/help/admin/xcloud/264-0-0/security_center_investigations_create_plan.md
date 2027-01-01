---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0d52f60ccb4403eed5baea42aaf47b9b6dfacbce36906d53ec586a9e47b7924
title: Create and Configure a Security Investigation Remediation Plan Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_investigations_create_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_investigations_create_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b83fc3d55e3ef70221312f6d27491fac0458bb1038b9ab2bdb1e57ea7ed4ac11
description: Security Center's Security Investigations feature comes with several pre-defined remediation plans and plan steps. A remediation plan lets you specify the steps and actions to take to resolve security findings, such as session hijackings and login anomalies. You can use a plan as is or modify it by creating and activating a new version and adding or rearranging steps as needed. Generate test threat detection events if needed to refine your remediation plans and steps.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create and Configure a Security Investigation Remediation Plan Version

Security Center's Security Investigations feature comes with several pre-defined remediation plans and plan steps. A remediation plan lets you specify the steps and actions to take to resolve security findings, such as session hijackings and login anomalies. You can use a plan as is or modify it by creating and activating a new version and adding or rearranging steps as needed. Generate test threat detection events if needed to refine your remediation plans and steps.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To view Security Center pages: | View Security Center Pages |
| To edit security investigation remediation plan versions: | Manage Security Center |

There's no required order for creating steps and plans. You might find it easier to create steps first, then add them to a new plan version, but you can start with a new plan version, create or modify the steps you want the plan to use, and then add them to the plan.

1. From the App Launcher, find and select Security Center.
2. Click the **Configuration** tab and then click **Security Investigations** in the left panel.
3. Click **Remediation Plans**.
4. Open the plan you want to start from (for example, Credential Stuffing Remediation) and click **New Version**.
5. To add a step to the new version, click **Add Step** and select the predefined steps you want. Order the steps as you want the plan to follow them. Delete steps the plan version doesn't need.
6. When you're satisfied with the plan version, save it. Its version number is incremented.
7. Activate the new plan version when you want to start using it.
    
    ![A new version of a Login Anomaly remediation plan. It inclues six steps and shows the Notify Stakeholders step being re-ordered. The version is number two and the version is in Draft status.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_investigations_new_plan_version.png)
8. (Optional) Follow the steps in [Generate Test Events for Threat Detection (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_test_threat_detection_events.htm&release=252&type=5&language=en_US) to run a test threat detection event. Use the test to refine your plans and steps and see how a detection progresses through the Security Investigations dashboard.
    
    ![A section of the Security Center Security Investigations dashboard showing two test threat detection events. They are labeled as \[TEST\]. One test is for a credential stuffing event and one test is for an API anomaly event.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_investigations_test_threat_detection_event.png)