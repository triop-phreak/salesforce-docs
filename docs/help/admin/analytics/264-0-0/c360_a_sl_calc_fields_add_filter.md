---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 984398c8aa3a215cc78b7f310894a2b5167c3a5aa04ba674796ebba6f0b1eb94
title: Add Filters to a Calculated Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_calc_fields_add_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_calc_fields_add_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 547402d97743c0397e12868b0bbcbeac2283b2a4c88ec6c3f1dca68254200925
description: Filters let you choose which data can be in the formula expression. Filters help you increase the accuracy of your measures.
products:
  - Data 360
release: "264"
---
# Add Filters to a Calculated Field

Filters let you choose which data can be in the formula expression. Filters help you increase the accuracy of your measures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d22886e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22886e63 ">To add a filter to a field:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22886e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
              <p>AND</p>
              <p style="margin-bottom:0;">Semantic Models object</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, on the Semantic Layer tab, select a data model.
2. Open the **New Calculated Field** window or **Edit Calculated Field** window:
    1. From the **New** dropdown, select **Calculated Field**. Or,
    2. Select a calculated field in the left pane.
3. In the calculated field window, click **Filters**. The **Add Filter** window appears.
    
    ![The Add FIlter window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Calc_Field_Add_Filter.png)
4. Select a field.
5. Select an operator. For more information, see [Add Filters to a Calculated Field](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_calc_fields_add_filter.htm&release=264.0.0&type=5 "Filters let you choose which data can be in the formula expression. Filters help you increase the accuracy of your measures.").
6. Enter a value.
7. To add more filters, click **Add Condition**.
    
    1. If you have more than one filter, you can modify the logical expression that defines how the filter conditions are combined.
    2. Click the pencil icon under Add Filter Logic and enter an expression. Use numbers, parentheses, AND, OR, and NOT
    3. Click **Apply**.
    
    ![Defining how and when the filter conditions are applied in Add Filter Logic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Calc_Field_Add_Filter_Logic.png)
8. Click **Save** for the filter.
9. Click **Save** for the calculated field.

Examples:

- 1 AND NOT 2
- (1 OR 2) AND 3
- ((1 AND 2) OR (3 AND 4))
- (1 OR (NOT 2)) AND (3 OR 4)