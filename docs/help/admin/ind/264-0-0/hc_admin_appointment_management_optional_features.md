---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3990d652177a20a42525729e6497daef2e53174d4e78fcb03ba884f5297c2518
title: Set Up Optional Intelligent Appointment Management Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_optional_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_optional_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0340a5b7614e4ebf378e55149c6f727e4626b98847439f76a629dc0d9a61f8a6
description: Help schedulers connect patients with the most suitable providers by showing which providers accept new patients, and which providers are assigned to a patient or were previously assigned to a patient. Create appointment guidance that walks schedulers through the steps to schedule an appointment. Use predictive analytics to find ideal appointment times. Automatically send emails when appointments are scheduled or canceled.
products:
  - Health
release: "264"
---
# Set Up Optional Intelligent Appointment Management Features

Help schedulers connect patients with the most suitable providers by showing which providers accept new patients, and which providers are assigned to a patient or were previously assigned to a patient. Create appointment guidance that walks schedulers through the steps to schedule an appointment. Use predictive analytics to find ideal appointment times. Automatically send emails when appointments are scheduled or canceled.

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

- **[Show Which Providers Accept New Patients](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_accepts_new_patients.htm&release=264.0.0&type=5)**  
    Help schedulers can find suitable providers faster by using healthcare facility network records. The Panel Status indicates whether the practitioner is accepting new patients.
- **[Show Assigned and Past Provider Badges](https://help.salesforce.com/s/articleView?id=ind.indicate_provider_status_in_the_ui.htm&release=264.0.0&type=5)**  
    Often, a number of care providers and healthcare practitioners are involved in a patient’s care. To easily schedule appointments with the required practitioner, such as the primary care physician, you must display assigned and past provider badges on the provider’s card.
- **[Appointment Guidance](https://help.salesforce.com/s/articleView?id=ind.hc_iam_appointment_guidance.htm&release=264.0.0&type=5)**  
    Choosing the perfect appointment for a patient can be difficult, but logically walking through a flow that can take the guesswork out of it. Create a custom screen flow to launch in the Intelligent Appointment Management console that guides your call center operators or care coordinators when setting a patient appointment.
- **[Verify Prerequisites for Appointments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_prerequisites_check.htm&release=264.0.0&type=5)**  
    Ensure that patients receive the most appropriate care based on prerequisites such as their age and medical history. Build a prerequisite check flow that determines a patient's eligibility for a visit type, and then link your flow to a visit type. A prerequisites check in the scheduling workflow alerts schedulers and can prevent them from booking appointments if the patient doesn’t meet the required criteria.
- **[Reduce Patient No-Shows with CRM Analytics Prediction](https://help.salesforce.com/s/articleView?id=ind.set_up_einstein_analytics_prediction.htm&release=264.0.0&type=5)**  
    Intelligently highlight the days and times a patient is most likely to attend based on the history of similar people by using the CRM Analytics Prediction for Intelligent Appointment Management add-on. When you identify ideal appointment times up front, you increase the likelihood of patients showing up for their appointments, save your staff from spending time on coordinating reschedules, and maximize your healthcare providers’ time.
- **[Confirm Appointments by Email](https://help.salesforce.com/s/articleView?id=ind.appointment_self_service_email.htm&release=264.0.0&type=5)**  
    Provide patients with the most up-to-date information on appointments by sending emails when appointments are scheduled or canceled.