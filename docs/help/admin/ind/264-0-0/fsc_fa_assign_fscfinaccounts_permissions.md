---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 096b354d32a4043b0d9ce67c3c3144e16895e5d6dca42e37468e6f8a484d4bf0
title: Assign a Permission Set License to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_fa_assign_fscfinaccounts_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_fa_assign_fscfinaccounts_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f862e113f3c954348fb1b3f2502ed9562b0c09867deae880f7519c92f1648d3b
description: To give your users access to the FSCFinancialAccountsSummary component, assign them the necessary permission set licenses.
products:
  - Financial Services
release: "264"
---
# Assign a Permission Set License to Users

To give your users access to the FSCFinancialAccountsSummary component, assign them the necessary permission set licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d262516e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d262516e69 ">To assign permission set licenses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d262516e69 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Make sure that one of these permission set licenses is assigned to the users:
    
    - Financial Services Cloud Extension
    - Financial Services Cloud Foundations
    - FSC Sales
    - FSC Service
3. If a permission set isn't assigned, in the Permission Set Assignments related list:
    1. Click **Edit Assignments**.
    2. Add the permission set to Enabled Permission Sets.
    3. Save your changes.

#### See Also

- [_OmniStudio_ : OmniStudio Release Summary for Installation and Upgrade](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_release_summary_for_installation_and_upgrade.htm&type=5&language=en_US)