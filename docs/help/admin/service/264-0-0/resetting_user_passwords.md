---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d3a22b843ae7f3b9763e021afb2e9fbb19ed07f44484cde0430bb4045176a91
title: Resetting Self-Service User Passwords
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/resetting_user_passwords.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.resetting_user_passwords.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 759eff4452e4ce56a198354c93e6141c928a8804c4116ef5df53af68daa70571
description: If a Self-Service user loses his or her password, you can email a new password to them.
products:
  - Service Cloud
release: "264"
---
# Resetting Self-Service User Passwords

If a Self-Service user loses his or her password, you can email a new password to them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d15089e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15089e54 ">To manage Self-Service users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15089e54 ">Edit Self-Service Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15089e54 ">To mass manage Self-Service users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15089e54 ">
              <p>Manage Self-Service Portal</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Edit Self-Service Users</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Starting with Spring '12, the Self-Service portal isn't available for new Salesforce orgs. Existing orgs continue to have access to the Self-Service portal.

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Select the users whose passwords you want to reset.
3. Click **Reset Password(s)**.
4. Click **OK**.

#### See Also

- [Manage Self-Service Users](https://help.salesforce.com/s/articleView?id=service.customize_cssusers.htm&release=264.0.0&type=5 "Manage your Self-Service user information from a single place and make changes to more than one user at a time.")