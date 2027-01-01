---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f846af6789ec359770eeb932de8c5df2586484bf5b91a0154b516afa5c39734
title: Social Insurance Claim Flows Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_social_insurance_claim_flow_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_social_insurance_claim_flow_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a76f14cf0961595db2164abc964613c9657dd37582231ae684beae526048594
description: Before you set up social insurance claim flows in Public Sector, complete the prerequisites.
products:
  - Public Sector
release: "264"
---
# Social Insurance Claim Flows Prerequisites

Before you set up social insurance claim flows in Public Sector, complete the prerequisites.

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
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77968e84">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77968e84 ">To enable Omnistudio settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77968e84 ">Customize Application</td>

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
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77968e155">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77968e155 ">To enable program and benefit management settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77968e155 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Benefit, and then select **Program and Benefit Management Settings**.
2. Turn on Create and manage your programs, benefits, and goals.
3. Select **Benefit Disbursement Settings**, and then turn on Create and manage benefit disbursements.

## Enable Provider Management

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77968e228">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77968e228 ">To enable provider management settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77968e228 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Provider Management, and then select **Provider Management Settings**.
2. Turn on Provider Management: Let users manage a network of providers, their facilities, and their specialties.
3. Turn on View Healthcare Details: Let users see healthcare-specific details for providers.

## Enable Person Accounts

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77968e298">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77968e298 ">To enable person accounts:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77968e298 ">Customize Application AND View All Profiles</td>

            </tr>
          </tbody>
        </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)

Important You can’t turn off Person Accounts after they’re enabled. Before enabling Person Accounts, use a sandbox to preview how they affect your Salesforce org.

1. From Setup, in the Quick Find box, enter Person Accounts, and then select **Person Accounts**.
2. Acknowledge the implications of using person accounts.
3. Verify that the Account object has at least one record type.
4. Verify that user profiles that have Read permission on Accounts also have Read permission on Contacts.
5. Set the org-wide default sharing for Contacts to **Controlled by Parent** or set the sharing settings for Accounts and Contacts to **Private**.
6. Turn on Person Accounts.
    
    Salesforce creates the person account record type. If needed, create additional record types for Person Accounts.
7. Assign the person account record type to user profiles.

## Turn on Discovery Framework

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77968e408">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77968e408 ">To enable Discovery Framework:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77968e408 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Discovery Framework, and then, under Assessments, select **General Settings**.
2. Turn on Discovery Framework.

## Assign Permissions

Assign these permission sets to anyone who sets up social insurance claim flows:

- Benefit Disbursement Access
- Dynamic Assessment Access
- OmniStudio Admin
- Program and Benefit Management Access
- Provider Management Access
- Public Sector Access

Alternatively, assign the admins the Public\_Sector\_Solutions\_Admin permission set group to assign them the required permission sets. The permission set group also provides access to additional common features that the admins can set up for users.

See [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.") and [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.").

## Set Field-Level Security

Give users access to fields that aren't visible by default for the social insurance claim flows. See [Modify Field Access Settings](https://help.salesforce.com/s/articleView?id=platform.modifying_field_access_settings.htm&type=5&language=en_US).

On the Account object, make Gender Identity visible to the required profiles.

## Configure Application Types for Workers’ Compensation Claims

For the Application Type field on the Individual Application object, create the picklist values Filed Claim and Acknowledged Claim. When an employee files a workers’ compensation claim through the guided flow, the flow creates an individual application whose type is Filed Claim. When the employer responds to the claim through the guided flow, the flow creates an individual application whose type is Acknowledged Claim.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77968e564">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77968e564 ">To create picklist values:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77968e564 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From the object management settings for individual applications, go to **Fields & Relationships**.
2. Select **Application Type**.
3. For Application Type Picklist Values, click **New**.
4. In the text box, on separate lines, enter Filed Claim and Acknowledged Claim.
5. Save your changes.

## Create an Application Record Type and Configure Usage-Based Pricing

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77968e655">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77968e655 ">To create or change record types:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77968e655 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in Object Manager, select **Individual Application**.
2. Select **Record Types**, and then click **New**.
3. For Existing Record Type, select **Master**.
4. Enter a record type label, such as Social Insurance, that's unique within the object, and then press Tab to autofill the record type name.
5. If necessary, enter a description, and then activate the record type.
    
    For information on how to make the record type available to users, see [Create Record Types for License and Permit Applications](https://help.salesforce.com/s/articleView?id=ind.psc_create_record_type_for_each_license.htm&type=5&language=en_US).
6. Save your changes.
7. From Setup, in the Quick Find box, enter Usage Based Pricing, and then select **Usage Based Pricing**.
8. Click **New Application RecordType Config**.
9. For Label, enter a name for the record.
10. For Application Usage Type, select **Benefit Assistance**.
11. For Object Name, select **Individual Application**.
12. For Record Type Name, enter the name that you entered earlier.
13. Save your changes.

## Create Records for Typeahead Search

The File a Claim flow requires constituents to search for and select their employer, healthcare provider, and the type of injury. For the search functionality to work as intended, ensure that you create these records.

- Business accounts for employers who participate in your workers’ compensation program
- Healthcare provider records for medical practitioners and hospitals who are authorized to issue certificates of capacity to constituents
- Code sets for the different types of injuries that your workers’ compensation program covers