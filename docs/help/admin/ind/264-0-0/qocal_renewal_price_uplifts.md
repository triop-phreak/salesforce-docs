---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3068578e52b08fda10bc47de0f7a49afac6ce89055a6362a3c3bc42b6793af03
title: Negotiate Price Uplifts for Subscription Renewals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_renewal_price_uplifts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_renewal_price_uplifts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5061e51544d4eb07f4d59c9b539a194550eca968b12ae91589c0c076a4b4520e
description: Apply renewal price uplifts to subscriptions, including adjustments based on the Consumer Price Index (CPI). Sales reps negotiate renewal price uplifts during the initial sale and modify uplift percentages on assets and line items during renewals to ensure accurate pricing and maintain data integrity.
products:
  - Revenue Cloud
release: "264"
---
# Negotiate Price Uplifts for Subscription Renewals

Apply renewal price uplifts to subscriptions, including adjustments based on the Consumer Price Index (CPI). Sales reps negotiate renewal price uplifts during the initial sale and modify uplift percentages on assets and line items during renewals to ensure accurate pricing and maintain data integrity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d152584e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152584e71 ">To create price uplifts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152584e71 ">
              <p>Manage <span>Revenue Cloud</span> </p>
              <p>AND</p>
              <p>Create Orders from Quotes</p>
              <p>AND</p>
              <p>Renew
                Assets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Sales Rep permission group</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Review these requirements before applying uplifts to your records.

- Renewal price uplifts apply only to products with a term-defined product selling model.
- The pricing procedure includes the uplift as a calculation by using the Formula-Based Pricing element.
- Ensure accurate pricing by applying uplifts after discounts when you use Last Transaction Pricing.
- Set the asset's Pricing Source to **Last Transaction Pricing** before adding the asset to a new quote or order and selecting an uplift percentage.

Modify uplift percentages on items and verify the results on the generated renewal record.

1. Specify the uplift percentage for the unit price in a quote line item or an order item.
2. Save your changes.
3. Select **Create Order** and activate the order to assetize it.
4. Review the asset to verify the applied unit price uplift.
    
    Generating a renewal quote applies the negotiated price uplift.
5. Create and activate a new order from the renewal quote that includes the unit price uplift.
    
    View unit price uplift details in the waterfall by hovering over the Net Unit Price field.
    
    ![A renewal quote with unit price uplift applied, hover shows the calculation details price waterfall.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qoc_uplift_waterfall.png)

- **[CPI and Renewal Price Uplift Considerations](https://help.salesforce.com/s/articleView?id=ind.qocal_consumer_price_index_and_uplifts_important_considerations.htm&release=264.0.0&type=5)**  
    Familiarize yourself with the supported product types, field behaviors, and system logic for applying Consumer Price Index (CPI) and renewal price uplifts. Understanding these constraints ensures accurate pricing calculations during asset renewal and helps you determine where uplift data appears in the price waterfall.