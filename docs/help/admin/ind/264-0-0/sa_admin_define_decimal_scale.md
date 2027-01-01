---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ba094fda52eb285e360dfa8524039e01f2e2271cbffc1c320a595afd9cd0aa2
title: Set Up Decimal Metrics for Sales Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_admin_define_decimal_scale.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_admin_define_decimal_scale.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1d8c5202b155c54dd8795ca95678f31dd622476545e32da9d057c183b432c59
description: Specify the default number of decimal places for quantity metrics for all sales agreements in your Salesforce org. All quantity metric fields in the Sales Agreements table reflect the number of decimal places specified as the decimal scale. You can order the precise quantity of products you want using decimal values.
products:
  - Manufacturing
release: "264"
---
# Set Up Decimal Metrics for Sales Agreements

Specify the default number of decimal places for quantity metrics for all sales agreements in your Salesforce org. All quantity metric fields in the Sales Agreements table reflect the number of decimal places specified as the decimal scale. You can order the precise quantity of products you want using decimal values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17556e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17556e76 ">To define decimal values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17556e76 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

When you add a product to the Sales Agreement Products, you can enable the **Quantity in Decimals** checkbox to add quantity metrics with a decimal value. If this checkbox is not selected, you can only add quantity metrics with an integer value.

If you use the revenue management features for Sales Agreements, then you can specify quantities with decimals in the product configurator when they add products with attributes to sales agreements.

You can override the default setting to increase or decrease the number of decimal places supported for specific sales agreements. To enable users to change the decimal scale for a specific sales agreement, add the Decimal Scale field to the sales agreement page layout.

Integer Fields with their Corresponding Decimal Fields  
| Integer Fields | Decimal Fields |
| --- | --- |
| Initial Planned Quantity | Initial Planned Quantity Value |
| Total Planned Quantity | Total Planned Quantity Value |
| Total Actual Quantity | Total Actual Quantity Value |
| Total Forecasted Quantity | Total Forecasted Quantity Value |
| Total Proposed Planned Quantity | Total Proposed Planned Quantity Value |

1. In Setup, in the Quick Find box, enter Manufacturing, and then select **Sales Agreements**.
2. On the Sales Agreement Setup page, in the Default Decimal Scale section, select a default decimal scale value between 0 and 6. The default value is 2.
    
    All sales agreements inherit the decimal scale at the time of their creation. If you change the decimal scale option, the change applies only to the sales agreements created after that point. For example, if the default decimal scale is set at 3, it applies to sales agreements created after that point. If the decimal scale is changed to 4, only the sales agreements created after that point reflect this updated value.
3. To use decimal fields, add the decimal fields to the page layouts for sales agreement, sales agreement product, and sales agreement product schedule.
    
    For details, see [Page Layouts for Sales Agreement Foundations](https://help.salesforce.com/s/articleView?id=ind.sa_admin_pagelay_task.htm&type=5&language=en_US).
4. Ensure you add the decimal fields to the multi-line layouts for the existing sales agreement product.
    
    You can also perform a mass update for specific products in a sales agreement to increase or decrease decimal quantities. For details, see [Multi-Line Layouts for Sales Agreement Products](https://help.salesforce.com/s/articleView?id=ind.mfg_admin_multiline_layout_task.htm&type=5&language=en_US).