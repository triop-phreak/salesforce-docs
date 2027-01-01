---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96c731d7e64f9855e64ecf11e8d41cec29ee58e539f6bbf091dbc64d7a96a286
title: Create an Account and Property in Google Analytics (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_an_account_and_property_in_google_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_account_and_property_in_google_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2ab82f9741b611b8f3e27002f665b541282e9b3eb55ec046368d837020a765b
description: For the managed package runtime, the first step when you set up Google Analytics is to create an account and a property. The property contains metadata for the account.
products:
  - Omnistudio
release: "264"
---
# Create an Account and Property in Google Analytics (Managed Package)

For the managed package runtime, the first step when you set up Google Analytics is to create an account and a property. The property contains metadata for the account.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to [google.com/analytics](http://www.google.com/analytics/) and click **Start for free**.
2. Dismiss the prompts and pop-ups.
    
    1. In the My email communications prompt, click **Uncheck all and save**.
    2. In the Try the new Google Analytics mobile app prompt, click **No Thanks**.
    3. Dismiss the Add users and set accounts permissions pop-up.
3. Type an **Account name** of your choice.
4. If you have an existing Google account, such as a gmail account, check **Link this account to your current organization**. This lets you use the same login for Google Analytics.
5. Click **Next**. On the next page, click **Next** again.
6. Type a **Website Name** of your choice.
7. For the **Website URL**, enter www.google.com.
    
    For this example, you won't have a production URL, so the URL doesn't matter.
8. For the **Industry Category**, select **Computers and Electronics**.
9. Click **Create**. Check the two **I accept...** boxes and click the **I accept** button.
10. On the page that appears, copy the **Tracking ID**. It is in the format `XX-nnnnnnnnn-n`. You will be assigning it to a variable in a later task.

What’s next: [Create a View in Google Analytics (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_view_in_google_analytics.htm&release=264.0.0&type=5 "For the managed package runtime, creating a view lets you enable Ecommerce settings and define checkout steps for the example Omniscript.").