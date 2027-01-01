---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 071a0a72e038f8474a5fb9abc766639b500d0a68d5b2ed1aeafb5dc58ebc5ffa
title: Configure Price Tracking History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_set_price_history_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_set_price_history_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d57dd12e061595d1f544cd771eeab19590ecf43a5c2ec39cd0e3b61b3962b672
description: Track the minimum and maximum prices of a product over a period to help your users make well-informed buying decisions.
products:
  - Revenue Cloud
release: "264"
---
# Configure Price Tracking History

Track the minimum and maximum prices of a product over a period to help your users make well-informed buying decisions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d170139e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170139e79 ">To turn on price tracking history:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170139e79 ">Salesforce Pricing Admin</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Avoid frequent changes to this setting, as it resets the daily jobs calculating price history. Altering the duration can negatively impact price history and product price calculations.

1. From Setup, in the Quick Find box, enter Salesforce Pricing, and then select **Salesforce Pricing Setup**.
2. Select the options to enable minimum and maximum price.
3. Select your duration in days.
    
    You can track a product's price for a maximum of 30 days, with a default of 7.