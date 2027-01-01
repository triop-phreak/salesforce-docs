---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7851242948cdd6e58fde666d03d4d34590d68642e7469061f187df92b1ce567e
title: Update the Connected App Configuration for Object Mapping Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_object_hierarchy_mapping_update_callback_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_object_hierarchy_mapping_update_callback_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a497eebc4060908fbc45a5eabd229cea642f0bc36ce6e1c538a7f661e8db1985
description: Update the connected app configuration with the Callback URL from the authentication provider.
products:
  - Manufacturing
release: "264"
---
# Update the Connected App Configuration for Object Mapping Hierarchy

Update the connected app configuration with the Callback URL from the authentication provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50785e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50785e66 ">To read, create, update, or delete connected apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50785e66 ">
              <p>Customize Application AND either </p>
              <p style="margin-bottom:0;">Modify All Data OR Manage Connected
                Apps</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Apps, and then select **App Manager**.
2. Click **Edit** in the quick action menu next to ApexMDAPIApp.
3. Update the Callback URL with the URL that you copied from the Auth Provider.
4. Remove the path `services/authcallback/ApexMDAPIAuth` from the URL.
5. Click **Save**.