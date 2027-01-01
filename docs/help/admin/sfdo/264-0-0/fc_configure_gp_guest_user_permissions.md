---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7470203a0f6f609c33de8ecab163e788a684827ce5cc2791463ced0d302082fa
title: Configure Guest User Permissions on the Grantee Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fc_configure_gp_guest_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 518e2cc3e506845969ebd0ef7c93dbe632cd95326269eaac8f7d4fa166d0ffc1
description: Make sure your guest users, such as grantseekers who do not have a login to your Grantee Portal, and System Administrators have access they need to standard and custom objects and fields.
products:
  - Nonprofit
release: "264"
---
# Configure Guest User Permissions on the Grantee Portal

Make sure your guest users, such as grantseekers who do not have a login to your Grantee Portal, and System Administrators have access they need to standard and custom objects and fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Salesforce is retiring foundationConnect. As part of this product retirement, the ability to renew subscriptions to this product will end on January 31, 2025, and the product will be deactivated on January 31, 2026. Grantmaking is available as a new product option. Learn more in [Grantmaking](https://www.salesforce.org/products/grantmaking/) and contact your Account Executive with any questions.

Configure the Grantee Portal guest user object and field permissions by editing the guest user profile. Here's how to configure these permissions.

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/resources-product/images/setup.png), then click **Setup**.
2. Enter All Communities in the Quick Find Box, then click **All Communities**.
3. Click the Workspaces link to your Grantee Portal
4. Click **Administration**.
5. Click **Pages**.
6. Click **Go to Force.com** under Advanced Customizations. A new tab will automatically switch you to Salesforce Classic.
7. Click **Public Access Settings** to open the Grantee Portal Profile page.
8. To configure an object's permissions, click **Edit** then scroll down to the object to specify the minimum object permissions.
9. Click **Save**.
10. To configure field-level security, scroll down to Field-Level Security and click **View** on the object you want to configure.
11. Click **Edit**.
12. Specify the minimum field-level security permissions, then click **Save.**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note These tables document the minimum object and field access recommended for core foundationConnect functionality to work. Without these permissions in place, your users may experience errors. If an object or field isn't listed — and many standard Salesforce items are not — it means that either:

- foundationConnect doesn't have a dependency on it. Your organization can decide whether it wants to customize that setting, or
- It's a default, out-of-the-box setting that can't be changed

In addition to these permissions, any field added to a field set requires additional permissions.

