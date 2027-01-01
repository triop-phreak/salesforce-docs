---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1626b9397de973c46850ee9dc8c4235118676b59c433bc3fa118099492e62c7
title: Configure Community User Permissions on the Reviewer Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fc_configure_rp_community_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 355632ba3ea230d21a497ba99ae4c596eda0e9edfd17b013113012af655a6afe
description: Make sure your reviewers and System Administrators have access they need to standard and custom objects and fields.
products:
  - Nonprofit
release: "264"
---
# Configure Community User Permissions on the Reviewer Portal

Make sure your reviewers and System Administrators have access they need to standard and custom objects and fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Salesforce is retiring foundationConnect. As part of this product retirement, the ability to renew subscriptions to this product will end on January 31, 2025, and the product will be deactivated on January 31, 2026. Grantmaking is available as a new product option. Learn more in [Grantmaking](https://www.salesforce.org/products/grantmaking/) and contact your Account Executive with any questions.

Configure the Reviewer Portal community user object and field permissions by editing the guest user profile. Here's how to configure these permissions.

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/resources-product/images/setup.png), then click **Setup**.
2. Enter Profiles in the Quick Find Box, then click **Profiles**.
3. Click the Profile Name of the Reviewer Portal community user. For example, click **fC Reviewer Partner Community User** .
4. Click **Edit**.
5. To configure an object's permissions, scroll down to the object and specify the minimum object permissions then click **Save**.
6. To configure field-level security, scroll down to the Field-Level Security section and click **View** on the object you want to configure.
7. Click **Edit**.
8. Specify the minimum field-level security permissions, then click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note These tables document the minimum object and field access recommended for core foundationConnect functionality to work on the Reviewer Portal. Without these permissions in place, your users may experience errors. If an object or field isn't listed — and many standard Salesforce items are not — it means that either:

- foundationConnect doesn't have a dependency on it. Your organization can decide whether it wants to customize that setting, or
- It's a default, out-of-the-box setting that can't be changed

In addition to these permissions, any field added to a field set requires additional permissions.

