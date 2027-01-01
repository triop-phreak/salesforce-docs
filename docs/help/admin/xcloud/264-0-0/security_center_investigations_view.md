---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc0ad062003f976bee20fef3c88d41232f8a223033ca97ab652648957bf80161
title: Monitor and Remediate Security Investigations in Security Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_investigations_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_investigations_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84d9ece1165538a910c31a92f2ae732495067682cddba7958ec7444dd3695b95
description: When your organizations has a security investigation in progress, you can move it through remediation stages from a kanban-style dashboard or a list. View investigation details, including its stage and a timeline of events. Take recommended actions to remediate the detection if needed based on a pre-defined plan.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Monitor and Remediate Security Investigations in Security Center

When your organizations has a security investigation in progress, you can move it through remediation stages from a kanban-style dashboard or a list. View investigation details, including its stage and a timeline of events. Take recommended actions to remediate the detection if needed based on a pre-defined plan.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To view Security Center pages: | View Security Center Pages |
| To create and edit security policies: | Manage Security Center |

1. From the App Launcher, find and select Security Center.
2. Click the **Security Investigations** tab.
3. View the kanban-style dashboard or switch to a list. Filter your view as needed.
4. Click the investigation's card or list item to open its detail page and review the investigation summary and other information.
    
    ![Investigation detail page for a Login anomaly on 10/16/26, showing detected anomalies for impossible travel plus a map and a timeline. The remediation plan step shown is step 4, Harden Controls. The user can do that and mark the step as complete.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_investigation_detail_with_steps.png)
5. Follow the steps in the investigation's associated remediation plan and mark each one as complete.
6. Mark the plan stages as complete as you progress through the remediation steps. The plan's stage is updated on the Security Investigations tab.