---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f4173ef72c4add3221d7928616bfe2c28f2cf117fb8db73025e2fadac3d7cbc
title: Request a Home Visit Reschedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_patient_reschedule_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_patient_reschedule_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a7006589ef81078e8806e5831ae24643caa7787e13a9976e0e9cefc996df762
description: As a patient, use Home Health’s patient portal to raise a request for rescheduling an upcoming home visit due to a change in your availability or preference. Request a visit reschedule at any time without a phone call or an in-person visit to the home health agency.
products:
  - Health
release: "264"
---
# Request a Home Visit Reschedule

As a patient, use Home Health’s patient portal to raise a request for rescheduling an upcoming home visit due to a change in your availability or preference. Request a visit reschedule at any time without a phone call or an in-person visit to the home health agency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Health Cloud for Community Add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61597e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61597e60 ">To request a home visit reschedule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61597e60 ">Home Health Patient permission set</td>

          </tr>
        </tbody>
      </table>

1. Log in to the patient portal set up for your home health agency.
    
    When the agency’s Salesforce admin creates your user account, you receive an email with the login details and a link to reset the password. You can then use the new password to log in to the site.
2. Depending on the visit date, do one of the following:
    
    - To reschedule a visit for the current date, go to Today’s Visits.
    - To reschedule an upcoming visit, go to Other Visits and click **Upcoming**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If the current date is later than the visit date, you can’t raise a reschedule request for the visit.
3. Select the visit to reschedule, click the Action button, and then select **Request Reschedule**.
    
    To search for a particular visit, click **Filter**, provide the search criteria such as visit status, visit date, and work type, and then click **Apply**.
4. In the New Request: Reschedule window, review the current date and time of the visit.
5. Select your preferred date and time for rescheduling the visit, and add any additional comments.
6. Submit your request.
    
    Your scheduler at the home health agency reviews and approves your request, and then proceeds to reschedule the visit. If your visit can’t be rescheduled, your scheduler rejects your request and provides a reason for the rejection. You receive an in-app notification indicating the approval or rejection of your request.

#### See Also

- [_Salesforce Help_: Set Up Home Health for Patients](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_patient.htm&type=5&language=en_US)
- [_Salesforce Help_: Activate the Reschedule Home Healthcare Visit Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_reschedule_visit_flow.htm&type=5&language=en_US)