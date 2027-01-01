---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b41b2635b790674caa11a661c2696258e90698fd4aef5f9e98a5c6db4aff031
title: Manage Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_program_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_program_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1106df130e87251f3304fe1c7e53ec7dcf94b1d5b39f68ef71942a22463f0603
description: Use the Programs tab to manage the relevant data about the programs a patient or member participates in that are tracked or monitored in Health Cloud.
products:
  - Health
release: "264"
---
# Manage Programs

Use the Programs tab to manage the relevant data about the programs a patient or member participates in that are tracked or monitored in Health Cloud.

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

The Programs tab contains information like start and end dates, reimbursement rates, and the role of the professional who’s interacting with the patient or member.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If you don’t see the User Role Field, Rate, Target, Unit of Measure, and Time Span fields, then you must add them to the page layout.

1. From the Health Cloud - Admin Home page, find and select the Programs tab, and then click **New**.
2. Select a record type for the new program and click **Continue**.
    
    Make sure the custom record types are available to users with your profile in Custom Record Type Settings.
3. Enter the following:
    
     
    | Field | Description |
    | --- | --- |
    | Program Name | Name of the program. |
    | User Role Field | Types of providers who qualify for reimbursement during a time period, if applicable. |
    | Rate | Reimbursement rate for the measurement period of a participant’s program. |
    | Target | Target time to spend with the patient or member for the measurement period. |
    | Start Date | Date when the program begins. |
    | End Date | Date when the program ends. |
    | Is Active | Select to activate the program. |
    | Unit of Measure | Unit of measurement for the time spent with the patient or member during the measurement period defined in the Target field. Valid values are Minutes and Seconds. |
    | Time Span | Measurement period for the program. Valid values are Annually, Monthly, Quarterly, and Weekly. |
    | Report Name | Name of the Analytics dashboard that uses this information. For example, CCM Dashboard. |
4. Save your work.