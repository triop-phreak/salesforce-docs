---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7958e522841673710d75c189b409b4c6aa5410d02c6c809599d800b68126f7d9
title: Use Consumer Price Index for Automated Renewal Price Uplifts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_consumer_price_index_and_price_uplifts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_consumer_price_index_and_price_uplifts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f125362ed9bf74a27e6b7414214ca21505408e781ac2d262aafd855422c65d0
description: Automate the calculation of renewal price increases by using the consumer price index (CPI) and additional negotiated price uplift. With this feature, your pricing keeps pace with market conditions and maximizes your high-margin annual contract value (ACV).
products:
  - Revenue Cloud
release: "264"
---
# Use Consumer Price Index for Automated Renewal Price Uplifts

Automate the calculation of renewal price increases by using the consumer price index (CPI) and additional negotiated price uplift. With this feature, your pricing keeps pace with market conditions and maximizes your high-margin annual contract value (ACV).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127037e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127037e74 ">To use CPI for renewal price uplifts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127037e74 ">Renew Assets user permission</td>

          </tr>
        </tbody>
      </table>

Integrating CPI into your renewal price uplift strategy provides significant business benefits.

- Price uplift provides instrumentation to monetize ongoing investments in products, platforms, and support.
- Uplift minimizes the impact of dollars lost on an account, helping offset attrition.
- Price uplift delivers a significant amount of high-margin ACV. All uplift dollars count toward the account executive quota.
- Price uplift can be offset or combined with extended terms or additional products during negotiations.
- Customers often raise their own prices based on market conditions, input costs, and other factors, requiring similar tools for monetization.
- By tying the renewal uplift percentage to CPI, you can apply the new price at renewal time, based on CPI and any additional negotiated uplift amount.

Salesforce admins create price revision policies—for example, US CPI, that define the floating rate portion of the renewal price uplift. Over time, your admin creates index rate records to define the value for a price index for a time period. The US CPI for July 2025 was 2.7%.

Sales reps who are negotiating a deal at the quote line item or order item level select a price revision policy. They select a spread over the base rate in the Unit Price Uplift field—for example +5%, to get the CPI-based uplift, such as US CPI plus 5%.

At renewal time, the system automatically calculates the correct price based on the price revision policy, index rate, and unit price uplift. For example, CPI-adjusted uplift for a renewal in July 2025 is 7.7% because US CPI was 2.7% and the agreed-upon spread was +5%.

To implement CPI-based renewal uplift, configure data objects and fields within Revenue Cloud to capture and apply relevant inflation data.

1. Configure a price revision policy.
    
    With a price revision policy, a Pricing design-time user or Salesforce admin can define the CPI policy and the formula to be applied when calculating renewal uplift.
    
    1. From the App Launcher, find and select **Price Revision Policies**.
    2. Click **New**, and update the new price revision policy fields.
        
        For example, set Policy Name to US CPI, Argentina Inflation Rate, or United Kingdom Inflation Rate; Type to Price Index; Effective From to 1/1/2025; Effective To to 12/31/2025; Region to US instead of Argentina or the United Kingdom; and Formula to PriceIndex, that is, the variable rate added to the fixed renewal uplift percentage.
2. Define and capture CPI data by [creating index rate records](https://help.salesforce.com/s/articleView?id=ind.pricing_use_the_price_revision_element_in_a_pricing_procedure.htm&type=5&language=en_US), and save your changes.
3. Add the Price Revision Policy Name field and the Unit Price Uplift field to the Transaction Line Editor component on the quote and order pages.
    1. In Setup, find and select **Lightning App Builder**.
    2. Click **Edit** next to Quote Record Page.
    3. On Quote Record Page, select the Transaction Line Editor (TLT 2.0) component.
    4. On the component properties pane, under Display Columns, click **Select...**.
    5. In the Available section, select Unit Price Uplift and move it to the Selected section. Click **OK**.
    6. Save your changes.
    7. In Lightning App Builder, select **Edit** next to Order Record Page.
    8. To add the Unit Price Uplift field to Transaction Line Editor, click the **Details** tab on Transaction Line Editor.
    9. Click the **Fields** tab, and search for Unit Price Uplift.
    10. Drag the Unit Price Uplift field to the Record Detail component.
    11. Save your changes.
4. Add the Price Revision Policy field on quote line item (QLI), order product (OP), and asset state period (ASP) objects.
    1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**. Next, click **Quote Line Item**, and then click **Page Layouts**.
    2. Click **Quote Line Item Layout**.
    3. If the Pricing Revision Policy field isn't present in the Pricing Information section, in the Quick Find box, enter Price Revision Policy, and then drag the field to the Pricing Information section.
    4. Save your changes.
    5. Similarly, add the field to OP and ASP.
5. Add the Unit Price Uplift field to the QLI and OP objects.
    1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**. Next, click **Quote Line Item**, and then click **Page Layouts**.
    2. If the Unit Price Uplift field isn't present in the Pricing Information section, in the Quick Find box, enter Unit Price Uplift, and then drag the field to the Pricing Information section.
    3. Save your changes.
    4. Similarly, add the field to OP.
6. Create a [renewal quote or order](https://help.salesforce.com/s/articleView?language=en_US&id=ind.qocal_renew_assets.htm&type=5).
    
    - If the asset’s pricing source is last transaction price (LTP) and uplift type is CPI/Variable, the net unit price is calculated as the latest asset action source (AAS) change in subtotal divided by the change in quantity \* (1 + the renewal uplift percent).
    - The renewal process requires a matching CPI record for the effective date. If an effective date can't be found, an error occurs.
    - Sales reps can apply an additional discount on top of the calculated price uplift, overriding the net unit price.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Sales reps can use CPI in several scenarios to determine the final renewal price.

Standard CPI calculation: Revenue Cloud calculates the renewal price by applying the CPI rate plus an additional defined uplift percentage to the LTP.

- Last Transaction Price: $100
- CPI Percentage: 3.5%
- Additional uplift percentage: 2.0%
- Calculation: `LTP * (1 + CPI % + additional uplift %)`
- Result: $100 \* (1 + 0.035 + 0.02) = $100 \* 1.055 = $105.50

Asset renewal with a defined CPI type: The renewal flow checks the asset for specific CPI settings to determine the correct price.

- Asset configuration: A Sales Cloud asset has an LTP of $150 per user per month, a CPI type of US CPI, and an additional 3% uplift with an uplift type of CPI/Variable.
- CPI data match: The renewal process finds and uses a US CPI record for the effective renewal date with a 4.50% CPI value.
- Net unit price calculation: Revenue Cloud calculates the new net unit price as $150\\times (1 + \\text{CPI} + \\text{Renewal Uplift}). Result: $150\\times (1 + 0.045 + 0.03) = 150\\times 1.075 =\\mathbf($161.25).

Regional/international uplift: CPI uplift supports defining different inflation rates for localized sales.

- A sales rep operating in China negotiates a renewal for Sales Cloud. The asset is set with an uplift percentage of 3%, an uplift enumeration of CPI uplift, and an uplift type of China Inflation Rate. The renewal process uses the correct CPI data for China, such as the 8% China Inflation Rate from January 2025.

Automated periodic price amendments: Sales reps can use CPI to automatically adjust prices periodically, not just at the primary renewal date.

- For a three-year contract with a CPI anniversary clause, CPI automatically updates the prices for year two and year three at the first and second anniversary dates.
- The system automatically sends a notification to the customer informing them of the price change.