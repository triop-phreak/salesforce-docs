---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb81a4ee6bca700fdb4f2ff89e55ad87689e3725caa1a534db2cf9b5de658383
title: Remove Data Lake Objects from Data Spaces
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_remove_data_lake_objects_from_data_spaces.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_remove_data_lake_objects_from_data_spaces.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d19217d3a53972d8908de6ab075cf38f91315ea7f934afb5fd1275f597ae49d8
description: Before deleting a data lake object (DLO) from a data space, remove all the dependencies like mappings from the DLO.
products:
  - Data 360
release: "264"
---
# Remove Data Lake Objects from Data Spaces

Before deleting a data lake object (DLO) from a data space, remove all the dependencies like mappings from the DLO.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with add-on license: <strong>Data Spaces</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d203018e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d203018e69 ">To remove DLOs from data spaces</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d203018e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to the Data Spaces tab.
2. Select a data space from which you want to remove a DLO.
3. Search for the DLO and click its corresponding dropdown.
4. Select **Delete**.