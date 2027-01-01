---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 780128af573ee3bca4d33eec6450a560bf43cc75bdd495146c38d5b70e3ea012
title: Create Data 360 Users and Assign Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_setup_walkthrough.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64ea7fbe212495f8df865cc5424789e06d881cb367bd7be986a57a3a7f5a2e5e
description: Create users and provide access to Data Cloud features like identity resolution, transforms, and calculated insights.
products:
  - Data 360
release: "264"
---
# Create Data 360 Users and Assign Permissions

Create users and provide access to Data Cloud features like identity resolution, transforms, and calculated insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d180879e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180879e66 ">To access Data Cloud Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180879e66 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud
                Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to **Data Cloud Setup**.
2. Under User Management, click **Users**.
3. Add new users or edit an existing user.
4. Select a user and click **Permission Set Assignments**.
5. Click **Edit Assignments**.
6. Select the appropriate Data Cloud permission set and click **Add**.
7. Click **Save**.

Repeat these steps for all users needing access to Data Cloud features.

- **[Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&release=264.0.0&type=5)**  
    A permission set defines the level of access and visibility that Salesforce users have to data and features in Data 360. Depending on your license, there are several standard permission sets provided for Data 360. The Salesforce admin assigns permission sets to users. We don’t recommend creating a custom permission set for Data 360 access, however you can combine the permissions sets with other Salesforce permission sets.
- **[Custom Permission Sets in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions_custom.htm&release=264.0.0&type=5)**  
    To create a Data Cloud custom permission set, we recommend cloning an existing standard Data Cloud permission set. Some Data Cloud features can’t be accessed with permission sets created from scratch.
- **[Migrate Data Cloud Permission Sets using User Access Policies](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_perm_set_migration.htm&release=264.0.0&type=5)**  
    Learn how to use user access policies to grant updated Data Cloud permission sets to groups of users based on criteria you set.
- **[Manage Data Cloud Data Access Levels for Salesforce Users](https://help.salesforce.com/s/articleView?id=data.c360_a_data_access_levels_setting.htm&release=264.0.0&type=5)**  
    You can configure permission sets to grant Salesforce users view access to related list enrichments or other SOQL queries to Data Cloud data without granting access to Data Cloud or permission to view Data Cloud in other contexts.