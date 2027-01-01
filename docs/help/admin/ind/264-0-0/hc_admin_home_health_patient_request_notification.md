---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dde087a65c683ef402b0242182febbea82d1562a5058cec8968097e286bda019
title: Create a Custom Notification for Patient Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_patient_request_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_patient_request_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9341e4ee30662ef547298fb26038758420b447b066b08ea4626bc9be7e0a222
description: Create a custom notification for sending in-app notifications to patients about their home visit requests. When a scheduler approves or rejects a patient’s request, the Notify Patients About Home Visits flow uses this custom notification to send a notification to the patient.
products:
  - Health
release: "264"
---
# Create a Custom Notification for Patient Requests

Create a custom notification for sending in-app notifications to patients about their home visit requests. When a scheduler approves or rejects a patient’s request, the Notify Patients About Home Visits flow uses this custom notification to send a notification to the patient.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d229106e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229106e60 ">To create a custom notification:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229106e60 ">
              <p style="margin-bottom:0;">Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Notification Builder, and select **Custom Notifications**.
2. Click **New**.
3. Enter the custom notification details.
    - Name: **Home Health Patient Notification**
    - API Name: **HomeHealthPatientNotification**
4. Select **Desktop** and **Mobile**, and then click **Save**.

Now, [clone and activate the Notify Patients About Home Visits flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_notify_patient_flow.htm&type=5&language=en_US) to ensure the flow uses this custom notification for sending notifications to patients.

#### See Also

- [_Salesforce Help_: Home Health Portal for Patients](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_patient.htm&type=5&language=en_US)
- [_Salesforce Help_: Create a Desktop or Mobile Notification](https://help.salesforce.com/s/articleView?id=platform.notif_builder_custom_type.htm&type=5&language=en_US)