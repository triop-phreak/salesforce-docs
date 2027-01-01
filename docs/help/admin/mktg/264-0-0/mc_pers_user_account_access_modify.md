---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 702ad49ec33b72f6d9f32a13ed2332175311e0beb947e175a257d601b2170c08
title: Modify User Account Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_user_account_access_modify.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_user_account_access_modify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fc1a120d5731ac06cab7c2b8938d7adc17af8bc15c6ed1c9aaf7c7d9b5c41a1
description: Though you can’t delete a user from Marketing Cloud Personalization after their account is created, you can refine user access to Marketing Cloud Personalization at any time. By disabling account administrator permissions and removing any roles for individual datasets, you can effectively remove access to the Marketing Cloud Personalization app for that user.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Modify User Account Access

Though you can’t delete a user from Marketing Cloud Personalization after their account is created, you can refine user access to Marketing Cloud Personalization at any time. By disabling account administrator permissions and removing any roles for individual datasets, you can effectively remove access to the Marketing Cloud Personalization app for that user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54474e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54474e38 ">To remove or alter Personalization permissions for user
              accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54474e38 ">Administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. From the main navigation, select **Security** | **Manage Users**.
2. Select the user from the list.
    
    To search for a user, enter the partial ID, name, or email address.
3. Select **Edit User**.
4. Deselect account permissions, for example **Account Administrator**.
5. (Optional) Select or remove any roles for individual datasets.
    
    Roles include Editor With Export, Campaign Approver, Editor, Campaign Author, and Viewer.
6. Click **OK**.

#### See Also

- [Disable a Marketing Cloud Engagement User](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_disable_a_user.htm&language=en_US)