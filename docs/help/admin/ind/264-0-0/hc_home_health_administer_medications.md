---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e838cd7591bed38489bfe774b01417669edb1ff9ddfb3e735a1165bce692b86d
title: Administer Medications to Patients During Home Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_administer_medications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_administer_medications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75b6566dab336749cdf3abcbefd1b5ce626eff10b156743085d2ccaf51a350b9
description: As a clinician, improve patient safety, medication adherence, and health outcomes by administering medication effectively. When a patient’s care service routine requires you to administer medication, you see the task listed under the home visit in the Field Service Mobile app. Use the app to specify the medication details and track the task completion for future reference.
products:
  - Health
release: "264"
---
# Administer Medications to Patients During Home Visits

As a clinician, improve patient safety, medication adherence, and health outcomes by administering medication effectively. When a patient’s care service routine requires you to administer medication, you see the task listed under the home visit in the Field Service Mobile app. Use the app to specify the medication details and track the task completion for future reference.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67569e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67569e63 ">To administer medications:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67569e63 ">Home Health Clinician</td>

          </tr>
        </tbody>
      </table>

Prerequisite: You must have the Field Service mobile app installed on your device. The tab, work plan, and work step names depend on how your Salesforce admin configures your org and mobile app. Reach out to your Salesforce admin if you need help.

1. Open the Field Service mobile app.
2. Tap a visit on the Schedule tab and see its details.
3. Under Work Plans, select the medication administration work step and review the details.
4. Tap the flow action icon of the medication administration work step.
5. Select the medication to administer.
6. Enter the dosage details, start date, and end date.
7. Enter additional instructions for the medication.
8. Tap **Next**.
    
    The status of the medication administration step changes to Completed. Home Health creates the medication administration and patient medication dosage records in the background.

#### See Also

- [_Salesforce Help_: Set Up Medication Administration and Management for Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_medication_administration.htm&type=5&language=en_US)