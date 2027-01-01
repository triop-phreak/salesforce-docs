---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6064b2daf6ce055a7d85d3416e044fc5c3fb1f9422829be5543f3d9277afdde
title: Enable User Self-Deactivation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_deactivate_external_option.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_deactivate_external_option.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b7286ed7bc8c998fae44ed51af4ef5b7a8d9731e30031d974b01a779e9a9792
description: Let external Experience Cloud site and Chatter users deactivate their own accounts. The results are identical to an administrator-initiated deactivation.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Enable User Self-Deactivation

Let external Experience Cloud site and Chatter users deactivate their own accounts. The results are identical to an administrator-initiated deactivation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36726e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36726e54 ">To enable external user deactivation option:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36726e54 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Deactivation is not the same as deletion. To learn more about deactivation, refer to Salesforce documentation about deactivating users.

1. From Setup, enter User in the Quick Find box, then select **User Management Settings**.
2. Enable **User Self Deactivate**.
3. Use developer or declarative tools to provide a mechanism for users to deactivate their accounts. In Experience Cloud sites built with Aura templates, the [Customizable User Settings component](https://help.salesforce.com/s/articleView?id=experience.rss_user_settings_customizable.htm&type=5&language=en_US) gives users the option to deactivate their account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note In Experience Cloud sites using LWR or Visualforce templates, create a flow that external users can run to deactivate their own accounts without the help of an admin.

#### See Also

- [Delete Users](https://help.salesforce.com/s/articleView?id=platform.deactivating_users.htm&release=264.0.0&type=5 "While you can’t completely delete a user, you can deactivate a user’s account so they can’t log in to Salesforce.")