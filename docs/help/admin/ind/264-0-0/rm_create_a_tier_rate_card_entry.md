---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7ab72a33c3f3101b7e9dda8dba373caf075e59f91fd6001b424849e267d64b3
title: Create a Rate Card Entry For Tier Rate Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_create_a_tier_rate_card_entry.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_create_a_tier_rate_card_entry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b2bf719860a13463e872eed97f9a9bf18ece5fb29404bfa77d6760df4e784fa
description: Define different tiers of consumption for a usage resource and set a rate for each of these tiers. With tier-based adjusted rates, provide discounts to customers who have varying consumptions.
products:
  - Revenue Cloud
release: "264"
---
# Create a Rate Card Entry For Tier Rate Cards

Define different tiers of consumption for a usage resource and set a rate for each of these tiers. With tier-based adjusted rates, provide discounts to customers who have varying consumptions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d135189e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135189e75 ">To create rate cards entries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135189e75 ">Rate Management Design Time</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rate Management**.
2. From the app navigation menu, select **Rate Cards**.
3. Open a rate card record of type tier.
4. Click **Rate Card Entries**, and then click **New**.
5. Search for and select a usage resource, a sellable product and select its product selling model.
6. Select the status. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d135189e145-option" id="d135189e149">Draft</th>

            <td style="vertical-align:top;" headers="d135189e145-desc d135189e149">Indicates that the rate card entry is open for modifications. This is the
              default value.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d135189e145-option" id="d135189e158">Active</th>

            <td style="vertical-align:top;" headers="d135189e145-desc d135189e158">Indicates that the rate card entry is in use for rating the usage-based products
              and you can make limited modifications, such as the status of the record.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d135189e145-option" id="d135189e167">Inactive</th>

            <td style="vertical-align:top;" headers="d135189e145-desc d135189e167">
              <p>Indicates that the rate card entry is not in use anymore.</p>
            </td>

          </tr>
        </tbody></table>
7. Search for and select a unit of measure for the rate, such as currency or token.
8. Choose if the rate is negotiable or non-negotiable.
9. Set the date range, and then click **Next**.
10. Enter the Lower Bound and Upper Bound values.
    
    Define the quantity range for each tier using continuous bounds. Lower bounds are inclusive (≥) and upper bounds are exclusive (<). To make sure no usage quantities are skipped during rating, configure tiers consecutively. Each tier’s Upper Bound must equal the next tier’s Lower Bound.
11. Select an adjustment type.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d135189e214-option" id="d135189e218">Percentage</th><td style="vertical-align:top;" headers="d135189e214-desc d135189e218">Applies discounts on the usage resource’s consumption in percentage.</td></tr><tr class=""><th style="vertical-align:top;" headers="d135189e214-option" id="d135189e227">Amount</th><td style="vertical-align:top;" headers="d135189e214-desc d135189e227">Applies a flat discount amount on the usage resource’s consumption.</td></tr><tr class=""><th style="vertical-align:top;" headers="d135189e214-option" id="d135189e236">Override</th><td style="vertical-align:top;" headers="d135189e214-desc d135189e236">Overrides the net unit rate calculated for the usage resource.</td></tr></tbody></table>
12. Specify the adjustment value.
    
    If the tier type is Percentage, the tier value is the percentage value of the discount, for example, 10%. If the tier type is Amount, the tier value is the flat amount of the discount, for example, $100.
13. To add more tier-based adjustment rates, click **Add Tier.**
14. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example To rate quantities from 0 through 10 without gaps:

- Tier 1: Lower Bound = 0, Upper Bound = 5 (evaluates quantities 0 to 4.99...)
- Tier 2: Lower Bound = 5, Upper Bound = 10 (evaluates quantities 5 to 9.99...)
- Tier 3: Lower Bound = 10, Upper Bound = (leave blank for unlimited) (evaluates quantities 10 and above)

#### See Also

- [Create Usage Resources](https://help.salesforce.com/s/articleView?id=ind.um_create_usage_resource.htm&type=5&language=en_US)