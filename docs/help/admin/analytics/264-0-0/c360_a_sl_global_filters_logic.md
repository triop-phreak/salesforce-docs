---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09586d62684e8a7f5885063cfdce2e81b28319bbce3bf30652bdb5d9cf5ec48d
title: Combine Multiple Global Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_global_filters_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_global_filters_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a0e2b2ce7e0ada9158c293efdb869f18b5aaef1412321624c8a5badc5c6ab32
description: If you want to use more than one global filter, configure the relationship between them to control how they work together.
products:
  - Data 360
release: "264"
---
# Combine Multiple Global Filters

If you want to use more than one global filter, configure the relationship between them to control how they work together.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d15153e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15153e63 ">To manage filter logic:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15153e63 ">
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
2. On the **Model Filters** tab, add the global filters that you want to include.
3. Click the pencil icon next to the filter logic.
4. Modify the filter logic to specify how the filters work together.
    - **AND** restricts data further. For example, "Region is West AND Product is Trucks" shows only truck sales in the West.
    - **OR** expands data coverage. For example, "Region is West OR Region is North" shows all sales from both regions.
5. Click **Apply**.