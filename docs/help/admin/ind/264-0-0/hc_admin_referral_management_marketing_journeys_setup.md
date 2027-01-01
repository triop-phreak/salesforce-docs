---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 493e1480f8d45f73ed69d63c6bd8ca4dff09b6b013c1d1981960564de0bf1f3a
title: Set Up Marketing Journeys for Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_marketing_journeys_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccecaa0ef4d3561370a7f1c59db3cd075c73124bdbeba3c9eb70cf5df855035e
description: To turn on automated appointment and waitlist outreach, complete a short list of Data Cloud and Marketing Cloud prerequisites, and then configure the Referral Management-specific templates, flows, and Experience Cloud site.
products:
  - Health
release: "264"
---
# Set Up Marketing Journeys for Referral Management

To turn on automated appointment and waitlist outreach, complete a short list of Data Cloud and Marketing Cloud prerequisites, and then configure the Referral Management-specific templates, flows, and Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Available in: Lightning Experience</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with
            the Agentforce for Health and Marketing Cloud add-on licenses.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
      </tbody>
    </table>

The setup path consists of two sequential parts. First, complete the prerequisite Data 360 and Marketing Cloud setup tasks. Next, complete the Referral Management-specific setup tasks in the exact order presented.

## Before You Begin

Complete these prerequisite setup tasks before deploying the Referral Management templates.

1. [Turn On Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5).
2. Enable Marketing Objects and Deploy Data Streams in the [Marketing Cloud Basic Settings Guided Setup](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_overview.htm&type=5&language=en_US).
3. [Create Marketing Consent Subscriptions for Email and SMS](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_comm_sub_create.htm&type=5&language=en_US). Create one email subscription and one SMS subscription for Referral Management outreach.
4. [Request an SMS Sender Code](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_request_location_specific_code.htm&type=5&language=en_US).
5. [Create a Brand in Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_brand.htm&type=5&language=en_US).

- **[Deploy the Outbound Engagement Component](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_outbound_engagement_component.htm&release=264.0.0&type=5)**  
    To install the appointment reminder, confirmation, cancellation, and waitlist templates, add and configure the Outbound Engagement component on the Marketing CRM page.
- **[Customize Email and SMS Content in the Marketing Content Workspace](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_customize_email_sms_content.htm&release=264.0.0&type=5)**  
    To customize the shipped templates to your organization's tone and contact instructions, edit and publish the content in the Marketing Content Workspace, and then activate each flow.
- **[Set Up the Experience Cloud Site for Appointment Reminders](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_experience_site_appointments.htm&release=264.0.0&type=5)**  
    To host the secure confirmation page that patients open from their reminder message, set up an Experience Cloud site with the Confirm Patient Appointment screen flow.
- **[Configure the Appointment Reminder Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_appointment_reminder_flow.htm&release=264.0.0&type=5)**  
    To connect the appointment reminder flow to your Experience Cloud site and set delivery timing, update the Send Appointment Reminders flow.
- **[Import Patient Communication Consent](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_import_patient_consent.htm&release=264.0.0&type=5)**  
    To turn on email and SMS sends to your patient list, import each patient's consent state as a CSV.
- **[Set Up Marketing Cloud Waitlist Outreach](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_waitlist_outreach.htm&release=264.0.0&type=5)**  
    To reach waitlisted patients by email and text message, turn on Marketing Cloud waitlist outreach, and configure the waitlist templates.
- **[Personalize Journey Content with Patient and Appointment Details](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_personalize_patient_app_details.htm&release=264.0.0&type=5)**  
    To make outreach feel relevant, personalize each journey's messages with patient and appointment details.