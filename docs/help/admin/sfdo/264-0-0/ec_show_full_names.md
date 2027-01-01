---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a91a07e62d0948db251c22607876803cd2b956d029b200ffe5b5653c59164d0
title: Show Full Names Instead of Nicknames in the Appointment Experience Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_show_full_names.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_show_full_names.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdc96bb6caecc4b2b863e517b7770538583206ed61fc5365d037496aba64bc98
description: Configure the appointment setup flow's name display for clarity.
products:
  - Education
release: "264"
---
# Show Full Names Instead of Nicknames in the Appointment Experience Site

Configure the appointment setup flow's name display for clarity.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To edit Experience site settings in Education Cloud: | Education Cloud Full Access |

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
2. Click **Workspaces** next to your Experience site.
3. Click **Administration**, and then **Preferences**.
4. Deselect **Show nicknames**.
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note If you deselect **Show nicknames**, then full user names are shown, even if your PersonalInfo\_EPIM field set includes username.