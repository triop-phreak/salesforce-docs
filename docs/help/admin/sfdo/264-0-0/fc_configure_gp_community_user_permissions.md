---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01362d1a0b23d36d5a876337e1ac1d76b04478e9a85ecf741aec586207e2c02a
title: Configure Community User Permissions on the Grantee Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fc_configure_gp_community_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a79228af8dbbaf78dd10c091901b81a68b2d1e59101a928f808a1396dbfbc596
description: Make sure your grantseekers, grantees, and System Administrators have the access they need to standard and custom objects and fields.
products:
  - Nonprofit
release: "264"
---
# Configure Community User Permissions on the Grantee Portal

Make sure your grantseekers, grantees, and System Administrators have the access they need to standard and custom objects and fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Salesforce is retiring foundationConnect. As part of this product retirement, the ability to renew subscriptions to this product will end on January 31, 2025, and the product will be deactivated on January 31, 2026. Grantmaking is available as a new product option. Learn more in [Grantmaking](https://www.salesforce.org/products/grantmaking/) and contact your Account Executive with any questions.

Configure the Grantee Portal community user object and field permissions by editing the community user profile. Here's how to configure these permissions.

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/resources-product/images/setup.png) then Setup.
2. Enter Profiles in the Quick Find Box, then click **Profiles**.
3. Click the Profile Name of the Grantee Portal community user. For example, click **fC Partner Community User** .
4. Click **Edit**.
5. To configure an object's permissions, scroll down to the object and specify the minimum object permissions then click **Save**.
6. To configure field-level security, scroll down to the Field-Level Security section and click **View** on the object you want to configure.
7. Click **Edit**.
8. Specify the minimum field-level security permissions, then click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note These tables document the minimum object and field access recommended for core foundationConnect functionality to work. Without these permissions in place, your users may experience errors. If an object or field isn't listed — and many standard Salesforce items are not — it means that either:

- foundationConnect doesn't have a dependency on it. Your organization can decide whether it wants to customize that setting, or
- It's a default, out-of-the-box setting that can't be change.

In addition to these permissions, any field added to a field set requires additional permissions.

