---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b315bb62d40ecc1fdd7fe1b7f3a2fbfeb446c46832d447dbf6846252ee38aadc
title: Create Attribute Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_asset_attrib_create_def.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib_create_def.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09cb8a7aaf7eab31063333a4e333ff8f5db9a8b1d4ffc2e198e8c608fbb2fe1f
description: Define the value and data type of an attribute definition before you add it to an asset attribute.
products:
  - Field Service
release: "264"
---
# Create Attribute Definitions

Define the value and data type of an attribute definition before you add it to an asset attribute.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14484e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14484e69 ">To create attribute definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14484e69 ">Create on Attribute Definition</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14484e69 ">To view attribute definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14484e69 ">Read on Attribute Definition</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14484e69 ">To edit attribute definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14484e69 ">Update on Attribute Definition</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14484e69 ">To delete asset attributes: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14484e69 ">Delete on Attribute Definition</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Attribute Definitions**.
2. Click **New** and enter a name, a label, and a developer name.
3. Select the data type. If you select the picklist data type, select an attribute picklist. If you select the number data type, select a unit of measure.
4. To show the associated asset attributes in the asset record’s related list, select **Active**.
5. Set a default value for asset attributes that use this attribute definition.
6. If values for asset attributes using this attribute definition are required, select **Required**.
7. Enter a description and a source system ID.
8. Save the attribute definition. After you add asset attributes to an attribute definition, you can’t change the data type or the picklist for a picklist data type.