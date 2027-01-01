---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80808abeb6b7fddbd3cd81bda20deaa570263ea3fb6e526f087a87e4d5c86251
title: Create Asset Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_asset_attrib_create_attrib.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib_create_attrib.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 468423f6118f671dcee54a8538cf0fbe6a0206e7abcdb10ba8d3bd99f7951578
description: Create an asset attribute by associating it with an attribute definition on the asset record.
products:
  - Field Service
release: "264"
---
# Create Asset Attributes

Create an asset attribute by associating it with an attribute definition on the asset record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62337e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62337e69 ">To create asset attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62337e69 ">Create on Asset</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62337e69 ">To view asset attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62337e69 ">View on Asset</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62337e69 ">To edit asset attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62337e69 ">Edit on Asset</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62337e69 ">To delete asset attributes: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62337e69 ">Delete on Asset</td>

          </tr>
        </tbody>
      </table>

Create asset attributes only for active attribute definitions. If an attribute definition is deactivated, all asset attributes associated with it become unavailable.

1. From the App Launcher, find and select **Assets**.
2. Click the relevant asset record and open the Related tab.
3. Click **New**.
4. Select an attribute definition. Only active attribute definitions are shown.
5. Enter a value for the asset attribute. The asset attribute value is required if designated as Required in the attribute definition you selected. Otherwise, if you don’t enter a value, the attribute definition’s default value is used. If the attribute definition is of type picklist, the Display Value field of Attribute Picklist Value is used when displaying picklist values.
6. Save the asset attribute.