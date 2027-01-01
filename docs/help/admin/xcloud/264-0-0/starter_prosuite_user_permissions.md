---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 679a82ca56c4a5c5be5fb02f1726962b17b6932f254ebabde9c17f3adb95c2bb
title: User Permissions in Salesforce Suites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/starter_prosuite_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9306e2fb59ab87ff53456678f2a41b373fa305ac52c29d4bc57649a0a83ef307
description: Take the guesswork out of user management with standard permission set groups in Salesforce Suites. Learn what permissions are granted automatically to users with the System Administrator profile so you can handle setup tasks with confidence.
products:
  - Cross Cloud
release: "264"
---
# User Permissions in Salesforce Suites

Take the guesswork out of user management with standard permission set groups in Salesforce Suites. Learn what permissions are granted automatically to users with the System Administrator profile so you can handle setup tasks with confidence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong> and <strong>Pro Suite</strong> Editions.</td></tr></tbody></table>

Users with the System Administrator profile can configure and customize applications and modify all data. They can edit user permissions in Quick Settings and Advanced Setup. In Starter and Pro Suite, they’re also automatically assigned the General Users permission set group and a Content Admin role for the default workspace in the Marketing app.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_tip.png)

Tip Standard permission set groups in Starter and Pro Suite are automatically updated as new features become available. We recommend that you assign standard permission set groups to users to ensure they have access to new features or functionality.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:28.57142857142857%">
        <col style="width:28.57142857142857%">
        <col style="width:42.857142857142854%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d4234e78">Permission Set Group Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4234e81">Where Is It Available?</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4234e84">What Does It Include?</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permission Set Group Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4234e78 ">General Users</td>

          <td data-label="Where Is It Available?" class="slds-cell-wrap" style="vertical-align:top;" headers="d4234e81 ">Free, Starter, and Pro Suites</td>

          <td data-label="What Does It Include?" class="slds-cell-wrap" style="vertical-align:top;" headers="d4234e84 ">
            <p>Standard permission sets that grant access to the Sales, Service, Marketing,
              and Commerce apps and tasks in Starter and Pro Suites. The permissions in the
              Marketing Users and Commerce Users permission set groups are included.</p>
            <p>This is
              the only non-admin user profile available for Free Suite users.</p>
            <p style="margin-bottom:0;">In Pro Suite,
              this user profile also gives users access to use live chat and macros.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Permission Set Group Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4234e78 ">Marketing Users</td>

          <td data-label="Where Is It Available?" class="slds-cell-wrap" style="vertical-align:top;" headers="d4234e81 ">Pro Suite</td>

          <td data-label="What Does It Include?" class="slds-cell-wrap" style="vertical-align:top;" headers="d4234e84 ">Standard permission sets that give users access to the Marketing app and permissions to
            create campaigns. This includes the Marketing Manager permission set also available in
            Marketing Cloud Growth edition.</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set Group Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4234e78 ">Sales Users</td>

          <td data-label="Where Is It Available?" class="slds-cell-wrap" style="vertical-align:top;" headers="d4234e81 ">Pro Suite</td>

          <td data-label="What Does It Include?" class="slds-cell-wrap" style="vertical-align:top;" headers="d4234e84 ">Standard permission sets that give users access to the Sales app and common sales
            tasks.</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set Group Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4234e78 ">Service Users</td>

          <td data-label="Where Is It Available?" class="slds-cell-wrap" style="vertical-align:top;" headers="d4234e81 ">Pro Suite</td>

          <td data-label="What Does It Include?" class="slds-cell-wrap" style="vertical-align:top;" headers="d4234e84 ">Standard permission sets that give users access to the Service app, Service Console,
            and additional service tasks such as managing Knowledge articles and macros.</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set Group Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4234e78 ">Commerce Users</td>

          <td data-label="Where Is It Available?" class="slds-cell-wrap" style="vertical-align:top;" headers="d4234e81 ">Pro Suite</td>

          <td data-label="What Does It Include?" class="slds-cell-wrap" style="vertical-align:top;" headers="d4234e84 ">Standard permission sets that give users access to the Commerce app and additional
            tasks like administering Salesforce Payments.</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set Group Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4234e78 ">Commerce Shopper</td>

          <td data-label="Where Is It Available?" class="slds-cell-wrap" style="vertical-align:top;" headers="d4234e81 ">Pro Suite</td>

          <td data-label="What Does It Include?" class="slds-cell-wrap" style="vertical-align:top;" headers="d4234e84 ">Standard permission sets that give your customers access to shop in your online store
            and save their payment methods.</td>

        </tr>
      </tbody>
    </table>