---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0f033cca559cda5768212a5fcd016340c8dc2f09cd67688a4b2b7b17076e9aa
title: Use Parameters in Calculated Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_param_use_in_calc_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_param_use_in_calc_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 823612b86617e90ef6afa8149f63c649bfd7ae48b685ee77100463989904534d
description: You can use parameters within the formula field when creating and editing calculated fields. You can either insert the parameter or when creating the formula use auto-suggestion. The formula automatically includes parameters when suggesting fields.
products:
  - Data 360
release: "264"
---
# Use Parameters in Calculated Fields

You can use parameters within the formula field when creating and editing calculated fields. You can either insert the parameter or when creating the formula use auto-suggestion. The formula automatically includes parameters when suggesting fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d22630e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22630e63 ">To use a parameter in a calculated field:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22630e63 ">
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
2. On the Model tab, expand **Calculated Fields**.
3. Create or edit a calculated field.
4. Go to the Formula section.
5. From the left-hand menu select a parameter under Parameters and then click **Insert**.
    
    ![Insert parameters to formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Parameter_Calc_Field.png)
6. Validate the formula and then click **Save**.

#### See Also

- [_Salesforce Help_: Build a Formula in a Calculated Field](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_calc_fields_formula.htm&release=264.0.0&type=5 "A formula tells the Tableau Semantics Query Generator how to calculate the fields when running queries. You can add logic on how to calculate raw data within the dimension or measure.")