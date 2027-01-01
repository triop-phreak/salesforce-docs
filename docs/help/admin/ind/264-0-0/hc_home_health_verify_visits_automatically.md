---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf44379ca95f472fc883a9f554f9c3f25c85e452a9eb094b043ebd24e31e5e45
title: Verify Home Visits Automatically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_verify_visits_automatically.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_verify_visits_automatically.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4b24e5db5c367519ea2aa7bc1569509da832596cc61c24a5dd7adc4ffd3507d
description: As a care resource who’s visiting a patient’s home, verify your visit in a single step and easily record your field activities using the Field Service Mobile app on your mobile device. Automatic verification’s real-time monitoring helps to streamline field operations, track delivery of care and services, and improve overall efficiency.
products:
  - Health
release: "264"
---
# Verify Home Visits Automatically

As a care resource who’s visiting a patient’s home, verify your visit in a single step and easily record your field activities using the Field Service Mobile app on your mobile device. Automatic verification’s real-time monitoring helps to streamline field operations, track delivery of care and services, and improve overall efficiency.

### Required Editions

When you’re about to start or end your visit, you receive notifications on your app based on the configurations set by your admin. If you face any difficulty in receiving notifications for automatic verification, reach out to your admin for help.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, the Home Health Add-on license, and the Field Service mobile app</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d226593e45">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226593e45 ">To verify visits automatically:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226593e45 ">Home Health Clinician or Home Health Caregiver</td>
          </tr>
        </tbody>
      </table>

Prerequisite: You must have the Field Service mobile app installed on your device.

1. Auto verify the start details of your visit:
    1. Open the Field Service mobile app.
    2. Review the notification that appears on the app when you are in the vicinity of your patient’s home.
    3. Tap **Update Status**.
        
        The visit status changes to In Progress. The auto-verified visit start details such as date and location are saved in the Care Service Visit record.
2. Auto verify the end details of your visit:
    1. Open the Field Service mobile app.
    2. Review the notification that appears on the app when you’ve departed your patient’s home.
    3. Tap **Update Status**.
        
        The visit status changes to Completed. The auto-verified visit end details such as date and location are saved in the Care Service Visit record.

It’s as simple as that! There’s no additional step involved in verifying the visit.

#### See Also

- [_Salesforce Help_: Set Up Electronic Visit Verification](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_visit_verification.htm&type=5&language=en_US)