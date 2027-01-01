---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab4cf088c6b2c1b160020f985369f180b96f5a6ea8ad509f0d922ad08b05f2c1
title: Manage Application Decision Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_manage_application_decision_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_manage_application_decision_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25dc07d29b40b42f6d7d800c4e099f26a055f7f4af14e3e07f85d97166166f35
description: Application decision records are automatically shared with Experience Cloud users on the decision release date and early application release date that you define on the application timeline object.
products:
  - Education
release: "264"
---
# Manage Application Decision Sharing

Application decision records are automatically shared with Experience Cloud users on the decision release date and early application release date that you define on the application timeline object.

 
| User Permissions Needed |   |
| --- | --- |
| To manage application decision sharing: | Education Cloud Full Access |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

For more information about decision sharing, see [Sharing Considerations for Applications](https://help.salesforce.com/s/articleView?id=sfdo.ec_sharing_considerations_for_applications.htm&release=264.0.0&type=5 "Consider how and when to share application information with applicants.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note The application decision object permission is granted through the Education Cloud for Experience Cloud User permission set license.

To prevent the automatic sharing of application decisions with portal users, disable automatic sharing in Setup. This prevents sharing in future and removes sharing from decisions that were already shared through this method.

1. In Setup, in the Quick Find box, enter Education and select **Set Up Education Cloud**.
2. Under Set Up Recruitment & Admissions, turn on Disable Automatic Decision Sharing.