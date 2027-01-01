---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e5ee9b07857cd864ae4f464175b6816fce641d86c34d96495ae864e3554d4c4
title: Set Up Advanced Price Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_advanced_price_log_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_advanced_price_log_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b079bff2874d3adc8ff5dc52960bbc1832336131350293e9d7c97a24710b81c
description: Capture input values and exception details for complex pricing elements. Use this diagnostic data to identify and fix performance issues.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Advanced Price Logs

Capture input values and exception details for complex pricing elements. Use this diagnostic data to identify and fix performance issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition_rca_only"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100660e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100660e79 ">To turn on advanced price logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100660e79 ">Salesforce Pricing Admin</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important We strongly recommend that you enable advanced logging only during active troubleshooting, and turn it off immediately after debugging is complete to maintain optimal system speed and prevent other system issues.

1. From Setup, in the Quick Find box, enter Salesforce Pricing, and then select **Salesforce Pricing Setup**.
2. Turn on Activate Price Waterfall for API Responses and Price Waterfall Persistence.
3. From Setup, in the Quick Find box, enter Salesforce Pricing, and then select **Advanced Price Log Settings**.
4. Turn on advanced logs for the elements that you want to debug, such as Attribute-Based Pricing Element, Derived Pricing Element, Price Propagation Element, and Pricing Promotion Element.
5. To view the logs, use the [Pricing Waterfall](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_pricing_waterfall_fetch.htm)API.