---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ced33a809ad8a155de413e9f7bd75ffde78622ed83ef4b9c4ccb578da80c0da
title: Clone Clean Room Mapped Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_clone_mapped_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_clone_mapped_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 866e17d1e6f55ea88a6be0cbb62bfefbe079e38b4513ddc39f3a8931433eb6b2
description: Clone a mapped template to reuse its data mappings as a starting point for a new template, without mapping each attribute from scratch.
products:
  - Data 360
release: "264"
---
# Clone Clean Room Mapped Templates

Clone a mapped template to reuse its data mappings as a starting point for a new template, without mapping each attribute from scratch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition (home org)</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d206037e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206037e58 ">To clone a mapped template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206037e58 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, on the Clean Rooms tab, go to **Mapped Templates**.
2. Click the mapped template that you want to clone to open it.
3. Click **Copy**.
    
    Data 360 opens a copy of the template with the same data mappings.
4. Review the mapped attributes, and change any mappings that you want to update for the new template.
5. Enter a new name for the template, and add an optional description.
6. Click **Save**.