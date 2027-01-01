---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b77a26b21be58be022438538cd6600560dd9dd239e8717d8fb336c026b09f15b
title: Request a Home Visit Cancellation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_patient_cancel_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_patient_cancel_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97acc0fc33968f32cd14c4eea2bfc8887861bb4e12f20512773a9467c7bc21a6
description: As a patient, raise a request to cancel an upcoming home visit if you can’t make it to the visit on the scheduled date. Home Health’s patient portal provides a quick and effective way to cancel visits, reducing patient no-shows and minimizing manual errors involved in cancellations over a call. By raising cancellation requests on time, you also help your home health agency to efficiently utilize their care resources for other patients.
products:
  - Health
release: "264"
---
# Request a Home Visit Cancellation

As a patient, raise a request to cancel an upcoming home visit if you can’t make it to the visit on the scheduled date. Home Health’s patient portal provides a quick and effective way to cancel visits, reducing patient no-shows and minimizing manual errors involved in cancellations over a call. By raising cancellation requests on time, you also help your home health agency to efficiently utilize their care resources for other patients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Health Cloud for Community Add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d203079e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d203079e60 ">To request a home visit cancellation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d203079e60 ">Home Health Patient permission set</td>

          </tr>
        </tbody>
      </table>

1. Log in to the patient portal set up for your home health agency.
    
    When the agency’s Salesforce admin creates your user account, you receive an email with the login details and a link to reset the password. You can then use the new password to log in to the site.
2. Do one of the following:
    
    - To cancel a visit for the current date, go to Today’s Visits.
    - To cancel an upcoming visit, go to Other Visits and click **Upcoming**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If the current date is later than the visit date, you can’t raise a cancel request for the visit.
3. Select the visit to cancel, click the Action button, and then select **Request Cancel**.
    
    To search for a particular visit, click **Filter**, provide the search criteria such as visit status, visit date, and work type, and then click **Apply**.
4. In the New Request: Cancel window, review the visit details.
5. Enter your reason for requesting a cancellation.
6. Submit your request.
    
    Your scheduler at the home health agency reviews and approves your request, and then proceeds to cancel the visit. If your visit can’t be canceled, your scheduler rejects your request and provides a reason for the rejection. You receive an in-app notification indicating the approval or rejection of your request.

#### See Also

- [_Salesforce Help_: Set Up Home Health for Patients](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_patient.htm&type=5&language=en_US)