- **[Account (Organization) Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Account (Organization) object in foundationConnect.
- **[Community Configuration Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Community Configuration object in foundationConnect.
- **[Contact Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Contact object in foundationConnect.
- **[CustomHTML Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the CustomHTML object in foundationConnect.
- **[Document Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Document object in foundationConnect.
- **[FCPageLayout Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the FCPageLayout object in foundationConnect.
- **[GuideStar Field Mapping Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the GuideStar Field Mapping object in foundationConnect.
- **[Opportunity (Request) Team Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Opportunity (Request) Team object in foundationConnect.
- **[Portal Account Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Portal Account object in foundationConnect.
- **[Portal User Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Portal User object in foundationConnect.
- **[Portal User Request Team Members Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Portal User Request Team Member object in foundationConnect.
- **[Question Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Question object in foundationConnect.
- **[Question Attachment Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Question Attachment object in foundationConnect.
- **[Question Response Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Question Response object in foundationConnect.
- **[Quiz Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Quiz object in foundationConnect.
- **[Quiz Question Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Quiz Question object in foundationConnect.
- **[Recommendation Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Recommendation object in foundationConnect.
- **[Related List Controller Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Related List Controller object in foundationConnect.
- **[Task Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Task object in foundationConnect.
- **[User Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_guest_user_permissions.htm&release=264.0.0&type=5)**  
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e381">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e387">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e381 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e387 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e381 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e387 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e381 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e387 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e381 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e387 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e476">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e482">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e488">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e494">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e476 ">EIN</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e482 ">FGM_Base__EIN__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e488 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e494 ">√ </td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e563">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e569">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e563 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e569 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e563 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e569 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e563 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e569 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e563 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e569 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e655">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e661">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e667">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e673">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e655 ">JsonData</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e661 ">FGM_Portal__JsonData__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e667 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e673 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e742">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e748">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e742 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e748 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e742 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e748 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e742 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e748 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e742 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e748 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e834">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e840">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e846">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e852">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e834 ">Email</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e840 ">Email</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e846 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e852 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e834 ">Organization Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e840 ">AccountId</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e846 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e852 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e834 ">Username</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e840 ">FGM_Portal__Username__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e846 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e852 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e948">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e954">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e948 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e954 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e948 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e954 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e948 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e954 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e948 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e954 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1040">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1046">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1052">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1058">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1040 ">Description</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1046 ">FGM_Portal__RichDescription__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1052 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1058 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1040 ">Language</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1046 ">FGM_Portal__Language__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1052 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1058 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1141">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1147">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1141 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1147 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1141 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1147 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1141 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1147 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1141 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1147 ">

                </td>

              </tr>
            </tbody>
          </table>

## FCPageLayout Permissions

Review the minimum required access for the FCPageLayout object in foundationConnect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Access to the FCPageLayout object and its fields are required only if you are using Recommendations.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1254">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1260">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1254 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1260 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1254 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1260 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1254 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1260 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1254 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1260 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1346">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1352">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1358">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1364">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1346 ">Object Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1352 ">FGM_Portal__ObjectName__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1358 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1364 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## GuideStar Field Mapping Permissions

Review the minimum required access for the GuideStar Field Mapping object in foundationConnect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Access to the GuideStar Field Mapping object is required only if you are using GuideStar.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1436">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1442">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1436 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1442 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1436 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1442 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1436 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1442 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1436 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1442 ">

                </td>

              </tr>
            </tbody>
          </table>

## Opportunity (Request) Team Permissions

Review the minimum required access for the Opportunity (Request) Team object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1546">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1552">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1546 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1552 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1546 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1552 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1546 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1552 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1546 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1552 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1635">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1641">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1647">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1653">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1635 ">ContactRoleID</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1641 ">FGM_Portal__ContactRoleID__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1647 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1653 ">√</td>

              </tr>
            </tbody>
          </table>

## Portal Account Permissions

Review the minimum required access for the Portal Account object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1723">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1729">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1723 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1729 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1723 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1729 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1723 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1729 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1723 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1729 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1833">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1839">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1833 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1839 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1833 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1839 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1833 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1839 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1833 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1839 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1931">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1937">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1943">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e1949">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Account</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__Account__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Active</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__IsActive__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Approval Status</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__Approval_Status__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">City</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__City__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Confirm Password</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__Confirm_Password__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Confirmation Code</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__Confirmation_Code__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Confirmation Date</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__Confirmation_Date__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Contact</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__Contact__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Country</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__Country__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Default Time Zone</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__Default_Time_Zone__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Domain</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__Domain__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">EIN</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__EIN__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">
                  <p style="margin-bottom:0;">Email</p>
                </td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">
                  <p style="margin-bottom:0;">FGM_Portal__Email__c</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 "> √</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">First Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__FirstName__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Is Created By Opportunity Team Member</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__IsCreatedByOpportunityTeamMember__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Last Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__LastName__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Organization Legal Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__Organization_Legal_Name__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Password</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__Password__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Portal Account</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__Portal_Account__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Portal Language</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__Portal_Language__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Profile Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__ProfileType__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Record Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">RecordTypeId</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">Return URL</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__Return_URL__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">State</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__State__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1931 ">User Profile</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1937 ">FGM_Portal__User_Profile__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1943 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e1949 ">√</td>

              </tr>
            </tbody>
          </table>

## Portal User Request Team Members Permissions

Review the minimum required access for the Portal User Request Team Member object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e2392">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e2398">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2392 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2398 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2392 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2398 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2392 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2398 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2392 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2398 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e2487">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e2493">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e2499">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e2505">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2487 ">Is Shared</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2493 ">FGM_Portal__IsShared__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2499 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2505 ">√ </td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2487 ">Portal User</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2493 ">FGM_Portal__PortalUser__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2499 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2505 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2487 ">Shared Request</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2493 ">FGM_Portal__SharedRequest__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2499 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2505 ">√ </td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2487 ">User Role</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2493 ">FGM_Portal__UserRole__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2499 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2505 ">√ </td>

              </tr>
            </tbody>
          </table>

## Question Permissions

Review the minimum required access for the Question object in foundationConnect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Access to the Question object and its fields are required only if you are using an Eligibility Quiz and/or Recommendations.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e2622">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e2628">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2622 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2628 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2622 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2628 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2622 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2628 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2622 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2628 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e2714">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e2720">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e2726">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e2732">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2714 ">Active</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2720 ">FGM_Portal__Is_Active__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2726 ">
                  <p>√ </p>
                  <p style="margin-bottom:0;">(only for Eligibility Quiz)</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2732 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2714 ">Attachment Name Formula</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2720 ">FGM_Portal__AttachmentNameFormula__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2726 ">
                  <p>√ </p>
                  <p style="margin-bottom:0;">(only for Recommendations)</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2732 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2714 ">Error Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2720 ">FGM_Portal__Error_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2726 ">
                  <p>√ </p>
                  <p style="margin-bottom:0;">(only for Eligibility Quiz)</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2732 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2714 ">Help Tip</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2720 ">FGM_Portal__Help_Tip__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2726 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2732 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2714 ">Language</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2720 ">FGM_Portal__Language__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2726 ">
                  <p>√ </p>
                  <p style="margin-bottom:0;">(only for Recommendations)</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2732 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2714 ">Parent QuestionID</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2720 ">FGM_Portal__Parent_QuestionID__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2726 ">
                  <p>√ </p>
                  <p style="margin-bottom:0;">(only for Recommendations)</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2732 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2714 ">Post-Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2720 ">FGM_Portal__RichPostText__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2726 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2732 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2714 ">Pre-Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2720 ">FGM_Portal__RichPreText__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2726 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2732 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2714 ">Question</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2720 ">FGM_Portal__RichQuestion__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2726 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2732 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2714 ">Quiz</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2720 ">FGM_Portal__Quiz__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2726 ">
                  <p>√ </p>
                  <p style="margin-bottom:0;">(only for Recommendations)</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2732 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2714 ">Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2720 ">FGM_Portal__Type__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2726 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2732 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Question Attachment Permissions

Review the minimum required access for the Question Attachment object in foundationConnect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Access to the Question Attachment object and its fields are required only if you are using an Eligibility Quiz.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e2963">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e2969">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2963 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2969 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2963 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2969 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2963 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2969 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2963 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e2969 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3058">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3064">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3070">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3076">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3058 ">Description</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3064 ">FGM_Portal__Description__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3070 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3076 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3058 ">Question</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3064 ">FGM_Portal__Question__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3070 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3076 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3058 ">Recommendation</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3064 ">FGM_Portal__Recommendation__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3070 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3076 ">√</td>

              </tr>
            </tbody>
          </table>

## Question Response Permissions

Review the minimum required access for the Question Response object in foundationConnect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Access to the Question Response object and its fields are required only if you are using an Eligibility Quiz.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3178">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3184">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3178 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3184 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3178 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3184 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3178 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3184 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3178 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3184 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3270">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3276">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3282">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3288">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3270 ">Accepted Response</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3276 ">FGM_Portal__Accepted_Response__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3282 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3288 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3270 ">Active</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3276 ">FGM_Portal__Is_Active__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3282 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3288 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3270 ">Post-Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3276 ">FGM_Portal__Post_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3282 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3288 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3270 ">Pre-Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3276 ">FGM_Portal__Pre_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3282 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3288 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3270 ">Question</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3276 ">FGM_Portal__Eligibility_Question__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3282 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3288 ">√ </td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3270 ">Response</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3276 ">FGM_Portal__Response__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3282 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3288 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3270 ">Sort Order</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3276 ">FGM_Portal__Sort_Order__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3282 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3288 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Quiz Permissions

Review the minimum required access for the Quiz object in foundationConnect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Access to the Quiz object and its fields are required only if you are using an Eligibility Quiz.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3446">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3452">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3446 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3452 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3446 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3452 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3446 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3452 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3446 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3452 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3538">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3544">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3550">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3556">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3538 ">Active</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3544 ">FGM_Portal__Is_Active__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3550 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3556 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3538 ">Failure URL</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3544 ">FGM_Portal__Failure_URL__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3550 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3556 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3538 ">Introduction Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3544 ">FGM_Portal__Introduction_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3550 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3556 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3538 ">Success URL</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3544 ">FGM_Portal__Success_URL__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3550 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3556 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Quiz Question Permissions

Review the minimum required access for the Quiz Question object in foundationConnect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Access to the Quiz Question object and its fields are required only if you are using an Eligibility Quiz and/or Recommendations.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3669">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3675">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3669 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3675 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3669 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3675 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3669 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3675 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3669 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3675 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3761">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3767">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3773">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3779">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3761 ">Can upload after submission</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3767 ">FGM_Portal__Can_upload_after_submission__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3773 ">
                  <p>√</p>
                  <p style="margin-bottom:0;">(only for Recommendations)</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3779 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3761 ">Field</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3767 ">FGM_Portal__Field__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3773 ">
                  <p>√</p>
                  <p style="margin-bottom:0;">(only for Recommendations)</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3779 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3761 ">Hide Post-Text after submission?</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3767 ">FGM_Portal__Hide_Post_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3773 ">
                  <p>√</p>
                  <p style="margin-bottom:0;">(only for Recommendations)</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3779 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3761 ">Hide Pre-Text after submissions?</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3767 ">FGM_Portal__Hide_Pre_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3773 ">
                  <p>√</p>
                  <p style="margin-bottom:0;">(only for Recommendations)</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3779 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3761 ">Language</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3767 ">FGM_Portal__Language__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3773 ">
                  <p>√</p>
                  <p style="margin-bottom:0;">(only for Recommendations)</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3779 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3761 ">Required?</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3767 ">FGM_Portal__Required__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3773 ">
                  <p>√</p>
                  <p style="margin-bottom:0;">(only for Recommendations)</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3779 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3761 ">Sort Order</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3767 ">FGM_Portal__Sort_Order__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3773 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3779 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3761 ">Tab</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3767 ">FGM_Portal__Tab__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3773 ">
                  <p>√</p>
                  <p style="margin-bottom:0;">(only for Recommendations)</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3779 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Recommendation Permissions

Review the minimum required access for the Recommendation object in foundationConnect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Access to the Recommendation object and its fields are required only if you are using Recommendations.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3971">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e3977">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3971 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3977 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3971 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3977 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3971 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3977 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3971 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e3977 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4069">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4075">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4081">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4087">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4069 ">Status</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4075 ">Status</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4081 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4087 ">√</td>

              </tr>
            </tbody>
          </table>

## Related List Controller Permissions

Review the minimum required access for the Related List Controller object in foundationConnect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Access to the Related List Controller object and its fields are required only if you are using Recommendations.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4159">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4165">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4159 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4165 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4159 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4165 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4159 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4165 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4159 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4165 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4251">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4257">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4263">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4269">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 "># of records to display</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__of_records_to_display__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Associated FC Portal Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__Associated_FC_Portal_Type__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Associated Tab Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__Associated_Tab_Type__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Base URL</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__BaseUrl__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Cloned from</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__Cloned_from__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Enable Amendment</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__EnableAmendment__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Field Labels</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__FieldHeaders__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Field Labels (Long)</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__Field_Labels_Long__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Field Names</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__FieldNames__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Field Names (Long)</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__Field_Names_Long__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Hide Edit Link</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__Hide_Edit_Link__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Instructional Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__RichInstructionalText__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Language</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__Language__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">
                  <p style="margin-bottom:0;">Lookup Field</p>
                </td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">
                  <p style="margin-bottom:0;">FGM_Portal__LookupField__c</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 "> √</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Object Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__ObjectName__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Parent Object</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__ParentObject__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Record Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">RecordTypeId</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Record Type Label</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__RecordTypeName__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Related List Controller Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">Name</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Show Delete Link</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__ShowDeleteLink__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Show New Button</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__ShowNewButton__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Show Tab to Individual Users</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__Show_Tab_to_Individual_Users__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Show Tab to Organization Users</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__Show_Tab_to_Organization_Users__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Sort Field</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__SortField__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4251 ">Sort Field Order</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4257 ">FGM_Portal__SortFieldOrder__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4263 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4269 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4690">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4696">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4690 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4696 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4690 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4696 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4690 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4696 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4690 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4696 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4800">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4806">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4800 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4806 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4800 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4806 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4800 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4806 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4800 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4806 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4889">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4895">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4901">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10495e4907">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4889 ">Profile Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4895 ">FGM_Portal__ProfileType__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4901 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4907 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4889 ">Return URL</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4895 ">FGM_Portal__Return_URL__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4901 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4907 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4889 ">User Profile</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4895 ">FGM_Portal__UserProfile__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4901 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d10495e4907 ">√</td>

              </tr>
            </tbody>
          </table>