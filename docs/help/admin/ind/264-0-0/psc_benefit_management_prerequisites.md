---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1b7e2043b1e04171e2d26d602c66c25330966f4a2e069fd8829e860c84c5c7b
title: Benefit Management Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_benefit_management_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_benefit_management_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70970abb62cac1936658ee24508162f524d57226192fc84e7d1875195ccfd24e
description: Before you set up benefit management in Public Sector, complete the prerequisites.
products:
  - Public Sector
release: "264"
---
# Benefit Management Prerequisites

Before you set up benefit management in Public Sector, complete the prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Enable Standard Omnistudio Runtime

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51043e81">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51043e81 ">To enable Omnistudio settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51043e81 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

To enable standard Omnistudio runtime, turn off the Omnistudio managed package runtime.

1. From Setup, in the Quick Find box, enter Omnistudio Settings, and then select **Omnistudio Settings**.
2. Disable Managed Package Runtime.

## Enable Program and Benefit Management

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51043e152">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51043e152 ">To enable program and benefit management settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51043e152 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Benefit, and then select **Program and Benefit Management Settings**.
2. Turn on Create and manage your programs, benefits, and goals.
3. Select **Benefit Disbursement Settings**, and then turn on Create and manage benefit disbursements.

## Turn on Discovery Framework

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51043e225">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51043e225 ">To enable Discovery Framework:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51043e225 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Discovery Framework, and then, under Assessments, select **General Settings**.
2. Turn on Discovery Framework.

## Enable Case Referrals

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51043e289">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51043e289 ">To enable case referrals:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51043e289 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Program and Case Management, and then select **Case Referrals Settings**.
2. Turn on Create and manage referrals.

## Turn on Document Checklist Items

See [Set Up Document Checklist Items in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_document_tracking_approvals.htm&release=264.0.0&type=5 "Turn on document checklists, assign permissions, customize page layouts, and configure document types to store data extracted from documents submitted by constituents.").

## Enable Interaction Summaries

See [Set Up Interaction Summaries](https://help.salesforce.com/s/articleView?id=ind.psc_interaction_summaries.htm&release=264.0.0&type=5 "Enable interaction summaries and enhanced notes interface. Add the Interaction Summaries component to the Lightning record page of relevant objects, such as Case. Then, give users access to interaction summaries, enable interest tags, and configure field-level security on the Interaction Notes Published field so that users can publish the notes.").

## Enable Group Membership

See [Set Up Group Membership](https://help.salesforce.com/s/articleView?id=ind.group_membership_set_up.htm&type=5&language=en_US).

## Set Field-Level Security

Give users access to fields that aren't visible by default so that the fields are available for application intake. See [Modify Field Access Settings](https://help.salesforce.com/s/articleView?id=platform.modifying_field_access_settings.htm&type=5&language=en_US) and [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&type=5&language=en_US).

1. On the Contact Profile object, make Ethnicity, Highest Education Level, Location, Primary Citizenship Type, and Race visible to all profiles.
2. On the Party Expense object, make End Date time visible to all profiles.
3. On the Person Disability object, make Start Date, Status, Type, Verification Date, and Verified By visible to all profiles.

## Assign Permissions for Benefit Management

1. Assign the Author Apex permission and these permission sets to admins who configure benefit management.
    
    - Dynamic Assessment Access
    - OmniStudio Admin
    - Rule Engine Designer
    
    Alternatively, assign the admins the Public\_Sector\_Solutions\_Admin permission set group to assign them the required permission sets. The permission set group also provides access to additional common features that the admins can set up for users.
2. Assign these permission sets to application reviewers and other users who work with benefit applications.
    
    - Benefit Disbursement Access
    - Case Referral
    - Decision Explainer Service Access
    - Industries Assessment
    - Document Checklist
    - Dynamic Assessment Access
    - Group Membership
    - Interaction Summary
    - OmniStudio User
    - Program and Benefit Management Access
    - Rule Engine Runtime
    
    Alternatively, assign the users the Benefit\_Management\_Caseworker permission set group to assign them the required permission sets. The permission set group also provides access to additional common features.

See [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.") and [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.").

## Create an Application Record Type and Configure Usage-Based Pricing

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51043e572">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51043e572 ">To create or change record types:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51043e572 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in Object Manager, select **Individual Application**.
2. Select **Record Types**, and then click **New**.
3. For Existing Record Type, select **Master**.
4. Enter a record type label, such as Benefit Assistance, that's unique within the object, and then press Tab to autofill the record type name.
5. Optionally, enter a description.
6. Activate the record type.
    
    For information on how to make the record type available to users, see [Create Record Types for License and Permit Applications](https://help.salesforce.com/s/articleView?id=ind.psc_create_record_type_for_each_license.htm&type=5&language=en_US).
7. Click **Next**, and then save your changes.
8. From Setup, in the Quick Find box, enter Usage Based Pricing, and then select **Usage Based Pricing**.
9. Click **New Application RecordType Config**.
10. Enter a label.
11. For Application Usage Type, select **Benefit Assistance**.
12. For Object Name, select **Individual Application**.
13. For Record Type Name, enter the name that you entered earlier.
14. Save your changes.

## Define Benefits and Benefit Types

See [Create Programs, Benefit Types, and Benefits](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_create_programs_benefits.htm&type=5&language=en_US).