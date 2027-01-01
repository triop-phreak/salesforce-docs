---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd054496e299a98c89a8c586af6b71afd31f2ddcdce1d596df7c9f901a3323ba
title: Create Work Type Code Set Bundles for Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_work_type_code_set_bundle_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_work_type_code_set_bundle_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7fbee821dcf30337103e078acd4eefa71191129d20c094cc6ad466cc6055e29
description: When you set up Intelligent Appointment Management, work type code set bundles map visit types to code set bundles, which describe the work in the scheduling system.
products:
  - Health
release: "264"
---
# Create Work Type Code Set Bundles for Scheduling

When you set up Intelligent Appointment Management, work type code set bundles map visit types to code set bundles, which describe the work in the scheduling system.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81703e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81703e66 ">To use Health Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81703e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

Create work type code set bundles if:

- You use Salesforce Scheduler as your scheduling system for booking appointments.
- Your external scheduling system uses codes for service types, appointment types, service categories, or other data. Before you create the work type code set bundles, create a code set and a code set bundle for each type of data.
- You specify a flow to trigger when a specific work type is selected.

Standardization of definitions and concepts is essential in healthcare, which is why we have code sets and code set bundles. A code set is system-defined code that represents a concept in the context of its system. A code set bundle is a collection of code sets across different systems and versions that all represent the same real-world concept.

Work type code set bundles capture visit type details, including scheduling system, service provided, and any visit type custom flows. For example, an appointment for an endoscopy procedure booked through an external scheduling system is represented with codes that indicate the appointment type, and the service type and category. The procedure requires a patient to keep their stomach empty for four to eight hours beforehand and avoid certain medications in the preceding week. You can create a custom screen flow that lists the visit requirements and configure it for the endoscopy visit type using the Flow Name field. During a patient call, when your user selects endoscopy as the visit type, the procedure requirements are displayed and your user can share the details with the patient.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important If you use Salesforce Scheduler as the scheduling system for booking appointments, creating a Work Type Code Set Bundle record is mandatory.

1. In the App Launcher, find and select **Work Type Code Set Bundles**.
2. Select **New**.
3. Enter a name for your Work Type Code Set Bundle record. For example, Physiotherapy.
4. For **Parent**, specify the visit type for which you're choosing a scheduling system.
5. For **Scheduling System**, specify whether the availability data for this visit type is in Salesforce Scheduler or an external system.
    
    - To specify Salesforce Scheduler, select **Salesforce**.
    - To specify an external EHR system, select **External**.
    
    ![Work Type Code Set Bundle record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/wtcsb_salesforce.png)
6. If you selected an external scheduling system, specify the appointment type, service type, and service category. Select the code set bundle you created for each type of data.
    
    The appointment type corresponds to a visit type, which is the reason for a visit.
7. To trigger a flow when the specified visit type is selected, enter the name of the flow.
8. Save your changes.

#### See Also

- [Code Sets and Code Set Bundles](https://help.salesforce.com/s/articleView?id=ind.code_sets_and_code_set_bundles.htm&release=264.0.0&type=5 "Having accurate information and standardized definitions is vital for the healthcare industry. For example, a patient who is transferred from one provider to another faces serious consequences if both providers differ in their interpretation of the patient’s data. To avoid this scenario, the healthcare industry uses terminology systems that standardize the definitions of various situations and clinical data. These systems consist of subunits that the industry terms Coding, Codeable Concept, and Value Set.")