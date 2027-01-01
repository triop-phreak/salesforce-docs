---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a534b1a68d33de1aba92efa4edbdceebeebd51a4b769d96b8b588e21b819aa0
title: Configure Community User Permissions on the Grantee Portal When Using Benchmarks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fc_configure_gp_community_user_benchmarks.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_benchmarks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5cef5410ba96e6e478486e4c66e3a123641af7ad37321fb7847d7c7a42fe2a5
description: Make sure your grantseekers, grantees, and System Administrators have access they need to standard and custom objects and fields supporting the Benchmarks feature.
products:
  - Nonprofit
release: "264"
---
# Configure Community User Permissions on the Grantee Portal When Using Benchmarks

Make sure your grantseekers, grantees, and System Administrators have access they need to standard and custom objects and fields supporting the Benchmarks feature.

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

Note These tables document the minimum object and field access recommended for Benchmarks in foundationConnect. Without these permissions in place, your users may experience errors. If you have additional fields added in a field set, those fields will need permissions as well. Make sure to review [Configure Community User Permissions on the Grantee Portal](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_permissions.htm&release=264.0.0&type=5 "Make sure your grantseekers, grantees, and System Administrators have the access they need to standard and custom objects and fields.") for additional permission recommendations.

- **[Benchmark Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_benchmarks.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Benchmark object in foundationConnect.
- **[Benchmark Update Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_benchmarks.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Benchmark Update object in foundationConnect.
- **[Recommendation Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fc_configure_gp_community_user_benchmarks.htm&release=264.0.0&type=5)**  
    Review the minimum required access for the Recommendation object in foundationConnect.

## Benchmark Permissions

Review the minimum required access for the Benchmark object in foundationConnect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Access to the Benchmark object and its fields are required only if you are using Benchmarks.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14850e205">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14850e211">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e205 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e211 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e205 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e211 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e205 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e211 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e205 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e211 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14850e300">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14850e306">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14850e312">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14850e318">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e300 ">Benchmark Type</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e306 ">FGM_Base__Benchmark_Type__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e312 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e318 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e300 ">Completed</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e306 ">FGM_Base__Completed__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e312 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e318 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e300 ">Completion Date</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e306 ">FGM_Base__Completion_Date__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e312 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e318 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e300 ">Description</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e306 ">FGM_Base__Description__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e312 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e318 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e300 ">Due Date</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e306 ">FGM_Base__Due_Date__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e312 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e318 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e300 ">Include in Agreement </td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e306 "> FGM_Base__Include_in_Agreement__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e312 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e318 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e300 ">Number Goal</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e306 ">FGM_Base__Number_Goal__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e312 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e318 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e300 ">Organization</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e306 ">FGM_Base__Organization__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e312 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e318 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e300 ">Percentage Goal</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e306 ">FGM_Base__Percentage_Goal__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e312 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e318 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e300 ">Request Number</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e306 ">FGM_Base__Request_Number__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e312 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e318 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e300 ">Request Update on Report</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e306 ">FGM_Base__Request_Update_on_Report__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e312 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e318 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e300 ">Required</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e306 ">FGM_Base__Required__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e312 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e318 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e300 ">Status</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e306 ">FGM_Base__Status__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e312 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e318 ">√</td>

              </tr>
            </tbody>
          </table>

## Benchmark Update Permissions

Review the minimum required access for the Benchmark Update object in foundationConnect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Access to the Benchmark Update object and its fields are required only if you are using Benchmarks.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14850e560">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14850e566">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e560 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e566 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e560 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e566 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e560 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e566 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e560 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e566 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14850e658">
                  <p style="margin-bottom:0;">Field Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14850e664">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14850e670">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14850e676">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e658 ">Amount Update</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e664 ">FGM_Base__Amount_Update__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e670 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e676 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e658 ">Benchmark</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e664 ">FGM_Base__Benchmark__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e670 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e676 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e658 ">Completed</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e664 ">FGM_Base__Completed__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e670 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e676 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e658 ">Date Updated</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e664 ">FGM_Base__Date_Updated__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e670 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e676 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e658 ">Grantee Report</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e664 ">FGM_Base__Grantee_Report__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e670 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e676 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e658 ">Long Narrative</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e664 ">FGM_Base__Long_Narrative__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e670 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e676 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e658 ">Number Completed</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e664 ">FGM_Base__Number_Completed__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e670 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e676 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e658 ">Number Update</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e664 ">FGM_Base__Number_Update__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e670 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e676 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e658 ">Percentage Completed</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e664 ">FGM_Base__Percentage_Completed__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e670 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e676 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e658 ">Percentage Update</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e664 ">FGM_Base__Percentage_Update__c</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e670 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e676 ">√</td>

              </tr>
            </tbody>
          </table>

## Recommendation Permissions

Review the minimum required access for the Recommendation object in foundationConnect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-foundation_connect-264-0-0-production-enus/e44eb1a5-9dbf-49b6-946a-c886194f2fd3/images/icon_note.png)

Note Access to the Recommendation object is required only if you are using Benchmarks.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14850e885">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14850e891">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e885 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e891 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e885 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e891 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e885 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e891 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e885 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d14850e891 ">

                </td>

              </tr>
            </tbody>
          </table>