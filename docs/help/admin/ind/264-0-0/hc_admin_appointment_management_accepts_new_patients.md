---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 369c822f915c91e2ed13b2b7aefe19b44fcd1038b1d64e755f90d8ebd92e8c4c
title: Show Which Providers Accept New Patients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_accepts_new_patients.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_accepts_new_patients.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7b45470b6dcd955f7bd7eb8d65578a53d1aa29c5dad2e4e1db58734ece65b80
description: Help schedulers can find suitable providers faster by using healthcare facility network records. The Panel Status indicates whether the practitioner is accepting new patients.
products:
  - Health
release: "264"
---
# Show Which Providers Accept New Patients

Help schedulers can find suitable providers faster by using healthcare facility network records. The Panel Status indicates whether the practitioner is accepting new patients.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127781e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127781e66 ">To use Intelligent Appointment Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127781e66 ">Health Cloud Appointment Management</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Healthcare Facility Networks**.
2. Click **New**.
3. Enter a facility network name, practitioner facility, practitioner, and provider.
4. For Panel Status, select **Panel Open**.
5. To activate the healthcare facility network, select **Active**.
6. Save your changes.
    
    Practitioners reflect your changes after the next Provider Search data sync. To sync data manually, see [Synchronize Provider Search Data Manually](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_data_sync.htm&release=264.0.0&type=5 "The standard Data Processing Engine (DPE) definition automatically updates the Care Provider Searchable Field records used for Provider Search one time per day. If you’re testing your setup and don’t want to wait for the automatic data sync, use the on-demand manual data sync.").