---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 620deb84236fdfdf451eec07ddd6e7b724530c9f91b69e3e5c2709722424d597
title: Configure Picklist Values and Assign Field-Level Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_add_cpstatus_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_add_cpstatus_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84924e836e58df3b3e5d15b8c62f86ad3f9068100151b92be452587099fb3faf
description: Add the picklist values for the various fields on the Collection Plan, Case, and Case Proceeding objects, and assign field-level access. Enable Business Rule Engine components.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Picklist Values and Assign Field-Level Access

Add the picklist values for the various fields on the Collection Plan, Case, and Case Proceeding objects, and assign field-level access. Enable Business Rule Engine components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17514e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17514e66 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17514e66 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Collections and Recovery Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17514e66 ">To add picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17514e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17514e66 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17514e66 ">
              <p>Collections and Recovery Admin</p>
              <p>AND</p>
              <p>Manage Profiles and Permission Sets permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application permission</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that you have [set up case management for Collections and Recovery](https://help.salesforce.com/s/articleView?id=ind.collections_configure_case_management.htm&language=en_US).

1. To help collections specialists to create a case for a collection plan, [assign read and edit access to the Case Source field on the Case object](https://help.salesforce.com/s/articleView?id=ind.collections_enable_fls_case_object.htm&language=en_US).
2. [Add Active and Pending as picklist values to the Status field on the Collection Plan object](https://help.salesforce.com/s/articleView?id=platform.fields_picklist_add_values.htm&language=en_US).
    
    Collections specialists can create a case of type Legal for a collection plan only if the collection plan status is Active or Pending. If you change these status values to any other similar terms, make sure that you make these changes in the prebuilt expression template, Determine Case Eligibility for Legal Proceedings. Clone this expression set template, and update the CollectionPlanActiveStatus and CollectionPlanPendingStatus values.
3. [Add Legal as a picklist value to the Type field on the Case object](https://help.salesforce.com/s/articleView?id=platform.fields_picklist_add_values.htm&language=en_US).
    
    If you change this picklist value from Legal to any other similar term, make sure to customize the Collections: Create Case and Related Case Proceeding Records prebuilt flow to reflect this change. This flow checks if the case type is Legal, and then creates case proceeding and case proceeding participant records.
4. To help collections specialists update a case proceeding record for a legal case created for a collection plan, [assign read and edit access to the Type and Subtype fields on the Case Proceeding object](https://help.salesforce.com/s/articleView?id=ind.collections_enable_fls_case_object.htm&language=en_US).
5. [Add Email, Phone, Meeting, and any other type of interaction that you want to have with a customer as picklist values to the Type field on the Event object](https://help.salesforce.com/s/articleView?id=platform.fields_picklist_add_values.htm&language=en_US).
6. To help collections specialists create a collections interaction event, [assign read and edit access to the Type field on the Event object](https://help.salesforce.com/s/articleView?id=ind.collections_enable_fls_case_object.htm&language=en_US).
7. To enable collections specialists or collections managers transfer cases to different users, assign the Transfer Cases permission to the collections specialist and collections manager profiles.
    1. In Setup, find and select **Profiles**.
    2. Click the profile that you want to edit.
    3. Click **Edit**.
    4. Under General User Permissions, select **Transfer Cases**.
        
        Make sure that you assign this permission to the collections specialist user profile. This profile is often used in managing collection plans and their related cases.
8. [Enable Business Rules Engine components](https://help.salesforce.com/s/articleView?id=ind.collections_enable_bre_components.htm&language=en_US).