- **[Account Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Account object in foundationConnect.
- **[Contact Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Contact object in foundationConnect.
- **[Campaign (Docket) Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Campaign (Docket) object in foundationConnect.
- **[Campaign Quiz Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Campaign Quiz object in foundationConnect.
- **[Community Configuration Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Community Configuration object in foundationConnect.
- **[CustomHTML Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the CustomHTML object in foundationConnect.
- **[External Review Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the External Review object in foundationConnect.
- **[FCPageLayout Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the FCPageLayout object in foundationConnect.
- **[Field Value Translation Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Field Value Translation object in foundationConnect.
- **[Grantee Budget Line Item Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Grantee Budget Line Item object in foundationConnect.
- **[Grantee Report Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Grantee Report object in foundationConnect.
- **[Lead (Inquiry) Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Lead (Inquiry) object in foundationConnect.
- **[Opportunity (Request) Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Opportunity (Request) object in foundationConnect.
- **[Opportunity (Request) Team Member Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Opportunity (Request) object in foundationConnect.
- **[Portal Account Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Portal Account object in foundationConnect.
- **[Portal User Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Portal User object in foundationConnect.
- **[Question Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Question object in foundationConnect.
- **[Question Attachment Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Question Attachment object in foundationConnect.
- **[Quiz Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Quiz object in foundationConnect.
- **[Quiz Question Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Quiz Question object in foundationConnect.
- **[Related List Controller Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Related List Controller object in foundationConnect.
- **[Secure Message Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Secure Message object in foundationConnect.
- **[StateCountryConfig Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the StateCountryConfig object in foundationConnect.
- **[Task Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Task object in foundationConnect.
- **[User Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_rp_community_user_permissions.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the User object in foundationConnect.

## Account Permissions

Review the minimum required access for the Account object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e385">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e391">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e385 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e391 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e385 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e391 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e385 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e391 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e385 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e391 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e480">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e486">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e492">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e498">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e480 ">EIN</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e486 ">FGM_Base__EIN__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e492 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e498 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e566">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e572">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e566 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e572 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e566 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e572 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e566 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e572 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e566 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e572 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e664">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e670">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e676">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e682">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e664 ">Email</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e670 ">Email</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e676 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e682 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e664 ">Account (Organization) Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e670 ">AccountId</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e676 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e682 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e664 ">Username</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e670 ">FGM_Portal__Username__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e676 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e682 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Campaign (Docket) Permissions

Review the minimum required access for the Campaign (Docket) object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e780">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e786">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e780 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e786 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e780 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e786 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e780 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e786 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e780 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e786 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e872">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e878">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e884">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e890">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e872 ">Application Quiz</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e878 ">FGM_Portal__Application_Quiz__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e884 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e890 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e872 ">Application Type</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e878 ">FGM_Portal__Application_Type__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e884 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e890 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e872 ">Description</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e878 ">Description</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e884 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e890 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e872 ">Email Contact</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e878 ">FGM_Portal__Email__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e884 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e890 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e872 ">End Date</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e878 ">EndDate</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e884 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e890 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e872 ">Instructions</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e878 ">FGM_Portal__Description__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e884 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e890 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e872 ">LOI Prameters</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e878 ">FGM_Portal__LOI_Prameters__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e884 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e890 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e872 ">LOI Quiz</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e878 ">FGM_Portal__LOI_Quiz__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e884 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e890 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e872 ">Number of Recommendations</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e878 ">FGM_Portal__No_of_Recommendation__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e884 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e890 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e872 ">Start Date</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e878 ">StartDate</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e884 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e890 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e872 ">Visibility</td>

                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e878 ">FGM_Portal__Visibility__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e884 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e890 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1099">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1105">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1099 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1105 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1099 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1105 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1099 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1105 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1099 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1105 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1191">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1197">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1203">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1209">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1191 ">Instructional Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1197 ">FGM_Portal__Rich_Instructional_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1203 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1209 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1191 ">Parameters</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1197 ">FGM_Portal__Parameters__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1203 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1209 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1292">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1298">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1292 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1298 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1292 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1298 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1292 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1298 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1292 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1298 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1384">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1390">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1396">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1402">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1384 ">JsonData</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1390 ">FGM_Portal__JsonData__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1396 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1402 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1470">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1476">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1470 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1476 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1470 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1476 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1470 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1476 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1470 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1476 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1562">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1568">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1574">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1580">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1562 ">Description</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1568 ">FGM_Portal__RichDescription__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1574 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1580 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1562 ">Language</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1568 ">FGM_Portal__Language__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1574 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1580 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## External Review Permissions

Review the minimum required access for the External Review object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1663">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1669">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1663 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1669 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1663 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1669 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1663 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1669 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1663 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1669 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1758">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1764">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1770">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1776">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1758 ">Deadline</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1764 ">FC_Reviewer__Deadline__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1770 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1776 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1758 ">External Reviewer ID</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1764 ">Name</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1770 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1776 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1758 ">Lead</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1764 ">FC_Reviewer__Lead__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1770 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1776 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1758 ">Opportunity (Request)</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1764 ">FC_Reviewer__Opportunity__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1770 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1776 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1758 ">Status</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1764 ">FC_Reviewer__Status__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1770 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1776 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1758 ">Submitted Date</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1764 ">FC_Reviewer__Submitted_Date__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1770 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1776 ">√ </td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1918">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e1924">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1918 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1924 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1918 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1924 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1918 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1924 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1918 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e1924 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2010">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2016">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2022">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2028">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2010 ">Object Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2016 ">FGM_Portal__ObjectName__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2022 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2028 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2010 ">Record Type Id</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2016 ">FGM_Portal__RecordTypeId__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2022 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2028 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2111">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2117">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2111 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2117 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2111 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2117 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2111 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2117 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2111 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2117 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2203">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2209">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2215">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2221">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2203 ">Translation Value</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2209 ">FGM_Portal__Translation_Value__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2215 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2221 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Grantee Budget Line Item Permissions

Review the minimum required access for the Grantee Budget Line Item object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2289">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2295">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2289 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2295 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2289 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2295 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2289 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2295 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2289 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2295 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2381">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2387">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2393">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2399">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2381 ">Amount</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2387 ">FGM_Portal__Amount__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2393 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2399 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2381 ">Budget Configuration</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2387 ">FGM_Portal__Budget_Configuration__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2393 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2399 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2381 ">Category</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2387 ">FGM_Portal__Category__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2393 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2399 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2381 ">Note</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2387 ">FGM_Portal__Note__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2393 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2399 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

## Grantee Report Permissions

Review the minimum required access for the Grantee Report object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2510">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2516">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2510 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2516 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2510 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2516 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2510 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2516 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2510 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2516 ">

                </td>

              </tr>
            </tbody>
          </table>

## Lead (Inquiry) Permissions

Review the minimum required access for the Lead (Inquiry) object in foundationConnect.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2620">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2626">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2620 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2626 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2620 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2626 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2620 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2626 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2620 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2626 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2712">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2718">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2724">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2730">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2712 ">Quiz</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2718 ">FGM_Portal__Quiz__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2724 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2730 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2712 ">Submitted By</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2718 ">FGM_Base__Submitted_By__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2724 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2730 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2813">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2819">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2813 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2819 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2813 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2819 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2813 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2819 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2813 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2819 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2905">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2911">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2917">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e2923">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2905 ">Campaign Quiz ID</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2911 ">FC_Reviewer__Campaign_Quiz_Id__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2917 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2923 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2905 "> Consultant User</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2911 "> FGM_Portal__ConsultantUser__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2917 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2923 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2905 ">Primary Campaign Source</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2911 ">CampaignId</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2917 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2923 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2905 ">Quiz</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2911 ">FGM_Portal__Quiz__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2917 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2923 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2905 ">Submitted By</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2911 ">FGM_Base__Submitted_By__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2917 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e2923 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3047">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3053">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3047 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3053 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3047 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3053 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3047 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3053 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3047 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3053 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3136">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3142">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3148">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3154">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3136 ">ContactRoleID</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3142 ">FGM_Portal__ContactRoleID__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3148 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3154 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3223">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3229">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3223 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3229 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3223 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3229 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3223 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3229 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3223 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3229 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3315">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3321">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3327">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3333">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3315 ">Account</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3321 ">FGM_Portal__Account__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3327 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3333 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3401">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3407">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3401 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3407 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3401 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3407 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3401 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3407 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3401 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3407 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3499">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3505">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3511">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e3517">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Account</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Account__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Active</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__IsActive__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Agree Terms and Conditions</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Terms_And_Conditions__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Approval Status</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Approval_Status__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">City</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__City__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Confirm Password</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Confirm_Password__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Confirmation Code</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Confirmation_Code__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Contact</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Contact__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Country</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Country__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Domain</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Domain__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">EIN</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__EIN__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">
                  <p style="margin-bottom:0;">Email</p>
                </td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">
                  <p style="margin-bottom:0;">FGM_Portal__Email__c</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 "> √</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Fax</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Fax__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">First Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__FirstName__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Is Created By Opportunity Team Member</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__IsCreatedByOpportunityTeamMember__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Last Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__LastName__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Organization Legal Name</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Organization_Legal_Name__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Phone</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Phone__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Portal Account</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Portal_Account__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Portal Login</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__GrantedPortalAccess__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Profile Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__ProfileType__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Return URL</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Return_URL__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Salutation</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Salutation__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Security Question</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Security_Question__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">State</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__State__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">State List</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__State_List__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Street</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Street_New__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Title</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Title__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">User Profile</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__User_Profile__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3499 ">Zip Code</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3505 ">FGM_Portal__Zip_Code__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3511 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e3517 ">√</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4036">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4042">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4036 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4042 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4036 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4042 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4036 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4042 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4036 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4042 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4128">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4134">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4140">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4146">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4128 ">Attachment Name Formula</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4134 ">FGM_Portal__AttachmentNameFormula__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4140 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4146 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4128 ">Help Tip</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4134 ">FGM_Portal__Help_Tip__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4140 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4146 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4128 ">Language</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4134 ">FGM_Portal__Language__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4140 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4146 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4128 ">Parent QuestionID</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4134 ">FGM_Portal__Parent_QuestionID__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4140 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4146 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4128 ">Post-Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4134 ">FGM_Portal__RichPostText__ct</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4140 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4146 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4128 ">Pre-Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4134 ">FGM_Portal__RichPreText__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4140 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4146 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4128 ">Question</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4134 ">FGM_Portal__RichQuestion__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4140 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4146 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4128 ">Quiz</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4134 ">FGM_Portal__Quiz__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4140 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4146 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4128 ">Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4134 ">FGM_Portal__Type__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4140 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4146 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4327">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4333">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4327 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4333 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4327 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4333 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4327 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4333 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4327 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4333 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4425">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4431">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4437">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4443">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4425 ">Amendment</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4431 ">FGM_Portal__Amendment__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4437 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4443 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4425 "> Benchmark</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4431 "> FGM_Portal__Benchmark_del__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4437 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4443 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4425 ">Description</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4431 ">FGM_Portal__Description__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4437 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4443 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4425 ">External Review</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4431 ">FC_Reviewer__External_Review__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4437 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4443 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4425 ">Grantee Report</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4431 ">FGM_Portal__GranteeReport__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4437 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4443 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4425 ">Lead (Inquiry)</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4431 ">FGM_Portal__Inquiry__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4437 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4443 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4425 ">Question</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4431 ">FGM_Portal__Question__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4437 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4443 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4425 ">Opportunity (Request)</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4431 ">Request</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4437 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4443 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4614">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4620">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4614 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4620 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4614 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4620 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4614 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4620 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4614 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4620 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4706">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4712">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4718">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4724">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4706 ">Active</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4712 ">FGM_Portal__Is_Active__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4718 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4724 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4706 ">Introduction Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4712 ">FGM_Portal__Introduction_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4718 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4724 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4806">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4812">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4806 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4812 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4806 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4812 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4806 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4812 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4806 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4812 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4898">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4904">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4910">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e4916">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4898 ">Can upload after submission</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4904 ">FGM_Portal__Can_upload_after_submission__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4910 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4916 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4898 "> Field</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4904 "> FGM_Portal__Field__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4910 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4916 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4898 ">Hide Post Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4904 ">FC_Reviewer__Hide_Post_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4910 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4916 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4898 ">Hide Post-Text after submission?</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4904 ">FGM_Portal__Hide_Post_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4910 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4916 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4898 ">Hide Pre Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4904 ">FC_Reviewer__Hide_Pre_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4910 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4916 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4898 ">Hide Pre-Text after submission?</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4904 ">FGM_Portal__Hide_Pre_Text__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4910 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4916 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4898 ">Language</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4904 ">FGM_Portal__Language__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4910 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4916 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4898 ">Required?</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4904 ">FGM_Portal__Required__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4910 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4916 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4898 ">Sort Order</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4904 ">FGM_Portal__Sort_Order__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4910 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4916 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4898 ">Tab</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4904 ">FGM_Portal__Tab__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4910 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e4916 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5112">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5118">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5112 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5118 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5112 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5118 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5112 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5118 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5112 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5118 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5204">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5210">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5216">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5222">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 "># of records to display</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__of_records_to_display__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Associated FC Portal Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__Associated_FC_Portal_Type__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Associated Tab Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__Associated_Tab_Type__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Base URL</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__BaseUrl__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Cloned from</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__Cloned_from__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Enable Amendment</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__EnableAmendment__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Field Labels</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__FieldHeaders__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Field Labels (Long)</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__Field_Labels_Long__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Field Names</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__FieldNames__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Field Names (Long)</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__Field_Names_Long__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Hide Edit Link</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__Hide_Edit_Link__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Instructional Text</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__RichInstructionalText__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Language</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__Language__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Parent Object</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__ParentObject__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Show Delete Link</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 "> FGM_Portal__ShowDeleteLink__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Show New Button</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__ShowNewButton__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Show Tab to Individual Users</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__Show_Tab_to_Individual_Users__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Show Tab to Organization Users</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__Show_Tab_to_Organization_Users__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Sort Field</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__SortField__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5204 ">Sort Field Order</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5210 ">FGM_Portal__SortFieldOrder__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5216 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5222 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5559">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5565">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5559 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5565 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5559 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5565 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5559 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5565 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5559 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5565 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5657">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5663">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5669">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5675">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5657 ">Body</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5663 ">FGM_Portal__Body__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5669 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5675 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5657 "> Proposals</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5663 "> FGM_Portal__Proposals__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5669 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5675 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5657 ">Recipient</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5663 ">FGM_Portal__Recipient__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5669 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5675 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5657 ">RefId</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5663 ">FGM_Portal__RefId__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5669 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5675 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5657 ">Sender</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5663 ">FGM_Portal__Sender__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5669 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5675 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5657 ">Subject</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5663 ">FGM_Portal__Subject__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5669 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5675 ">√</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5821">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5827">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5821 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5827 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5821 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5827 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5821 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5827 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5821 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5827 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5913">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5919">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5925">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5931">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5913 ">PicklistValues</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5919 ">FGM_Portal__PicklistValues__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5925 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5931 ">&nbsp;</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e5999">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e6005">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5999 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6005 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5999 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6005 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5999 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6005 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e5999 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6005 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e6110">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e6116">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6110 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6116 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6110 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6116 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6110 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6116 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6110 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6116 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e6199">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e6205">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e6211">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15382e6217">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6199 ">Portal Account Admin</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6205 ">FGM_Portal__Portal_Account_Admin__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6211 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6217 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6199 "> Profile Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6205 "> FGM_Portal__ProfileType__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6211 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6217 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6199 ">Return URL</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6205 ">FGM_Portal__Return_URL__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6211 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6217 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6199 ">User Email</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6205 ">FGM_Portal__UserEmail__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6211 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6217 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6199 ">User Profile</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6205 ">FGM_Portal__UserProfile__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6211 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d15382e6217 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>