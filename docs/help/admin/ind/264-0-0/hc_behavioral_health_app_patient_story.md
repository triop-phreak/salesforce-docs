---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 735941fbaf836226770d294e4acf2d0c8afb2a5d98ba48201f1dd03f8f652159
title: Understand the Patient’s Story in the Behavioral Health App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_behavioral_health_app_patient_story.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_behavioral_health_app_patient_story.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ae53514283dff8a5068b18df3b9d1364d1a28504b2a576237d6bed340d5b29a
description: Glance through a patient’s profile, insurance plans, and medication statements. View a timeline of a patient’s key health events.
products:
  - Health
release: "264"
---
# Understand the Patient’s Story in the Behavioral Health App

Glance through a patient’s profile, insurance plans, and medication statements. View a timeline of a patient’s key health events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

The Behavioral Health app uses these Health Cloud components to support behavioral health and intake specialists. Keep in mind that your Salesforce admin can customize components so your app can look different than our example.

## Profile

The Profile card (1) includes basic member details, like name, age, and gender. It also lists the emergency contact and their phone number. To send an email to the member, click the email address.

## Patient Card

The Patient Card (2) shows critical information about the member’s health, including medications, health conditions, allergies, and immunizations. You can create related records right from the patient card.

## Member Plans

The Member Plan tab (3) provides a list of the member’s insurance plans. View essential information for each member plan, including start and end date, issuer number, Payer ID and more. Click the plan name to quickly navigate to the member plan record.

## Patient Medication Manager

On the Medication tab (4), providers and care coordinators perform medication reconciliation of patients' medication list and detect potential drug-to-drug interactions. Providers can enter medication requests from the Patient Card and timeline.

## Enhanced Timeline

The Timeline (5) shows a comprehensive, chronological view of assessments, clinical data, engagement data, a patient’s life story, and other events added by your admin. Select date ranges to view a specific period in the timeline, and filter the timeline to view specific types of events.

![Behavioral Health app with Profile, Patient Card, Insurance Plan, Medications, and Assessments Timeline highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_behavorial_health_1.png)