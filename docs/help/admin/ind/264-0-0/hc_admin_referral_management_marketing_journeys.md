---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f54e0de6d1cd09360d8c07549d0882c43edf7e7ec9dfa22a43c3003e1e0eebe7
title: Marketing Journeys for Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_marketing_journeys.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dac397e2168d793f5d83df9bffeb9145deb96ac46cf9bb2154e77faeef4e05f
description: By using Marketing Journeys for Referral Management, your Referral Management team runs automated, Omni-Channel outreach that keeps patients on schedule from the moment an appointment is booked through the completed visit.
products:
  - Health
release: "264"
---
# Marketing Journeys for Referral Management

By using Marketing Journeys for Referral Management, your Referral Management team runs automated, Omni-Channel outreach that keeps patients on schedule from the moment an appointment is booked through the completed visit.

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

## Why Use Marketing Journeys for Referral Management

Recover revenue lost to no-shows and patient leakage. Replace manual, disconnected appointment messages with journeys that reach every patient on time. Generic outreach leaves slots unfilled and drives patients elsewhere. Marketing Journeys send the right message at the right time on the right channel, so more scheduled visits stay on the calendar and patients feel supported before, during, and after each visit.

The journeys pair with Referral Management data, so each message reflects the patient's referral status, upcoming appointment, and preferred channel without extra work from your schedulers and reps.

## How Marketing Journeys for Referral Management Works

Health Cloud ships journey templates that admins clone in Marketing Cloud and personalize for their business needs. A typical appointment prep and reminder journey works like this:

- One week before the appointment, the patient gets an email reminder that asks them to call the office to reschedule if the time is no longer convenient.
- Two days before the appointment, the patient gets a text message with a link to a secure page. The secure page shows the appointment date, time, provider, and location, and asks the patient to confirm or decline.

The secure page keeps protected health information (PHI) out of the text message itself, which follows HIPAA minimum-necessary guidance. The link expires after a set window (the default is 12 hours, but is adjustable in the journey configuration).

Each journey uses the Health Cloud data model and Marketing Cloud sending infrastructure, so tracking, delivery reporting, and consent handling stay in the tools your team already uses.

## Waitlist Outreach

To fill open appointment slots quickly, the waitlist journey sends a coordinated email and text message the moment a slot opens. Marketing Cloud handles both channels, so the outreach reaches patients wherever they engage, and the sending, tracking, and consent flow stays consistent with your other Referral Management journeys.

Waitlist outreach is opt-in per org. In the existing Start Waitlist Management flow, set the Use Marketing Cloud Outreach input variable to `true` to pass outreach to the Patient Waitlist Outreach flow after an appointment is booked. When the variable is `false` (the default), the existing flow continues its built-in email notification path, so your current process keeps working while you migrate.

The Marketing Cloud outreach flow ships with two default templates that you can clone and personalize: **Waitlist Outreach Email** and **Waitlist Outreach SMS**. Both templates support the personalization placeholders and secure page pattern used by the appointment reminder journey.

## What's Included

Marketing Journeys for Referral Management includes journey templates and personalization fields for these outreach types:

- Appointment prep and reminders: Timed email and text messages before each visit.
- Appointment confirmations: Email today, migrating to a Marketing Cloud journey; text message support in a follow-on release.
- Appointment cancellations: Email today, migrating to a Marketing Cloud journey; text message support in a follow-on release.
- Waitlist offers: Coordinated email and text message through Marketing Cloud, opt-in per org via the Use Marketing Cloud Outreach variable on the Start Waitlist Management flow. Default templates: Waitlist Outreach Email and Waitlist Outreach SMS.
- Content personalization: Placeholders for patient first name, last name, referral status, and healthcare facility details.

- **[Set Up Marketing Journeys for Referral Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_setup.htm&release=264.0.0&type=5)**  
    To turn on automated appointment and waitlist outreach, complete a short list of Data Cloud and Marketing Cloud prerequisites, and then configure the Referral Management-specific templates, flows, and Experience Cloud site.

#### See Also

- [_Salesforce Help_: Marketing Cloud Journeys](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_journeys.htm&language=en_US)