---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c084b48caf4e5720ae76931907f5913873d258ee14000b3c5e61f5f4c208f4b
title: Review Your Patient’s Home Visit Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_review_patient_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_review_patient_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85d8adb579e77f79d7a44463a7d1629f1ed972def120e3d08dbffb102d5203ab
description: As a scheduler, use Home Health to speed up and streamline the review and approval process of your patient’s home visit requests. You can approve or reject your patient’s requests and then schedule, reschedule, or cancel their visits. With most of the visit information available in the patient request, you can save the time and effort involved in collecting such details manually.
products:
  - Health
release: "264"
---
# Review Your Patient’s Home Visit Requests

As a scheduler, use Home Health to speed up and streamline the review and approval process of your patient’s home visit requests. You can approve or reject your patient’s requests and then schedule, reschedule, or cancel their visits. With most of the visit information available in the patient request, you can save the time and effort involved in collecting such details manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d205398e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d205398e60 ">To review patient requests:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d205398e60 ">Manage Home Health</td>

          </tr>
        </tbody>
      </table>

You can approve or reject requests from the Visit Requests tab on the patient record page. However, the location of the user interface could vary depending on your org's configuration.

1. In the App Launcher, find and select **Home Health**.
2. Go to the **Accounts** tab and open the patient’s record page.
3. Go to the **Visit Requests** tab.
4. Review the patient’s requests under the **Schedule**, **Reschedule**, and **Cancel** tabs. Make sure you review any additional comments that your patient has added to the request.
    
    By default, you can see only the requests with the Submitted status. Use the Filter option to see requests with the Approved or Rejected status or to search for a particular request.
5. To approve a schedule request, select the request, click the Actions button, and then select **Approve**.
    
    The status of the request changes to **Approved** and your patient receives a notification. Home Health triggers the Schedule Home Healthcare Visit flow to schedule the visit using the details in the patient’s request. You can update the visit details, if necessary.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can only approve a single schedule request at a time.
6. To approve a reschedule request, select the request, click the Actions button, and then select **Approve**.
    
    The status of the request changes to **Approved**. Home Health triggers the Reschedule Home Healthcare Visit flow to reschedule the visit using the details in the patient’s request. You can update the visit details, if necessary.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can only approve a single reschedule request at a time.
7. To approve a cancel request:
    
    - Select the request, click the Actions button, and then select **Approve**.
        
        The Approve request window appears.
    - Click **Approve**.
        
        The status of the request changes to **Approved** and your patient receives a notification.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note To approve multiple cancel requests at the same time, select the requests, and click **Approve**.
    
    If you cancel one of the dependent visits, Home Health cancels the other visit as well. And, if you cancel a visit that’s part of a group visit, Home Health cancels the visit and removes it from the group. There are no other changes to the group visit.
8. To reject a schedule, reschedule, or cancel request:
    
    - Select the request, click the Actions button, and then select **Reject**.
        
        The Reject request window appears.
    - Enter your reason for rejecting the request and click **Reject**.
        
        The status of the request changes to **Rejected** and your patient receives a notification.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note To reject multiple requests at the same time, select the requests, and click **Reject**.
    
    It’s as simple as that. Now, your patients can see the new and updated visits in their patient portal.

If you want to view a list of requests submitted by all patients, find and select **Home Health** in the App Launcher, go to the **Party Appointment Requests** tab, and open the **Submitted Patient Requests** list view.

#### See Also

- [_Salesforce Help_: Set Up Home Health for Patients](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_patient.htm&type=5&language=en_US)
- [_Salesforce Developer Guide_: Party Appointment Request](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_sforce_api_objects_partyappointmentrequest.htm)