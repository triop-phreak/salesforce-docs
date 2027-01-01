---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad295dd7ee83925b463a0ca81f450a2de9ab0e1e42cd95a65bc06566b9cc9e53
title: Create a View in Google Analytics (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_view_in_google_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_view_in_google_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64a7691fba2bdd488484e41dc938b1d27a72e887680d12e423fe0d31ca6d7e78
description: For the managed package runtime, creating a view lets you enable Ecommerce settings and define checkout steps for the example Omniscript.
products:
  - Omnistudio
release: "264"
---
# Create a View in Google Analytics (Managed Package)

For the managed package runtime, creating a view lets you enable Ecommerce settings and define checkout steps for the example Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In Google Analytics, go to the Admin page, where account, property, and view settings are displayed.
    
    - If you have just created your account and property, you are on the property page. Click the back arrow icon on the left, ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/gabackarrow.png).
    - If you have just logged into your account, click **Admin** in the list on the left.
2. Click **Create View**.
3. Type a **Reporting View Name** of your choice and click **Create View**.
4. In the list under View, click **Ecommerce Settings**.
5. Set **Enable Ecommerce** to **ON**.
6. Set **Enable Enhanced Ecommerce Reporting** to **ON**.
7. Click **Add funnel step**, type Review Cart, and click **Done**.
8. Add two more funnel steps and name them Shipping Address and Payment.
9. Click **Save**.

What’s next: [Create an Account in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_account_in_google_tag_manager.htm&release=264.0.0&type=5 "For the managed package runtime, though related to Google Analytics, Google Tag Manager is a separate application that requires a separate account.").