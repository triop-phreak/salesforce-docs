---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13f252ec8550ab0f6d81eb3f2c84e5b204c99baa5e6e9cec94683d204214f5c2
title: Connect Healthcare Practitioners with Facilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_healthcare_practitioner_facility_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_healthcare_practitioner_facility_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64ea6d468e2d41567de614f0136c0214fdeb1c501d17ee6370b55515457017ea
description: Define the relationship between a practitioner and a facility or organization by creating a healthcare practitioner facility record to represent the set of services that a practitioner provides at that facility or for that organization.
products:
  - Health
release: "264"
---
# Connect Healthcare Practitioners with Facilities

Define the relationship between a practitioner and a facility or organization by creating a healthcare practitioner facility record to represent the set of services that a practitioner provides at that facility or for that organization.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28072e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28072e66 ">To use Health Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28072e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

A healthcare practitioner facility record specifies the facility’s account record and the practitioner’s contact record. Create multiple records if a practitioner works for more than one facility or organization.

If the healthcare practitioner provides primary care to the patient, make sure you select the Primary Care Physician checkbox.

1. From the App Launcher, find and select **Healthcare Practitioner Facilities**.
2. Click **New**.
3. For Practioner Facility Name, enter a name such as Dr Meera Kaling at StayHealthy Hospital. We recommend you establish this naming convention or a similar naming convention for these records.
4. Select **Active**.
5. For Account, specify the account associated with the practitioner facility.
6. For Practitioner, specify the practitioner that works at the facility. If you created a person account for the practitioner, select it in this field. Otherwise select the practitioner's contact record.
7. If the facility is the practitioner's primary facility, select **Primary Facility**.
8. If the practitioner provides primary care, select **Primary Care Physician**.
9. Add other relevant information, and then save your changes.

#### See Also

- [Synchronize Provider Search Data Manually](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_data_sync.htm&release=264.0.0&type=5 "The standard Data Processing Engine (DPE) definition automatically updates the Care Provider Searchable Field records used for Provider Search one time per day. If you’re testing your setup and don’t want to wait for the automatic data sync, use the on-demand manual data sync.")
- [Set Up Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=ind.appointment_scheduling_system_salesforce_scheduler.htm&release=264.0.0&type=5 "You can book and manage patient appointments by using Salesforce Scheduler with Intelligent Appointment Management. Set up the data required to schedule providers and assets, such as service territories and resources, shifts and operating hours, and engagement channels.")