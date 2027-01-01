---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c893d77659b08518813cc2531e83665c361b2b77d86a4830fdef2abe488f3ae
title: Add a Medication During a Home Visit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_add_medications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_add_medications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04673f1bd703cc1a44a1ca90cfad540e30ea59ddb7d59506569629a665fc255c
description: Improve patient safety and health outcomes by adding and updating medications for your patients during a home visit. Use the Field Service Mobile app to search for and add medications, and update dosage, route, and other important medication details.
products:
  - Health
release: "264"
---
# Add a Medication During a Home Visit

Improve patient safety and health outcomes by adding and updating medications for your patients during a home visit. Use the Field Service Mobile app to search for and add medications, and update dosage, route, and other important medication details.

### Required Editions

If you face any connectivity issue when you search for medications during your home visit, don’t worry, we’ve got you covered. The Field Service Mobile app enables you to temporarily add an Offline Medication record and also prompts you to enter proper notes for future reference. When the app is back online, refer your notes and update the offline record to the exact medication.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, the Home Health Add-on license, and the Field Service mobile app</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120881e45">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e45 ">To add medications:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e45 ">Home Health Clinician</td>
          </tr>
        </tbody>
      </table>

Prerequisite: You must have the Field Service mobile app installed on your device.

1. Open the Field Service mobile app.
2. Tap a visit on the Schedule tab and see its details.
3. To see the patient’s clinical data and preferences, tap **Actions**, and then select **Patient Details**.
4. Go to the Medication List tab, and then tap **Add**.
5. Do one of the following:
    - Search for and select the medication that you want to add from the Medicine field.
    - If you’re unable to search for the medication, add an Offline Medication record by providing specifications about the medication that you intend to add in the Additional Instructions field.
6. Enter the dosage, prescription, and other details for the medication.
7. Save your changes.
    
    That’s it. The patient’s medication list now includes the new medication. For an offline medication, don’t forget to revisit and update the **Offline Medication** record with the new medication details when the app is back online.

#### See Also

- [_Salesforce Help_: Medication Management and Medication Review](https://help.salesforce.com/s/articleView?id=sf.medication_management_medication_review_overview.htm&language=en_US)