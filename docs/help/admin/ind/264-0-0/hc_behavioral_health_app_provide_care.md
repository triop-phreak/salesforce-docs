---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4927f9435e4f3cea61a18bb49d399fefd02028bef51011c61a3977712e567e6e
title: Provide Virtual Care in the Behavioral Health App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_behavioral_health_app_provide_care.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_behavioral_health_app_provide_care.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: beeef7880cb54915eeada59ae88bdab7a32ba84ab5f8df6a4d515775f2044834
description: Check the virtual waiting room and start a virtual care session with a patient. Capture clinical observations as notes, launch assessments, search for providers, schedule appointments, and create care plans, service, and medication requests.
products:
  - Health
release: "264"
---
# Provide Virtual Care in the Behavioral Health App

Check the virtual waiting room and start a virtual care session with a patient. Capture clinical observations as notes, launch assessments, search for providers, schedule appointments, and create care plans, service, and medication requests.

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

## Notes

Capture your observations and relevant details shared by a patient during a call (1).

## Assessments

Launch standard AUDIT-C, GAD-7, and PHQ-9 assessments from the Assessments tab (1), the Assessments timeline, or the Action Launcher.

## Patient Care

Create a plan to improve a person’s health. On the Care Plan tab (1), click **New Care Plan**.

## Care Barriers

Track barriers and social determinants of health (SDOH), and create related intervention tasks. On the Care Barriers tab, click **New Barrier**.

## Patient Medication Manager

On the Medications tab, review and efficiently manage the patient’s medication list. To request a supply of medication, use the Patient Card (2). Show Medications, and then click **Add New Medication**. Or in the Clinical Data Model timeline, click **New**, and then choose **Medication Request**.

## Appointments

Schedule upcoming appointments in the Schedule Appointments tab (3). Add service appointments from the Engagement Data timeline. If your admin added video calls to the Behavioral Health app, schedule Virtual Care video visits.

## Provider Search

Search for a provider or facility by provider name, facility name, or specialty. Optionally add subspecialty, plan type, location, and acceptance of new patients as search criteria.

## Clinical Service Requests

Refer a patient to another provider or facility. On the Clinical Data timeline (4), click **New**, and then choose **Clinical Service Request**. Or on the Clinical Service Request tab, click **New**.

## Enhanced Timeline

Enroll a patient in a care program. On the Clinical Data timeline, click **New**, and then choose **Care Program Enrollee**.

![Behavioral Health app with Notes, Assessments, Care Plan, Patient Card, Schedule Appointments, and new Clinical Data Request action in the Timeline highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_behavorial_health_3.png)