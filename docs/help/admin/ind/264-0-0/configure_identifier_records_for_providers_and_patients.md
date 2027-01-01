---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69b810f3edc0ac1a838ab569fc9092d918ce799a11d9b3e2df71d35250e4d19a
title: Configure Identifier Records for External Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_identifier_records_for_providers_and_patients.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_identifier_records_for_providers_and_patients.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abb3f5a1f98d4c2bc73eadbeaf685e5793583c691a58b8d5dc7d44d6fbc9c1d8
description: Identifier records map provider, patient, facility, and asset records in Health Cloud to corresponding records in an external scheduling system, such as an electronic health record (EHR) system.
products:
  - Health
release: "264"
---
# Configure Identifier Records for External Scheduling

Identifier records map provider, patient, facility, and asset records in Health Cloud to corresponding records in an external scheduling system, such as an electronic health record (EHR) system.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60354e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60354e66 ">To use Health Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60354e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Identifiers**.
2. Click **New**.
3. For Source System, enter `cerner`, `epic`, or `athena` to specify the external scheduling system to which the identifier record maps.
4. For Parent Record, select the Health Cloud object for which you want to create the identifier record. Then enter a specific record.
    
    For a healthcare practitioner record, the parent record is the Contact object. For a patient or facility record, the parent record is the Account object. For an asset record, the parent record is the Asset object.
    
    ![An identifier record for a facility](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/identifier_record_iam.png)
5. For ID Value, enter the value of the external system identifier.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note
    
    For facility identifier records (athenahealth departments), athenahealth systems require both a practice ID and a department ID. To fulfill this requirement, you must include the practice ID and department ID in the ID Value in this format: `ah-practice.id=xxx__sep__ah-department.id=xxx`.
6. Save your changes.

If you haven’t already done so, for provider scheduling, create a healthcare practitioner facility record that specifies a source system and operating hours. You typically create healthcare practitioner facility records when you set up Provider Search. To display times in the correct timezones, Intelligent Appointment Management uses the operating hours you specify in healthcare practitioner facility records. During appointment scheduling, Intelligent Appointment Management shows time slots in the time zone of the logged-in user. See [Connect Healthcare Practitioners with Facilities](https://help.salesforce.com/s/articleView?id=ind.create_healthcare_practitioner_facility_records.htm&release=264.0.0&type=5 "Define the relationship between a practitioner and a facility or organization by creating a healthcare practitioner facility record to represent the set of services that a practitioner provides at that facility or for that organization.").

After you’re done updating identifiers and the healthcare practitioner facility record, synchronize Provider Search data. See [Synchronize Provider Search Data Manually](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_data_sync.htm&release=264.0.0&type=5 "The standard Data Processing Engine (DPE) definition automatically updates the Care Provider Searchable Field records used for Provider Search one time per day. If you’re testing your setup and don’t want to wait for the automatic data sync, use the on-demand manual data sync.").