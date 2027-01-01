---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f0cd8231e80d29883835f60fa3b51ec17806a15a7fc67c5f289f97b8e7a8201
title: Update an Emissions Factor Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_reload_dataset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_reload_dataset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ceb8580991a3fd804e7da4b9b3980ec3bff64813905c7e9620badfeafd374c53
description: Update your existing reference dataset to a new version. This process overwrites data in fields in existing emissions factors for the selected dataset. If you don’t want these records updated, lock the reference data record. It’s recommended to enable history tracking for emissions factors.
products:
  - Net Zero
release: "264"
---
# Update an Emissions Factor Dataset

Update your existing reference dataset to a new version. This process overwrites data in fields in existing emissions factors for the selected dataset. If you don’t want these records updated, lock the reference data record. It’s recommended to enable history tracking for emissions factors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3938e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3938e72 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3938e72 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3938e72 ">To upload emissions factors datasets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3938e72 ">Manage Load Reference Data</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Load Reference Data, and then select **Load Reference Data**.
2. Expand the dataset that has an update available.
3. Click **Load Dataset** and then confirm the upload.