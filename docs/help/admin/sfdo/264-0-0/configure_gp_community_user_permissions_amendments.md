---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 803f6b4ae862eb4afd0a66c698ff4bbc817d7e5aa012199052c520ea1a65dca6
title: Configure Community User Permissions on the Grantee Portal When Using Amendments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/configure_gp_community_user_permissions_amendments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.configure_gp_community_user_permissions_amendments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ebba957b782d8aefe2780bf96479f120b98040c5056936a21d9f412575e7b43
description: Make sure your grantseekers, grantees, and System Administrators have access they need to standard and custom objects and fields supporting the Amendments feature.
products:
  - Nonprofit
release: "264"
---
# Configure Community User Permissions on the Grantee Portal When Using Amendments

Make sure your grantseekers, grantees, and System Administrators have access they need to standard and custom objects and fields supporting the Amendments feature.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Salesforce is retiring foundationConnect. As part of this product retirement, the ability to renew subscriptions to this product will end on January 31, 2025, and the product will be deactivated on January 31, 2026. Grantmaking is available as a new product option. Learn more in [Grantmaking](https://www.salesforce.org/products/grantmaking/) and contact your Account Executive with any questions.

Configure the Grantee Portal community user object and field permissions if you are using Benchmarks by editing the community user profile. Here's how to configure these permissions.

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/resources-product/images/setup.png) then Setup.
2. Enter Profiles in the Quick Find Box, then click **Profiles**.
3. Click the Profile Name of the Grantee Portal community user. For example, click **fC Partner Community User** .
4. Click **Edit**.
5. To configure an object's permissions, scroll down to the object and specify the minimum object permissions then click **Save**.
6. To configure field-level security, scroll down to the Field-Level Security section and click **View** on the object you want to configure.
7. Click **Edit**.
8. Specify the minimum field-level security permissions, then click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note This table documents the minimum object and field access recommended for Amendments in foundationConnect. Without these permissions in place, your users may experience errors. If you have additional fields added in a field set, those fields will need permissions as well. Make sure to review [Configure Community User Permissions on the Grantee Portal](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5 "Make sure your grantseekers, grantees, and System Administrators have the access they need to standard and custom objects and fields.") for additional permission recommendations.

- **[Amendment Permissions](https://help.salesforce.com/s/articleView?id=sfdo.configure_gp_community_user_permissions_amendments.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Amendment object in foundationConnect.

## Amendment Permissions

Review the minimum required access for the Amendment object in foundationConnect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Access to the Amendment object and its fields are required only if you are using Amendments.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18429e189">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18429e195">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e189 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e195 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e189 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e195 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e189 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e195 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e189 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e195 ">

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18429e287">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18429e293">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18429e299">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18429e305">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Account</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Account__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Billing/Mailing Country</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Billing_Mailing_Country__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Billing/Mailing State</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Billing_Mailing_State__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Contact</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Contact__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Contact Email</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Contact_Email__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Current Award Amount</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Current_Award_Amount__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Current Grant End Date</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Current_Grant_End_Date__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Current Grant Start Date</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Current_Grant_Start_Date__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Description</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Description__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Fields To Be Edited</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Field_To_Be_Edited__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">
                  <p style="margin-bottom:0;">New Account Name</p>
                </td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">
                  <p style="margin-bottom:0;">FGM_Portal__New_Account_Name__c</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 "> √</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Parent Request</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__ParentRequest__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Payment</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Payment__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√ </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Phone</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Phone__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Proposed Awarded Amount</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__RequestedAmount__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Proposed Grant End Date</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Proposed_Grant_End_Date__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Proposed Grant Start Date</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Proposed_Grant_Start_Date__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Shipping Other Country</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Shipping_Other_Country__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Shipping Other State</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Shipping_Other_State__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Stage</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__StageName__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Submission Date</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Submission_Date__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e287 ">Submitted By</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e293 ">FGM_Portal__Submitted_By__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e299 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18429e305 ">√</td>

              </tr>
            </tbody>
          </table>