---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 805fd3a63b726a249e0919fec11158fbdb3ebfd2af0c82bcca747044b98d940d
title: Create an Integration User for Tariff Comparison
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_create_an_integration_user_for_tariff_comparison.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_create_an_integration_user_for_tariff_comparison.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 924745df8aa2f3b415ed81f7d608e24cafb42d40992055a8f22a41896600726c
description: Create a dedicated, API-only user so that external systems and automated processes can call the Tariff Comparison APIs. This task is required only when you use an integration user.
products:
  - Energy and Utilities
release: "264"
---
# Create an Integration User for Tariff Comparison

Create a dedicated, API-only user so that external systems and automated processes can call the Tariff Comparison APIs. This task is required only when you use an integration user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d91933e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91933e72 ">To create integration users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91933e72 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and select **Users**.
2. Click **New User**.
3. Enter the user details.
4. Select **Salesforce Integration** for user license.
5. Select **Salesforce API Only System Integrations** for profile.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note This is the standard minimal-access profile that comes with the integration license.
6. Save your changes.