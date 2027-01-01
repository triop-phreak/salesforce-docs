---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d056342f66c7a454275b1b5b5c3b66a29a30f5df4c61661bd88739d970d034d
title: Grant View Access to Dataset Load History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_set_organization_wide_sharing_defaults.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_set_organization_wide_sharing_defaults.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86e92c0b8b833d3372a6285da7e5d4c684ff0eef80cbf95156cd993857933fe4
description: Set up organization-wide sharing settings for the Reference Data Load Log object so that all your users can view the dataset load history from any other user.
products:
  - Net Zero
release: "264"
---
# Grant View Access to Dataset Load History

Set up organization-wide sharing settings for the Reference Data Load Log object so that all your users can view the dataset load history from any other user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15541e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15541e72 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15541e72 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15541e72 ">To set default sharing access:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15541e72 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. In the Organization-Wide Defaults area, click **Edit**.
3. For Reference Data Load Log, select **Public Read Only** as the default internal access.
4. Save your changes.