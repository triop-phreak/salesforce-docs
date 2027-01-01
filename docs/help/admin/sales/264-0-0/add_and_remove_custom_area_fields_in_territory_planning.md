---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81f016fbda062e718242a2bef0279e4af8761256545a9fe6a6dccf8beb5a0c80
title: Add and Remove Custom Area Fields in Territory Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/add_and_remove_custom_area_fields_in_territory_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.add_and_remove_custom_area_fields_in_territory_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13c5ec46d45dbb7bd1f67de9692e5c119a4452d93e4ba478e7920d7a2df36c6d
description: Select up to 20 Territory Planning Area fields for an alignment. Remove a field from the alignment when you no longer need it.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Add and Remove Custom Area Fields in Territory Planning

Select up to 20 Territory Planning Area fields for an alignment. Remove a field from the alignment when you no longer need it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Sales Planning add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d8350e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8350e67 ">To add and remove custom area fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8350e67 ">
              <p>Sales Planning Ops Analyst permission set</p>
              <p>AND</p>
              <p>Query for Datapipelines User for Sales Planning permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">SF Maps Territory Planning for Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

You import custom area fields from the Territory Planning Area object. Before you add fields, review [Considerations for Custom Area Fields in Territory Planning](https://help.salesforce.com/s/articleView?id=sales.territory_planning_custom_area_fields_considerations.htm&release=264.0.0&type=5 "Review required fields, access, deleted fields, and cloning before you add custom area fields to an alignment."). For field types, editing behavior, and publish behavior, see [How Custom Area Fields Work in Territory Planning Alignments](https://help.salesforce.com/s/articleView?id=sales.how_custom_area_fields_work_in_territory_planning_alignments.htm&release=264.0.0&type=5 "Custom Territory Planning Area fields become area attributes in an alignment. Planners view, edit, publish, and clone them with other area data.").

1. Open an alignment.
2. Go to **Configure** | **Attributes**.
3. In **Area Attributes**, select the Territory Planning Area fields to import.
    
    Import up to 20 fields. System, OOTB, and custom Territory Planning fields aren't available.
    
    Territory Planning shows an error for a duplicate selection. If a CSV import already added the field, Territory Planning rejects the selection.
4. Save your changes.
    
    The fields appear in the legend and in the area editor. Territory Planning imports existing values on area records in the alignment.
5. To remove an imported field later, open **Area Attributes**, remove the field, and save your changes.
    
    Remove any imported field from the alignment.