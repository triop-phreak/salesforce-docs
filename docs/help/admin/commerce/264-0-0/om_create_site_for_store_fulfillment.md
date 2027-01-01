---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60384873a871c4dbf221b69bd826f1b3fb27e61828d9ab1e61a377987c2e81a9
title: Set Up a Store Fulfillment Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_create_site_for_store_fulfillment.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_create_site_for_store_fulfillment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3966675850701c00d8274e2e233b0eafbd03bc3b9efbc750b399aa366e78361
description: The Store Fulfillment template guides you through creating a fulfillment site. After you set up your site, make it accessible to anyone with the Identity User license.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Set Up a Store Fulfillment Site

The Store Fulfillment template guides you through creating a fulfillment site. After you set up your site, make it accessible to anyone with the Identity User license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before setting up the Store Fulfillment app, verify that your organization has the Order Management license enabled and that the [Distributed Order Management Link 1](http://sfdc.co/DOMPackagePart1) and [Distributed Order Management Link 2](http://sfdc.co/DOMPackagePart2) are installed. You need the Salesforce CRM Content User license to install the Store Fulfillment Application Package.

1. [Create an Experience site](https://help.salesforce.com/s/articleView?id=platform.sites_setup_overview.htm&type=5&language=en_US).
    
    When creating the site, enter and select **All Sites** instead of Sites.
2. Select the **Store Fulfillment App** template.
3. Click **Builder**.
4. Configure the site’s menus.
    1. On the Home page, click the **Theme Navigation Menu** component, and select **Store Fulfillment App Navigation** for Default Menu.
    2. Click the **Title Menu** component, and select **Store Fulfillment App Navigation** for Default Menu.
    3. Click the **Compact Header** component, and select **User Profile Menu** for User Profile Component.
    4. In the upper-left dropdown, select the **Ready to Pack** page.
    5. Click the **Theme Navigation Menu** component, and select **Store Fulfillment App Navigation** for Default Menu.
5. Give Identity Users access to the site.
    1. Open Administration.
    2. On the Members tab, add **Identity Users** to Selected Profiles.
    3. Click **Save**.
6. Click **Publish**.
7. Enable login for users.
    1. In Administration, click **Login and Registration**.
    2. Change the default page to **Experience Builder Page** and select **Login Page**.
    3. Allow users to log in directly to an Experience Cloud site.
    4. Click **Save**.
8. Create a login flow for users.
    1. From Setup, in the Quick Find box, enter Login Flows, and then select **Login flows**.
    2. Click **New**.
    3. For type, select **Flow**.
    4. Enter a name and select a profile.
    5. For flow, select **Store Fulfillment App Login**.
    6. Select a user profile and license, and then click **Save**.
9. Go to Administration.
10. Click **Activate Site**.

#### See Also

- [Store Fulfillment App Setup](https://help.salesforce.com/s/articleView?id=commerce.om_store_fulfillment_application.htm&release=264.0.0&type=5 "The Store Fulfillment app provides guided workflows that walk store associates through the process of picking and packing each order. Store associates can indicate how much of each item they can fulfill and how much they can pack. They can also track the items that they can’t fulfill and the reasons for rejection. Access to the site is controlled using the Identity User license. After the Identity User license is configured, create accounts for your store associates and assign the license to them.")