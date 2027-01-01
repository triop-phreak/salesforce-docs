---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55127e73c95861d7afeb6902808daee76fb0d91b9fed6b2324f4b566f779a4af
title: Migrate Users from a Customer Data Platform License to a Data Cloud License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_license_update_perm_set_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_license_update_perm_set_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce28d7ff288613ba3f5a6f669d72e3854dc8d53e81cb3043dc46a54d7985ec0a
description: When you add a Data Cloud license to an org that was previously operating Data 360 under a Customer Data Platform license, the permission sets granted by the Customer Data Platform license no longer grants access to Data 360. To provide users continued access to Data 360, you must assign the permission sets associated with the Data Cloud license to your users.
products:
  - Data 360
release: "264"
---
# Migrate Users from a Customer Data Platform License to a Data Cloud License

When you add a Data Cloud license to an org that was previously operating Data 360 under a Customer Data Platform license, the permission sets granted by the Customer Data Platform license no longer grants access to Data 360. To provide users continued access to Data 360, you must assign the permission sets associated with the Data Cloud license to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d139311e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139311e67 ">To assign permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139311e67 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>
          </tr>
        </tbody>
      </table>

1. Identify which Data Cloud permission sets are associated with the Data Cloud license.
2. Optionally, customize the standard permission sets granted by the Data Cloud license or create custom permission sets from them.
3. Assign the permission sets granted by the Data Cloud license to users.
    
    To automate the process, use [User Access Policies](https://help.salesforce.com/s/articleView?language=en_US&id=sf.perm_manual_user_access_policies.htm&type=5) to migrate permission sets for groups of users.
4. Remove the permission sets granted by the Customer Data Platform license.
    
    To automate the process, use [User Access Policies](https://help.salesforce.com/s/articleView?language=en_US&id=sf.perm_manual_user_access_policies.htm&type=5) to migrate permission sets for groups of users.