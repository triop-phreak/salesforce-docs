---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c275003644bf5477b5b15d53904f346c4cbd2bf48b07884cedd599ecc5d00735
title: Assign Permission Sets to Life Sciences Customer Engagement Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_assign_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_assign_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d75b88146504ea1fe10bfb0323f676bec5bbcf0fd833f77742bebfe7a3c632ee
description: To work with Life Sciences Cloud for Customer Engagement, users need the appropriate permission sets and permission set licenses. The Permission Sets page in Setup describes each permission set and shows the permission set license related to each permission set.
products:
  - Life Sciences
release: "264"
---
# Assign Permission Sets to Life Sciences Customer Engagement Users

To work with Life Sciences Cloud for Customer Engagement, users need the appropriate permission sets and permission set licenses. The Permission Sets page in Setup describes each permission set and shows the permission set license related to each permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49262e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49262e66 ">To assign permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49262e66 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

Prerequisite: [Add Life Sciences Users](https://help.salesforce.com/s/articleView?id=ind.lsc_add_new_users.htm&release=264.0.0&type=5 "You can add internal Life Sciences users one at a time or in batches of up to 10 users.")

In Setup, you can assign permission sets to users in a few ways. When you assign a permission set to a user, the permission set license is automatically assigned to the user.

- From the Company Information page, you can select a permission set license to view its details and assign it to multiple users.
- From the Permission Sets page, you can select a permission set to view its details and assign it to multiple users.
- From the Users page, you can select a user to view his or her details and assign multiple permission set licenses and permission sets to the user.

These permission sets are available by default in Life Sciences Cloud for Customer Engagement.

 
| **Permission Set Label (API Name)** | **Description** |
| --- | --- |
| Life Sciences Commercial Admin (LifeSciencesCommercialAdmin) | Provides access to Customer Engagement features, data model objects, and metadata objects. |
| Life Sciences Field Sales Representative (LifeSciencesFieldSalesRepresentative) | Provides Field Sales Representatives access to the Customer Engagement features and objects they require for their role. |
| Life Sciences Field Medical (LifeSciencesFieldMedical) | Provides Field Medical Users access to the Customer Engagement features and objects they require for their role. |
| Life Sciences Key Account Management (LifeSciencesKeyAccountManagement) | Provides Key Account Managers access to the Customer Engagement features and objects they require for their role. |
| Life Sciences Core (LifeSciencesCore) | Provides access to Apex classes in the Life Sciences Cloud for Customer Engagement package that are required to use Customer Engagement. Assign this permission set to all Life Sciences Customer Engagement users, including admins, field sales representatives, key account managers, and field medical users. |
| Access Presentation Player for Digital Experiences (AccessPresentationPlayerDigital Experience) | Provides access to specific Apex classes for Digital Experience users of the presentation player. |
| Access Remote Engagement for Digital Experiences (AccessRemoteEngagementDigitalExperience) | Provides access to specific Apex classes for Digital Experience users of remote engagement. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Make sure to assign the Life Sciences Core permission set to all users.

Life Sciences Cloud mobile app users need the View DeveloperName system permission to log in and download metadata. This permission is enabled by default for the Standard User profile and profiles cloned from it. For users with other profiles, enable the permission through their profile or an assigned permission set. The View Setup and Configuration permission isn’t required for the mobile app login.

1. Assign the appropriate permission sets to your users via the Permission Sets or Users pages.
2. Add more permission sets depending on the features you want to make available to each user.
3. Save your changes.