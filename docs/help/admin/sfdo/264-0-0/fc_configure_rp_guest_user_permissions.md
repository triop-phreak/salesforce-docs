---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c925d4bdfc55a0113dbff8e5ae7979cb46161e7c2757acf0c0d8c69f7899e6b5
title: Configure Guest User Permissions on the Reviewer Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fc_configure_rp_guest_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_guest_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab356a0d244e9d60bb5adf6b14b4e431133383fadbf8142d63e7c7527311eea2
description: Make sure your guest users, such as reviewers who do not have a login to your Reviewer Portal, and System Administrators have access they need to standard and custom objects and fields.
products:
  - Nonprofit
release: "264"
---
# Configure Guest User Permissions on the Reviewer Portal

Make sure your guest users, such as reviewers who do not have a login to your Reviewer Portal, and System Administrators have access they need to standard and custom objects and fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Salesforce is retiring foundationConnect. As part of this product retirement, the ability to renew subscriptions to this product will end on January 31, 2025, and the product will be deactivated on January 31, 2026. Grantmaking is available as a new product option. Learn more in [Grantmaking](https://www.salesforce.org/products/grantmaking/) and contact your Account Executive with any questions.

Make sure your guest users, such as reviewers who do not have a login to your Reviewer Portal, and System Administrators have access they need to standard and custom objects and fields.

Configure the Reviewer Portal guest user object and field permissions by editing the guest user profile. Here's how to configure permissions using the enhanced profile user interface.

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/resources-product/images/setup.png), then click **Setup**.
2. Enter All Communities in the Quick Find Box, then click **All Communities**.
3. Click the Workspaces link to your Reviewer Portal.
4. Click **Administration**.
5. Click **Pages**.
6. Click **Go to Force.com** under Advanced Customizations. A new tab will automatically switch you to Salesforce Classic.
7. Click **Public Access Settings** to open the Reviewer Portal Profile page.
8. To configure an object's permissions, click **Edit** then scroll down to the object to specify the minimum object permissions.
9. Click **Save**.
10. To configure field-level security, scroll down to Field-Level Security and click **View** on the object you want to configure.
11. Click **Edit**.
12. Specify the minimum field-level security permissions, then click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note These tables document the minimum object and field access recommended for core foundationConnect functionality to work on the Reviewer Portal. Without these permissions in place, your users may experience errors. If an object or field isn't listed — and many standard Salesforce items are not — it means that either:

- foundationConnect doesn't have a dependency on it. Your organization can decide whether it wants to customize that setting, or
- It's a default, out-of-the-box setting that can't be changed

In addition to these permissions, any field added to a field set requires additional permissions.

- **[Account (Organization) Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Account (Organization) object in foundationConnect.
- **[Community Configuration Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Community Configuration object in foundationConnect.
- **[Contact Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Contact object in foundationConnect.
- **[CustomHTML Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the CustomHTML object in foundationConnect.
- **[Document Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Document object in foundationConnect.
- **[Portal User Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Portal User object in foundationConnect.
- **[Task Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Task object in foundationConnect.
- **[User Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the User object in foundationConnect.

## Account (Organization) Permissions

Review the minimum required access for the Account (Organization) object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e287">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e293">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e287 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e293 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e287 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e293 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e287 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e293 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e287 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e293 ">

                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e382">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e388">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e394">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e400">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e382 ">EIN</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e388 ">FGM_Base__EIN__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e394 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e400 ">√</td>

              </tr>
            </tbody>
          </table>

## Community Configuration Permissions

Review the minimum required access for the Community Configuration object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e469">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e475">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e469 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e475 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e469 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e475 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e469 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e475 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e469 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e475 ">

                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e561">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e567">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e573">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e579">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e561 ">JsonData</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e567 ">FGM_Portal__JsonData__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e573 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e579 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Contact Permissions

Review the minimum required access for the Contact object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e648">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e654">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e648 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e654 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e648 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e654 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e648 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e654 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e648 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e654 ">

                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e740">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e746">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e752">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e758">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e740 ">Account (Organization) Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e746 ">AccountId</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e752 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e758 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e740 ">Email</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e746 ">Email</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e752 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e758 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e740 ">Username</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e746 ">FGM_Portal__Username__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e752 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e758 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## CustomHTML Permissions

Review the minimum required access for the CustomHTML object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e854">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e860">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e854 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e860 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e854 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e860 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e854 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e860 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e854 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e860 ">

                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e946">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e952">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e958">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e964">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e946 ">Description</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e952 ">FGM_Portal__RichDescription__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e958 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e964 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e946 ">Language</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e952 ">FGM_Portal__Language__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e958 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e964 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Document Permissions

Review the minimum required access for the Document object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1047">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1053">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1047 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1053 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1047 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1053 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1047 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1053 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1047 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1053 ">

                </td>

              </tr>
            </tbody>
          </table>

## Portal User Permissions

Review the minimum required access for the Portal User object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1157">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1163">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1157 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1163 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1157 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1163 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1157 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1163 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1157 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1163 ">

                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1255">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1261">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1267">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1273">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Account</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__Account__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Active</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__IsActive__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Approval Status</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__Approval_Status__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">City</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__City__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Confirmation Code</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__Confirmation_Code__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Confirmation Date</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__Confirmation_Date__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Contact</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__Contact__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Country</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__Country__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Default Time Zone</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__Default_Time_Zone__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Domain</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__Domain__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">EIN</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__EIN__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">
                  <p style="margin-bottom:0;">Email</p>
                </td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">
                  <p style="margin-bottom:0;">FGM_Portal__Email__c</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 "> √</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">First Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__FirstName__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Is Created By Opportunity Team Member</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__IsCreatedByOpportunityTeamMember__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Last Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__LastName__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Organization Legal Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__Organization_Legal_Name__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Portal Account</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__Portal_Account__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Portal Language</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__Portal_Language__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Profile Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__ProfileType__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">Return URL</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__Return_URL__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">State</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__State__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1255 ">User Profile</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1261 ">FGM_Portal__User_Profile__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1267 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1273 ">√</td>

              </tr>
            </tbody>
          </table>

## Task Permissions

Review the minimum required access for the Task object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1670">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1676">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1670 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1676 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1670 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1676 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1670 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1676 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1670 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1676 ">

                </td>

              </tr>
            </tbody>
          </table>

## User Permissions

Review the minimum required access for the User object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1780">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1786">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1780 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1786 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1780 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1786 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1780 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1786 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1780 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1786 ">

                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1869">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1875">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1881">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1146e1887">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1869 ">Profile Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1875 ">FGM_Portal__ProfileType__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1881 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1887 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1869 ">Return URL</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1875 ">FGM_Portal__Return_URL__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1881 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1887 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1869 ">User Profile</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1875 ">FGM_Portal__UserProfile__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1881 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d1146e1887 ">√</td>

              </tr>
            </tbody>
          </table>