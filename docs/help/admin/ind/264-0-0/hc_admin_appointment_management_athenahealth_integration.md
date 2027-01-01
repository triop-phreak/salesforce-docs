---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 493fd7a89b8b8678f04b85a594e091c49fb3da04c8ea0b616faba74c0c061515
title: athenahealth Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_athenahealth_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_athenahealth_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c0c09f5017845a8212219ca21080731b212bdcc30340b03d8580e17029d6ab6
description: To manage athenahealth patient data and appointment scheduling, connect Health Cloud and athenahealth by using the athenahealth Integration Client MuleSoft app.
products:
  - Health
release: "264"
---
# athenahealth Integration

To manage athenahealth patient data and appointment scheduling, connect Health Cloud and athenahealth by using the athenahealth Integration Client MuleSoft app.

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

## Scheduling

The athenahealth Integration Client app connects to the Appointment Scheduling Process API to help schedule, modify, and cancel appointments. The app interacts with athenahealth's proprietary scheduling API endpoints and handles authentication, request formatting, and data translation. The app takes the output of the generic FHIR client and translates it into a format that athenahealth's proprietary appointment APIs expect.

## Patient Details Management

Use the athenahealth Integration Client app to connect Health Cloud and the athenahealth EHR system to support real-time data write-back for patient records. The app provides a two-way, real-time data exchange, which automatically bypasses the requirement to build and maintain complex custom integrations. Contact center reps can quickly register new patients, update patient details, create patient cases (messages to the provider or care team), and create medication requests (prescription refills) in athenahealth from Health Cloud by using Agentforce. Medication requests in Health Cloud create patient cases in athenahealth with the refill subclass.

- **[Get Started with the athenahealth Integration](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_athenahealth_integration_get_started.htm&release=264.0.0&type=5)**  
    Connect to athenahealth systems by enabling the MuleSoft athenahealth Integration Client and Appointment Scheduling Integration App. Set up athenahealth as an external back-end scheduling system to manage provider availability and patient appointments efficiently.
- **[Prepare for System Integrations](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_prepare_system_integrations.htm&release=264.0.0&type=5)**  
    For integrated appointment scheduling, connect athenahealth to Health Cloud. This requires enabling the athenahealth Integration Client and configuring the Appointment Scheduling Integration App for seamless data management.
- **[Create an Agent to Manage athenahealth Patient Details](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_athenahealth_patient_registration.htm&release=264.0.0&type=5)**  
    To help contact center reps quickly register patients, manage patient data, create patient cases, and create medication requests (prescription refills) in athenahealth, create a contact center agent and then customize the Patient Data Management subagent.
- **[Billing Considerations for athenahealth Integration in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_billing_considerations_athenahealth.htm&release=264.0.0&type=5)**  
    By using Health Cloud to book and manage appointments in athenahealth, your org generates billable athenahealth API usage. Use of the athenahealth integration impacts consumption in these usage types. Usage is billed each month based on your API consumption.