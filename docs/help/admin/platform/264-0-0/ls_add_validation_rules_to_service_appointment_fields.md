---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6b376d9b2fd832b087d0cb3c2ac115115a851e637692840b0e8025e0b74c9fb
title: Add Validation Rules to Service Appointment Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_add_validation_rules_to_service_appointment_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_add_validation_rules_to_service_appointment_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 064c10255879141d5b3517c3ac25ce647e0a2c86618f6c18155be06045833b0d
description: Add validation rules to ensure that user inputs meet your requirements. You can also use validation rules to override the default error messages. For example, you can add a validation rule that enables users to save an appointment only after they enter a subject.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Add Validation Rules to Service Appointment Fields

Add validation rules to ensure that user inputs meet your requirements. You can also use validation rules to override the default error messages. For example, you can add a validation rule that enables users to save an appointment only after they enter a subject.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18261e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18261e68 ">To view field validation rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18261e68 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18261e68 ">To define or change field validation rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18261e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

When users save an appointment, Salesforce Scheduler checks if all the validation rules are met. If a rule isn’t met, Salesforce Scheduler shows the configured error message. This also applies when a service resource runs the **Start Appointment**, **End Appointment**, or **Accept Appointment** actions in the My Appointments console.

1. From the object management settings for service appointment, go to Validation Rules.
2. Click **New**.
3. Enter a rule name, error condition formula, and error message.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note To check your formula for errors, click **Check Syntax**.
4. Save your changes.