---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0990d838d9aac2b99b910cea6cbf1ee1c6d6d76f585886398931dc190455427f
title: Create an Enterprise Quote (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_an_enterprise_quote_55685.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_an_enterprise_quote_55685.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd45170e9bee0ee837525a0524892ee5beb8ddcfaecb0929d596e1b48e3b1d0c
description: To create an enterprise quote for an account in Enterprise Sales Management, start by going to an account.
products:
  - Communications
release: "264"
---
# Create an Enterprise Quote (Managed Package)

To create an enterprise quote for an account in Enterprise Sales Management, start by going to an account.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Ensure that the account you want to work with has the status **Active**. Otherwise, you can't view the products for this account.

To get started with creating an enterprise quote:

1. From the App Launcher, find and select **Accounts**.
2. Open the business account for which you want to create an enterprise quote, and then click **Create Enterprise Quote**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note If you don't find the Create Enterprise Quote button, then configure the Accounts page layout to add it. For information on how to edit page layouts, see [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&type=5&language=en_US).
    
    ![An image of an account with the Create Enterprise Quote option selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/b2b_account_create_enterprise_quote.png)
3. Enter a name for the quote.
4. Select an opportunity.
5. Select a price list.
6. If you want to create the quote with guided assistance, select **Yes**, and then click **Next**.
    
    The guided assistance walks you through the steps to add locations, add subscribers, select products, and configure products.
7. If you don't want to use the guide assistance, select **No**, and then click **Next**.
    
    As part of the process of creating an enterprise quote, the next step is to add locations or subscribers. You can either add them right away or come back and add them later on. For more information, see [Manage Locations and Subscribers in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_manage_locations_and_subscribers_55750.htm&release=264.0.0&type=5 "Before you start adding products to your enterprise quote or enterprise order, add locations or subscribers to assign the selected products to.").

## Reopen an Enterprise Quote

After you've created an enterprise quote, you might need to add additional information such as subscriber details, location data, or product configuration.

To reopen an existing enterprise quote:

1. Go to the App Launcher and enter Quotes.
2. Under Items click **Quotes**.
3. On the Quotes page, click the quote to view the quote details.
4. On the quote details page, click **Configure Enterprise Quote**.
    
    You can now continue working with the quote.

## Clone an Enterprise Quote

Create a quote with the same quote line items as an existing enterprise quote.

You can clone additional options based on the b2bQuoteCloneConfig session variable configuration.

For more information on customizing additional options, see [Customize Additional Quote Cloning Options in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_customize_additional_quote_cloning_options_in_enterprise_sales_management.htm&release=264.0.0&type=5 "Customize quote cloning options to suit your business needs by configuring the required related objects.").

1. Go to the enterprise quote that you want to clone.
2. Click the dropdown next to Create Order, and then select **Clone Quote**.
    
    Here you can either clone a quote or create a quote version. Cloning a quote, creates a quote with the same quote line items and you can select additional quote cloning options like clone members and groups, product relationships, and promotions. Quote version, replicates the existing quote and a version number is appended to the existing quote name.
3. If you want to clone the quote, then select **Clone**.
    1. Enter the quote name, and select additional quote cloning options if needed.
    2. Save your quote.
4. If you want to create a version, then select **Create Version** and save your quote.