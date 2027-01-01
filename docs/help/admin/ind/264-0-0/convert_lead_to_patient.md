---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93c2d8e5cb37d2e367fa624071c7dd411a636bb1901b4102186b891ff95cd25d
title: Create Patients from Leads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/convert_lead_to_patient.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.convert_lead_to_patient.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6a253720ca47426db03ee5ebbbd94e7101a7b5bd1ffb437ec5a55a3ae60fcfa
description: Create patients from leads that are already in Salesforce.
products:
  - Health
release: "264"
---
# Create Patients from Leads

Create patients from leads that are already in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114252e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114252e69 ">To convert leads:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114252e69 ">Convert Leads</td>

          </tr>
        </tbody>
      </table>

The Lead list view shows all the lead records that your company has created in Salesforce or imported into Salesforce through integration with an EHR system.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note To create a patient from a lead, use the Convert to Patient button on the Leads list view. Don’t use the Convert button on the Lead Detail page. It converts the lead to other record types, such as accounts or contacts not associated with Health Cloud.

You can create patients from the Health Cloud console. You can also use the Health Cloud - Worklist app.

1. From the worklist or the console, select **Leads**.
2. In the **Lead Views** section, select a list view from the dropdown list to go directly to that list page, or click **Create New View** to define your own custom view.
3. Select one or more lead records to convert into patient records.
4. Click the **Convert to Patient** button.
5. Review any duplicate patients. If there are no duplicates, click **Next**.
    
    Before converting a lead, Salesforce checks for and lists records that contain duplicate values. The values in the Source System ID, Source System, and Medical Record Number fields must be unique. Also, the values in these fields can’t be associated with an existing Account record and must be associated with a valid record type. Duplicate records must be resolved before they can be converted.
    
    You can still continue with the conversion process for leads without duplicates. Make note of which records need correcting, continue with conversion process, and correct the duplicates later, typically in the source system.
6. Optionally, type a name in the text box to search for and select the name of the care coordinator to assign to the patients.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you don’t assign a care coordinator during this step, you can assign one later in the Case Team section of the Care Plan case record. You can also have your admin create automatic case assignment rules.
7. Click **Next**.
8. If your admin has enabled you to create multiple care plans, select the record type to use for the primary care plan.
    
    A primary care plan is created for every patient during the conversion process and added to the patient account. If your admin has enabled the ability to create multiple care plans, you can add other care plans in the future.
    
    The Care Plan field on Account is automatically populated at the time of initial conversion. Your admin can set up a different process for updating that field, and create workflows for managing multiple open and closed care plans.
9. Review the list of patients and the assigned coordinator, if one is assigned, and click **Convert** to finalize the conversion process.