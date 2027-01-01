---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bebc4083c87b10b04a3a74f84de905b5f1f6d838c90961f6bb209b507951b547
title: Configure a Customer Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_config_customer_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_customer_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d682b1e9170f20534da9adb5e17454140b98cd5883d4404b42df3f69914aff8
description: The Financial Services Cloud managed package includes Customer Community profiles and a permission set to let you expose account details and financial accounts information to Experience Cloud site users. You can then create custom pages for your site with Experience Builder, so that site users can access Financial Services Cloud information.
products:
  - Financial Services
release: "264"
---
# Configure a Customer Experience Cloud Site

The Financial Services Cloud managed package includes Customer Community profiles and a permission set to let you expose account details and financial accounts information to Experience Cloud site users. You can then create custom pages for your site with Experience Builder, so that site users can access Financial Services Cloud information.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Customer Community user licenses and profiles are used in Experience Cloud sites.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The Leads and Opportunities components aren’t available in Customer Community user licenses.

Before you begin, make sure that you have an Experience Cloud site to configure for Financial Services Cloud. Follow these steps to activate Community profiles and the Customer Community Read Only permission set.

1. From Setup, enter Digital Experiences in Quick Find, then select **All Sites**.
2. Next to your site name, click **Workspaces**.
3. From Experience Workspaces, click **Administration**, and then click **Members**.
4. From Search, select **Portal**.
5. From the Available Profiles list, select one of the following based on your community user license:
    
    - Client Customer Community
    - Client Customer Community Plus
    - Client Customer Community Login
    - Client Customer Community Plus Login
    
    For Customer Community user license:
    
    - Customer Community
    - Customer Community Plus
    
    For Customer Community Login user license:
    
    - Customer Community Login
    - Customer Community Plus Login
6. Click **Add**.
7. From the Available Permission Sets list, select **Customer Community Read Only**, and then click **Add**.
8. Save your changes.
9. Click **Settings**, and then click **Activate**.