- **[Account (Organization) Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Account object in foundationConnect.
- **[Campaign (Docket) Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Campaign object in foundationConnect.
- **[Campaign Quiz Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Campaign Quiz object in foundationConnect.
- **[Community Configuration Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Community Configuration Permissions object in foundationConnect.
- **[Contact Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Contact object in foundationConnect.
- **[CustomHTML Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the CustomHTML object in foundationConnect.
- **[Document Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Document object in foundationConnect.
- **[FCPageLayout Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the FCPageLayout object in foundationConnect.
- **[FGM System Value Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the FGM System Value object in foundationConnect.
- **[Field Value Translation Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Field Value Translation object in foundationConnect.
- **[Grantee Budget Line Item Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Grantee Budget Line object in foundationConnect.
- **[Lead (Inquiry) Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Lead object in foundationConnect.
- **[Opportunity (Request) Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Opportunity (Request) object in foundationConnect.
- **[Opportunity (Request) Contact Role Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Opportunity (Request) object in foundationConnect.
- **[Opportunity (Request) Team Member Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Opportunity (Request) object in foundationConnect.
- **[Portal Account Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Portal Account object in foundationConnect.
- **[Portal User Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Portal User object in foundationConnect.
- **[Portal User Request Team Members Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Portal User Request Team Member object in foundationConnect.
- **[Question Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Question object in foundationConnect.
- **[Question Attachment Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Question Attachment object in foundationConnect.
- **[Quiz Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Quiz object in foundationConnect.
- **[Quiz Question Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Quiz Question object in foundationConnect.
- **[Recommendation Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Recommendation object in foundationConnect.
- **[Recommendation Review Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Recommendation Review object in foundationConnect.
- **[Related List Controller Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Related List Controller object in foundationConnect.
- **[Secure Message Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Secure Message object in foundationConnect.
- **[StateCountryConfig Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the StateCountryConfig object in foundationConnect.
- **[User Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the User object in foundationConnect.

## Account (Organization) Permissions

Review the minimum required access for the Account object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e409">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e415">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e409 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e415 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e409 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e415 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e409 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e415 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e409 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e415 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e504">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e510">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e516">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e522">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e504 ">EIN</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e510 ">FGM_Base__EIN__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e516 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e522 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Campaign (Docket) Permissions

Review the minimum required access for the Campaign object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e590">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e596">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e590 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e596 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e590 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e596 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e590 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e596 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e590 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e596 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e682">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e688">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e694">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e700">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">Active</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">IsActive</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">Application Parameters</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">FGM_Portal__Parameters__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">Application Quiz</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">FGM_Portal__Application_Quiz__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">Application Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">FGM_Portal__Application_Type__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">Description</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">Description</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">Docket Record Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">RecordTypeID</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">&nbsp;</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">Email Contact</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">FGM_Portal__Email__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">End Date</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">EndDate</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">Instructions</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">FGM_Portal__Description__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">LOI Prameters</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">FGM_Portal__LOI_Prameters__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">LOI Quiz</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">FGM_Portal__LOI_Quiz__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">Number of Recommendations</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">FGM_Portal__No_of_Recommendation</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">Start Date</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">StartDate</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">Status</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">Status</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">Type</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e682 ">Visibility</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e688 ">FGM_Portal__Visibility__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e694 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e700 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Campaign Quiz Permissions

Review the minimum required access for the Campaign Quiz object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e980">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e986">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e980 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e986 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e980 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e986 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e980 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e986 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e980 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e986 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1072">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1078">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1084">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1090">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1072 ">Instructional Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1078 ">FGM_Portal__Rich_Instructional_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1084 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1090 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1072 ">Parameters</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1078 ">FGM_Portal__Parameters__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1084 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1090 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Community Configuration Permissions

Review the minimum required access for the Community Configuration Permissions object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1172">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1178">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1172 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1178 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1172 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1178 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1172 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1178 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1172 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1178 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1264">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1270">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1276">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1282">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1264 ">JsonData</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1270 ">FGM_Portal__JsonData__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1276 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1282 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1351">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1357">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1351 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1357 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1351 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1357 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1351 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1357 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1351 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1357 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1449">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1455">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1461">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1467">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1449 ">Account (Organization) Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1455 ">AccountID</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1461 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1467 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1449 ">Email</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1455 ">Email</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1461 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1467 ">√ </td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1449 ">Username</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1455 ">FGM_Portal__Username__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1461 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1467 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1564">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1570">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1564 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1570 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1564 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1570 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1564 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1570 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1564 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1570 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1656">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1662">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1668">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1674">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1656 ">Description</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1662 ">FGM_Portal__RichDescription__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1668 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1674 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1656 ">Language</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1662 ">FGM_Portal__Language__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1668 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1674 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1757">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1763">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1757 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1763 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1757 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1763 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1757 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1763 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1757 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1763 ">

                </td>

              </tr>
            </tbody>
          </table>

## FCPageLayout Permissions

Review the minimum required access for the FCPageLayout object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1867">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1873">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1867 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1873 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1867 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1873 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1867 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1873 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1867 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1873 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1959">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1965">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1971">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e1977">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1959 ">Object Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1965 ">FGM_Portal__ObjectName__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1971 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e1977 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## FGM System Value Permissions

Review the minimum required access for the FGM System Value object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2046">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2052">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2046 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2052 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2046 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2052 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2046 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2052 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2046 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2052 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2141">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2147">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2153">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2159">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2141 ">System Field Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2147 ">FGM_Base__System_Field_Name__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2153 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2159 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2141 ">System Values Numeric</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2147 ">FGM_Base__System_Values_Numeric__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2153 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2159 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2141 ">System Values Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2147 ">FGM_Base__System_Values_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2153 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2159 ">√</td>

              </tr>
            </tbody>
          </table>

## Field Value Translation Permissions

Review the minimum required access for the Field Value Translation object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2258">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2264">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2258 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2264 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2258 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2264 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2258 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2264 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2258 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2264 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2350">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2356">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2362">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2368">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2350 ">Translation Value</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2356 ">FGM_Portal__Translation_Value__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2362 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2368 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Grantee Budget Line Item Permissions

Review the minimum required access for the Grantee Budget Line object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2437">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2443">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2437 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2443 "> √ </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2437 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2443 ">
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2437 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2443 ">
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2437 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2443 ">
                </td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note You will need additional permissions if using Grantee Budgets. For minimum permission recommendations when using Grantee Budgets, see [Configure Community User Permissions on the Grantee Portal When Using Grantee Budgets](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions_granteereports.htm&release=264.0.0&type=5 "Make sure your grantseekers, grantees, and System Administrators have access they need to standard and custom objects and fields supporting Grantee Reports.").

## Lead (Inquiry) Permissions

Review the minimum required access for the Lead object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2554">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2560">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2554 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2560 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2554 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2560 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2554 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2560 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2554 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2560 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2652">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2658">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2664">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2670">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2652 ">Address</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2658 ">Address</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2664 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2670 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2652 ">Email</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2658 ">Email</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2664 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2670 ">√ </td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2652 ">Quiz</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2658 ">FGM_Portal__Quiz__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2664 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2670 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2652 ">Request Number</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2658 ">FGM_Base__Request_Number__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2664 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2670 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2652 ">Request Number Apex</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2658 ">FGM_Base__Request_Number_Apex__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2664 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2670 ">√ </td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2652 ">Request Number Legacy</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2658 ">FGM_Base__Request_Number_Legacy__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2664 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2670 ">√ </td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2652 ">Submission Date</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2658 ">FGM_Base__Submission_Date__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2664 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2670 ">√ </td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2652 ">Submitted By</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2658 ">FGM_Base__Submitted_By__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2664 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2670 ">√</td>

              </tr>
            </tbody>
          </table>

## Opportunity (Request) Permissions

Review the minimum required access for the Opportunity (Request) object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2845">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2851">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2845 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2851 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2845 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2851 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2845 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2851 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2845 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2851 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2943">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2949">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2955">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e2961">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2943 ">Account (Organization) Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2949 ">AccountId</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2955 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2961 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2943 "> Consultant User</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2949 "> FGM_Portal__ConsultantUser__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2955 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2961 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2943 ">End Date</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2949 ">FGM_Base__End_Date__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2955 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2961 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2943 ">Primary Campaign Source</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2949 ">CampaignId</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2955 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2961 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2943 ">Quiz</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2949 ">FGM_Portal__Quiz__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2955 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2961 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2943 ">Request Number</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2949 ">FGM_Base__Request_Number__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2955 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2961 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2943 ">Request Number Apex</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2949 ">FGM_Base__Request_Number_Apex__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2955 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2961 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2943 ">Request Number Legacy</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2949 ">FGM_Base__Request_Number_Legacy__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2955 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2961 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2943 ">Start Date</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2949 ">FGM_Base__Start_Date__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2955 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2961 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2943 ">Submitted By</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2949 ">FGM_Base__Submitted_By__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2955 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e2961 ">√</td>

              </tr>
            </tbody>
          </table>

## Opportunity (Request) Contact Role Permissions

Review the minimum required access for the Opportunity (Request) object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3165">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3171">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3165 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3171 ">
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3165 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3171 ">
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3165 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3171 ">
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3165 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3171 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3254">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3260">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3266">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3272">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3254 ">Contact</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3260 ">ContactId</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3266 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3272 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3254 "> Opportunity (Request)</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3260 "> OpportunityID</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3266 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3272 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3254 ">Primary</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3260 ">IsPrimary</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3266 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3272 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3254 ">Role</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3260 ">Role</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3266 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3272 ">√</td>

              </tr>
            </tbody>
          </table>

## Opportunity (Request) Team Member Permissions

Review the minimum required access for the Opportunity (Request) object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3387">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3393">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3387 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3393 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3387 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3393 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3387 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3393 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3387 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3393 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3476">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3482">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3488">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3494">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3476 ">ContactRoleID</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3482 ">FGM_Portal__ContactRoleID__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3488 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3494 ">√</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3563">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3569">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3563 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3569 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3563 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3569 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3563 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3569 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3563 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3569 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3655">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3661">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3667">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3673">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3655 ">Account</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3661 ">FGM_Portal__Account__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3667 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3673 ">√</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3743">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3749">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3743 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3749 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3743 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3749 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3743 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3749 ">
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3743 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3749 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3838">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3844">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3850">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e3856">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Account</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Account__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Active</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__IsActive__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Agree Terms and Conditions</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Terms_And_Conditions__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Approval Status</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Approval_Status__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">City</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__City__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Confirm Password</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Confirm_Password__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Confirmation Code</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Confirmation_Code__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Contact</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Contact__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Country</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Country__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Domain</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Domain__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">EIN</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__EIN__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">
                  <p style="margin-bottom:0;">Email</p>
                </td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">
                  <p style="margin-bottom:0;">FGM_Portal__Email__c</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 "> √</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Fax</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Fax__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">First Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__FirstName__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Is Created By Opportunity Team Member</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__IsCreatedByOpportunityTeamMember__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Last Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__LastName__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Organization Legal Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Organization_Legal_Name__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Phone</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Phone__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Portal Account</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Portal_Account__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Portal Login</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__GrantedPortalAccess__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Profile Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__ProfileType__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Return URL</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Return_URL__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Salutation</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Salutation__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Security Question</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Security_Question__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">State</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__State__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">State List</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__State_List__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Street</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Street_New__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Title</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__Title__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">User Profile</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 ">FGM_Portal__User_Profile__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3838 ">Zip Code</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3844 "> FGM_Portal__Zip_Code__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3850 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e3856 ">√</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4374">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4380">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4374 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4380 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4374 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4380 ">
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4374 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4380 ">
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4374 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4380 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4466">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4472">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4478">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4484">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4466 ">Is Shared</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4472 ">FGM_Portal__IsShared__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4478 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4484 ">√ </td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4466 ">User Role</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4472 "> FGM_Portal__UserRole__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4478 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4484 ">√ </td>

              </tr>
            </tbody>
          </table>

## Question Permissions

Review the minimum required access for the Question object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4569">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4575">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4569 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4575 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4569 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4575 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4569 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4575 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4569 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4575 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4661">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4667">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4673">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4679">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4661 ">Attachment Name Formula</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4667 ">FGM_Portal__AttachmentNameFormula__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4673 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4679 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4661 ">Help Tip</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4667 ">FGM_Portal__Help_Tip__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4673 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4679 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4661 ">Language</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4667 ">FGM_Portal__Language__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4673 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4679 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4661 ">Parent QuestionID</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4667 ">FGM_Portal__Parent_QuestionID__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4673 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4679 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4661 ">Post-Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4667 ">FGM_Portal__RichPostText__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4673 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4679 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4661 ">Pre-Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4667 ">FGM_Portal__RichPreText__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4673 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4679 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4661 ">Question</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4667 ">FGM_Portal__RichQuestion__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4673 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4679 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4661 ">Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4667 ">FGM_Portal__Type__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4673 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4679 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Question Attachment Permissions

Review the minimum required access for the Question Attachment object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4846">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4852">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4846 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4852 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4846 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4852 ">
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4846 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4852 ">
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4846 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4852 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4938">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4944">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4950">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e4956">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4938 ">Amendment</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4944 ">FGM_Portal__Amendment__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4950 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4956 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4938 "> Benchmark</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4944 "> FGM_Portal__Benchmark_del__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4950 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4956 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4938 ">Description</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4944 ">FGM_Portal__Description__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4950 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4956 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4938 ">Grantee Report</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4944 ">FGM_Portal__GranteeReport__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4950 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4956 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4938 ">Lead</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4944 ">FGM_Portal__Inquiry__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4950 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4956 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4938 ">Question</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4944 ">FGM_Portal__Question__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4950 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4956 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4938 ">Request</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4944 ">FGM_Portal__Opportunity__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4950 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e4956 ">√</td>

              </tr>
            </tbody>
          </table>

## Quiz Permissions

Review the minimum required access for the Quiz object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5117">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5123">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5117 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5123 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5117 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5123 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5117 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5123 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5117 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5123 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5209">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5215">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5221">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5227">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5209 ">Active</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5215 ">FGM_Portal__Is_Active__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5221 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5227 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5209 ">Introduction Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5215 ">FGM_Portal__Introduction_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5221 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5227 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Quiz Question Permissions

Review the minimum required access for the Quiz Question object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5309">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5315">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5309 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5315 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5309 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5315 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5309 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5315 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5309 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5315 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5401">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5407">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5413">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5419">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5401 ">Can upload after submission</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5407 ">FGM_Portal__Can_upload_after_submission__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5413 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5419 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5401 "> Field</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5407 "> FGM_Portal__Field__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5413 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5419 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5401 ">Hide Post-Text after submission?</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5407 ">FGM_Portal__Hide_Post_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5413 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5419 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5401 ">Hide Pre-Text after submission?</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5407 ">FGM_Portal__Hide_Pre_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5413 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5419 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5401 ">Language</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5407 ">FGM_Portal__Language__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5413 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5419 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5401 ">Required?</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5407 ">FGM_Portal__Required__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5413 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5419 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5401 ">Sort Order</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5407 ">FGM_Portal__Sort_Order__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5413 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5419 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5401 ">Tab</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5407 ">FGM_Portal__Tab__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5413 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5419 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5590">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5596">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5590 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5596 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5590 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5596 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5590 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5596 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5590 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5596 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5684">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5690">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5696">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5702">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5684 ">Status</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5690 ">FGM_Portal__Status__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5696 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5702 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Recommendation Review Permissions

Review the minimum required access for the Recommendation Review object in foundationConnect.

Object Permissions Field Permissions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Access to the Recommendation object and its fields are required only if you are using Recommendations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5775">
                <p style="margin-bottom:0;">Field Label</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5781">
                <p style="margin-bottom:0;">Field Name</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5787">
                <p style="margin-bottom:0;">Read Access</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5793">
                <p style="margin-bottom:0;">Edit Access</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5775 ">Status</td>

              <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5781 ">FGM_Portal__Recommendation__c</td>

              <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5787 ">√ </td>

              <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5793 ">&nbsp;</td>

            </tr>
          </tbody>
        </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5833">
                <p style="margin-bottom:0;">Permission Name</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5839">
                <p style="margin-bottom:0;">Enabled</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5833 ">
                <p style="margin-bottom:0;">Read</p>
              </td>

              <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5839 ">
                <p style="margin-bottom:0;">√</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5833 ">
                <p style="margin-bottom:0;">Create</p>
              </td>

              <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5839 ">
                <p style="margin-bottom:0;">√</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5833 ">
                <p style="margin-bottom:0;">Edit</p>
              </td>

              <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5839 ">
              </td>

            </tr>
            <tr class="">
              <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5833 ">
                <p style="margin-bottom:0;">Delete</p>
              </td>

              <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5839 ">
              </td>

            </tr>
          </tbody>
        </table>

## Related List Controller Permissions

Review the minimum required access for the Related List Controller object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5946">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e5952">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5946 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5952 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5946 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5952 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5946 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5952 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5946 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e5952 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6038">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6044">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6050">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6056">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 "># of records to display</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__of_records_to_display__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Associated FC Portal Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 "> FGM_Portal__Associated_FC_Portal_Type__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Associated Tab Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__Associated_Tab_Type__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Base URL</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__BaseUrl__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Cloned from</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__Cloned_from__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Enable Amendment</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__EnableAmendment__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Field Labels</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__FieldHeaders__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Field Labels (Long)</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__Field_Labels_Long__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Field Names</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__FieldNames__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Field Names (Long)</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__Field_Names_Long__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Hide Edit Link</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__Hide_Edit_Link__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Instructional Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__RichInstructionalText__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Language</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__Language__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Parent Object</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__ParentObject__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Show Delete Link</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__ShowDeleteLink__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Show New Button</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__ShowNewButton__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Show Tab to Individual Users</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__Show_Tab_to_Individual_Users__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Show Tab to Organization Users</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__Show_Tab_to_Organization_Users__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Sort Field</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__SortField__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6038 ">Sort Field Order</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6044 ">FGM_Portal__SortFieldOrder__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6050 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6056 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Secure Message Permissions

Review the minimum required access for the Secure Message object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6393">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6399">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6393 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6399 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6393 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6399 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6393 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6399 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6393 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6399 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6491">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6497">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6503">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6509">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6491 ">Body</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6497 ">FGM_Portal__Body__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6503 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6509 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6491 "> Proposals</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6497 "> FGM_Portal__Proposals__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6503 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6509 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6491 ">Recipient</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6497 ">FGM_Portal__Recipient__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6503 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6509 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6491 ">RefId</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6497 ">FGM_Portal__RefId__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6503 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6509 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6491 ">Sender</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6497 ">FGM_Portal__Sender__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6503 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6509 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6491 ">Subject</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6497 ">FGM_Portal__Subject__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6503 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6509 ">√</td>

              </tr>
            </tbody>
          </table>

## StateCountryConfig Permissions

Review the minimum required access for the StateCountryConfig object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6655">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6661">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6655 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6661 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6655 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6661 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6655 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6661 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6655 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6661 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6747">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6753">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6759">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6765">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6747 ">PicklistValues</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6753 ">FGM_Portal__PicklistValues__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6759 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6765 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6833">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6839">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6833 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6839 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6833 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6839 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6833 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6839 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6833 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6839 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6922">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6928">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6934">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7184e6940">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6922 ">Portal Account Admin</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6928 ">FGM_Portal__Portal_Account_Admin__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6934 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6940 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6922 "> Profile Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6928 "> FGM_Portal__ProfileType__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6934 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6940 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6922 ">Return URL</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6928 ">FGM_Portal__Return_URL__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6934 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6940 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6922 ">User Email</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6928 ">FGM_Portal__UserEmail__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6934 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6940 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6922 ">User Profile</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6928 ">FGM_Portal__UserProfile__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6934 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d7184e6940 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>