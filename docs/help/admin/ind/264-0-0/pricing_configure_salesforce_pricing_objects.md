---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e5d344a2299e0905bbad98db38e0ac2b37877934e31bca8513750914ef825b0
title: Configure Salesforce Pricing Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_configure_salesforce_pricing_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_configure_salesforce_pricing_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 174deb20cf318987611a6d5d36b0b9c38644f94840dff3f37915545d7b65ab60
description: To optimize Salesforce Pricing, configure the page layouts for Product, Price Book Entry, and Price Adjustment Schedule objects to ensure the proper display and functionality of pricing-related fields and related lists, thereby guaranteeing accurate product and service pricing and streamlining sales processes.
products:
  - Revenue Cloud
release: "264"
---
# Configure Salesforce Pricing Objects

To optimize Salesforce Pricing, configure the page layouts for Product, Price Book Entry, and Price Adjustment Schedule objects to ensure the proper display and functionality of pricing-related fields and related lists, thereby guaranteeing accurate product and service pricing and streamlining sales processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43768e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43768e84 ">To update object layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43768e84 ">
              <p style="margin-bottom:0;">Salesforce Pricing Design Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43768e84 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43768e84 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND an experience admin, publisher, or builder in that
                site</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The standard product lookup function (used on objects such as Opportunities and Work Orders) relies heavily on the record's context to find linked price book entries. If you customize these standard page layouts or use URL-based custom buttons, the product lookup can fail because it can't retrieve the necessary object or correlation IDs. If you build a custom page layout, include the parent object (such as the Opportunity or Work Order) as a field on the layout. Additionally, use custom actions rather than URL-based buttons so that the pricing engine successfully passes the required context IDs to the product lookup plug-in.

## Update the Product Page Layout

1. From Object manager, search for and select the **Product** object.
2. Select **Page Layouts**, and then click **Product Layout**.
3. In the palette, click **Related Lists**.
4. Drag and drop these related lists to the Product’s page layout:
    - Price Adjustment Tier
    - Attribute Based Adjustment
    - Bundle Based Adjustment
    - Parent Products
    - Derived Products
    - Source Products
5. Save your changes.

### Configure Price Book Entry

1. From Object manager, search for and select the **Price Book Entry** object.
2. Select **Page Layouts**, and then click **Price Book Entry Layout**.
3. In the palette, click **Fields**.
4. Drag and drop Product Selling Model field to the Price Book Entry’s page layout.
    
    After you create a price book entry, you can't change the Product Selling Model field. If you need the same product with a different selling model, deactivate the existing price book entry and create a new one with the desired product selling model.
5. Save your changes.

## Configure Price Adjustment Schedule

1. From Object manager, search for and select the **Price Adjustment Schedule** object.
2. Select **Page Layouts**, and then click **Price Adjustment Schedule Layout**.
3. In the palette, click **Related Lists**.
4. Drag and drop the Attribute Based Adjustment related list to the Price Adjustment Schedule’s page layout
5. Save your changes.