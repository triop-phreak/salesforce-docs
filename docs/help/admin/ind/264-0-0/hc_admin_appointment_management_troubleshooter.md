---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8931a38b9e71263d6158d557e6f487bb4a414fcc4e6c2e4899462db41c984fb5
title: Troubleshoot Intelligent Appointment Management Setup Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_troubleshooter.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_troubleshooter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c594d0b56ca1e66c05ae78317022a6b5e9723cd9e684b81538c57b6a6aff96a3
description: Save time during implementation and resolve configuration issues that come up later by running Health Cloud Troubleshooter. This diagnostic tool helps you verify that required records are set up correctly and that users have the relevant permissions. It identifies and fixes invalid data, missing data, and missing permissions.
products:
  - Health
release: "264"
---
# Troubleshoot Intelligent Appointment Management Setup Issues

Save time during implementation and resolve configuration issues that come up later by running Health Cloud Troubleshooter. This diagnostic tool helps you verify that required records are set up correctly and that users have the relevant permissions. It identifies and fixes invalid data, missing data, and missing permissions.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123853e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123853e69 ">To use Health Cloud: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123853e69 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

To troubleshoot Intelligent Appointment Management, Intelligent Appointment Management must be enabled.

Keep in mind that Troubleshooter doesn’t identify every possible issue. For example, Troubleshooter doesn’t diagnose configuration issues related to self-scheduling. To get help investigating issues not detected by Troubleshooter, contact Salesforce Customer Support.

1. From Setup, find and select the Troubleshooter for Health Cloud.
2. Troubleshoot data setup.
    
    1. Click **Record Validation**.
    2. Select a scheduling system, and enter a practitioner and facility. Optionally enter a patient and work type. Then click **Validate**.
    3. To fix missing or invalid data, click links to records. For details about setting up records, click the Help links in the search criteria.
    
    ![Health Cloud Troubleshooter validation results that include missing account facility data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_admin_appointment_management_troubleshoot_records.png)
3. Troubleshoot data access.
    
    1. Click **Object Access and Field Permissions**.
    2. Enter a context and a user. Then click **Check Access**.
    3. Assign missing object access and field permissions to the specified user.
    
    ![Health Cloud Troubleshooter data access results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_admin_appointment_management_troubleshoot_access.png)