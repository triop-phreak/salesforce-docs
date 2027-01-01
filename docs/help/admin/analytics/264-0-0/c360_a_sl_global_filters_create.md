---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20664718d3208523ffbbb2b66a7d0def274bac1e089e4c4492fcc9917d79593a
title: Create a Global Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_global_filters_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_global_filters_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0624e3df7a83c3eca3f8032f341e32dbb762f053d805926232038881faf8ae2
description: Create a global filter in your semantic model to get a focused view of your data. The semantic model applies the global filter before any other filters that are manually added.
products:
  - Data 360
release: "264"
---
# Create a Global Filter

Create a global filter in your semantic model to get a focused view of your data. The semantic model applies the global filter before any other filters that are manually added.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d5601e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5601e63 ">To create a global filter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5601e63 ">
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
2. On the **Model Filters** tab, click **Add Filter**, and search for the field to filter.
    
    ![SL Global Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/sl_global_filters_create.png)
3. Select the operator and the values.
4. Click **Apply**.