---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba1e9657e21e4530b556afa675f2500d8c979598509a2d9914e9efba21e6b22d
title: Configure Gross Tax Display
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_tax_display.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_tax_display.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 743c3f19370e9a27d6d49968714a1ccc37f3cdff0129db42187665ef8a7690f5
description: If you only do business in a locale that uses net taxation, such as sales tax, no extra configuration is needed. If you do business in a locale that uses gross taxation, such as value-added tax (VAT), you need to configure your page layouts to display amounts that combine prices and taxes. If you’re using multiple currencies, add a user profile for service agents and create page layouts that use gross tax fields.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Configure Gross Tax Display

If you only do business in a locale that uses net taxation, such as sales tax, no extra configuration is needed. If you do business in a locale that uses gross taxation, such as value-added tax (VAT), you need to configure your page layouts to display amounts that combine prices and taxes. If you’re using multiple currencies, add a user profile for service agents and create page layouts that use gross tax fields.

1. From Setup, in the Quick Find box, find and select **Object Manager**.
2. For each object that displays prices, create a page layout that uses gross taxation fields that combine prices and tax amounts. See [Create Page Layouts](https://help.salesforce.com/articleView?id=customize_layoutcreate.htm&language=en_US).
3. Edit or clone the Standard User profile.
    1. From Setup, in the Quick Find box, find and select **Profiles**.
    2. If you only do business in a locale that uses gross taxation, edit the Standard User profile.
    3. If your org is enabled for multiple currencies, clone the Standard User profile. Give the new profile a name that identifies it as applicable for users working with gross tax.
    4. Assign the gross taxation page layouts to the user profile.
4. After creating at least one Order Summary record, configure the gross tax fields. If necessary, return to this step later in the implementation process.
5. In Salesforce Order Management, open any Order Summary record details page.
    1. From the Setup menu on that page, select **Edit Page**.
    2. Configure the Fields for Gross Tax Orders section of the Totals component.
    3. Save and activate the page.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")