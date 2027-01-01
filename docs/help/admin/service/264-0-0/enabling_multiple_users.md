---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6099ff26eb5afd49e7c77a685206d1d020060729a0e7384868c92ce1372591b1
title: Enable Multiple Self-Service Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/enabling_multiple_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.enabling_multiple_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd21393a7394ba32a2ba6c82db04cdc0adcd73aff0cd40e639783c480f3e58b2
description: You can perform mass actions for Self-Service user management such as enabling Self-Service access for many contacts at once.
products:
  - Service Cloud
release: "264"
---
# Enable Multiple Self-Service Users

You can perform mass actions for Self-Service user management such as enabling Self-Service access for many contacts at once.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d25271e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25271e54 ">To manage Self-Service users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25271e54 ">Manage Customer Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25271e54 ">To mass manage Self-Service users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25271e54 ">
              <p>Manage Self-Service Portal</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Manage Customer Users</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Starting with Spring ’12, the Self-Service portal isn’t available for new Salesforce orgs. Existing orgs continue to have access to the Self-Service portal.

Each contact must have an email address and must be associated with an account to be a Self-Service user.

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Click **Enable New User(s)**.
3. Enter search criteria to compile a list of the contacts you want to enable and click **Search**.
4. Select the contacts you want to enable and click **Next**.
5. Modify Self-Service user information as necessary.
6. Select the Super User checkbox to enable the contact as a Self-Service super user who can view case information, add comments, and upload attachments for all cases submitted by anyone in his or her company.
7. Click **Save**.

#### See Also

- [Manage Self-Service Users](https://help.salesforce.com/s/articleView?id=service.customize_cssusers.htm&release=264.0.0&type=5 "Manage your Self-Service user information from a single place and make changes to more than one user at a time.")