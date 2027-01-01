---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79b16625abf06985b0f28813e0794c3d632b05488560300379dc8db1a139058a
title: Configure a Partner Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_config_community_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_community_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eef6df93d26cfe060660ab3e1d740b14cd5826d3c15f871590ba5d42c8411650
description: The Financial Services Cloud managed package includes an Advisor Partner Community profile and permission set to let you expose account details and financial accounts information to your independent advisors. You can then create custom pages for your Experience Cloud site with Experience Builder so that independent advisors can access Financial Services Cloud information.
products:
  - Financial Services
release: "264"
---
# Configure a Partner Experience Cloud Site

The Financial Services Cloud managed package includes an Advisor Partner Community profile and permission set to let you expose account details and financial accounts information to your independent advisors. You can then create custom pages for your Experience Cloud site with Experience Builder so that independent advisors can access Financial Services Cloud information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Before you begin, make sure that you have a site to configure for Financial Services Cloud. Follow these steps to activate the Advisor Partner Community profile and the relevant permission set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Partner Community profiles are used in Experience Cloud sites.

1. From Setup, enter Digital Experiences in the Quick Find box, then select **All Sites**.
2. Next to your site name, click **Workspaces**.
3. From Experience Workspaces, click **Administration** and then click **Members**.
4. From Search, select **Portal**.
5. From the Available Profiles list, select one of the following based on your Experience Cloud user license:
    
    - **Advisor Partner Community**
        
        For Partner Community user license
    - **Advisor Partner Community Login**
        
        For Partner Community Login user license
    - Your custom Partner Community profile
6. Click **Add**.
7. From the Available Permission Sets list, select **Advisor Partner Community** and then click **Add**.
8. Save your changes.
9. Click **Settings** and then click **Activate**.

#### See Also

- [_Salesforce Help_: Experience Cloud](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&type=5&language=en_US)