---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e864ec78c4d5e019ca2b13e4fc522ab7ea5221db23ec6d360f4f9ac70a8c4013
title: Configure Support Process and Record Types for the Medical Inquiry Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_inquiries_set_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_set_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c0a250bf1cc0fc03683eb2186ed5dd92ec9e134880cf1e2efb0d333008230f9
description: Create support process and record types for the objects used in the medical inquiry workflow. Assign profiles and page layouts to the record types to determine which one apply when users create, edit, or view records.
products:
  - Life Sciences
release: "264"
---
# Configure Support Process and Record Types for the Medical Inquiry Workflow

Create support process and record types for the objects used in the medical inquiry workflow. Assign profiles and page layouts to the record types to determine which one apply when users create, edit, or view records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d206766e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206766e66 ">To set up record types and support processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206766e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Every medical inquiry relies on the Case and Inquiry objects working together. By creating a Medical Inquiry record type on both objects, you keep them in sync and ensure they behave as one. This alignment provides a unified flow for routing rules, path components, and analytics. Maintaining matching record types ensures a consistent context and simplifies the user experience, as the system creates both the parent Case and child Inquiry records simultaneously.

- Case (Parent Record): Handles routing to MSL queues and reporting. The Medical Inquiry record type on the Case object works with the support process to drive the specific status ladder: Draft, Signed, Submitted, Assigned, and Responded.
- Inquiry (Feature Container): Holds specific data such as the HCP digital signature and response channel preferences. The Medical Inquiry record type on the Inquiry object controls the page layouts, stage paths, and related lists visible to sales representatives and MSLs.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important To ensure that the Medical Inquiry workflows run as expected, use the same record type names for both the Case object and the Inquiry object.

Prerequisite: [Define case statuses for medical inquiries](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_define_case_status.htm&type=5&language=en_US).

1. To configure a tailored workflow with specific stages, create a support process for medical inquiries.
    1. From Setup, in the Quick Find box, enter and select **Support Processes**.
    2. Click **New**.
    3. From Existing Support Process, select **Master**.
    4. Enter a name and description for the support process, and save your changes. We recommend naming the support process Medical Inquiry.
    5. Save your changes.
    6. Select the **Draft**, **Signed**, **Submitted**, **Assigned**, and **Responded** case statuses.
    7. Set **Draft** as the default.
    8. Save your changes.
2. For the Case object, [create a record type](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US) using the following details.
    - Enter Medical Inquiry as the name.
    - Associate the **Medical Inquiry** support process that you created earlier.
    - Select the profiles that need access to this record type. For example, Sales Representative and Medical Science Liaison.
    - Assign the appropriate page layout for the Case record type.
3. For the Inquiry object, [create a record type](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US) using the following details.
    
    Make sure that the Inquiry object's record type name is the same as the Case object's record type name.
    
    - Enter Medical Inquiry as the name.
    - Select the same profiles that you selected earlier for the Case record type. For example, Sales Representative and Medical Science Liaison.
    - Assign the appropriate page layout for the Inquiry record type. Make sure that the layout includes the stage path and Inquiry Question Answer related list.
4. [Assign record type to profiles](https://help.salesforce.com/s/articleView?id=platform.ls_assign_record_types_to_profiles.htm&type=5&language=en_US).
5. Make sure that both the Inquiry and Case objects have the master record type assigned to the proper layout.
    1. From Setup, select **Object Manager**.
    2. Find and select the Case object.
    3. Go to Case Page Layouts, and then click **Page Layout Assignments**.
    4. Click **Edit Assignment**.
    5. Assign the page layout to the master record type for each profile.
    6. Save your changes.

#### See Also

- [_Salesforce Help_: Create and Submit a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_inquiry.htm&type=5&language=en_US)
- [_Salesforce Help_: Review and Respond to a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_respond_inquiry.htm&type=5&language=en_US)