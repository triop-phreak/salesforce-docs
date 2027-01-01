---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25bfdb5149723897a43966cf10f257281cb40a7183194eebeae0d1f4b2d075f6
title: Clone and Activate the Notify Patients About Home Visits Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_notify_patient_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_notify_patient_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a915b1bd23ea218199229fcbd42a1019df6aadbe86e61605ef7267bacd825460
description: Enhance patient engagement and improve care coordination with patient self-service capabilities by setting up the Notify Patients About Home Visits flow. The flow sends in-app notifications to patients and keeps them up to date about the approval or rejection of their home visit requests. Simply clone the latest version of the flow and activate it.
products:
  - Health
release: "264"
---
# Clone and Activate the Notify Patients About Home Visits Flow

Enhance patient engagement and improve care coordination with patient self-service capabilities by setting up the Notify Patients About Home Visits flow. The flow sends in-app notifications to patients and keeps them up to date about the approval or rejection of their home visit requests. Simply clone the latest version of the flow and activate it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165567e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165567e58 ">To clone and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165567e58 ">
              <p style="margin-bottom:0;">Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, [create a custom notification for patient requests](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_patient_request_notification.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Find and select the Notify Patients About Home Visits flow.
3. Click **Save As**.
4. Enter a label, API name, and description for the clone, and then click **Save**.
5. Review the flow’s elements and attributes. Update the elements only if you need to customize the flow further.
6. If you want to redirect your users to a specific page when they select the in-app notification, do the following:
    1. Open the Send Notification action element.
    2. Go to the Target Page Reference attribute. By default, the value is { type: 'standard\_\_webPage', attributes: { url: "#" } }.
    3. To redirect users to the list view of patient requests, replace “#” with "https://<Patient Experience Cloud Site URL>?page=requests&HomeHealthPage=VisitRequests".
    4. To redirect users to the detail page of patient requests, replace “#” with "https://<Patient Experience Cloud Site URL>?page=requests&HomeHealthPage=HomeVisit&HomeVisitID=<visitID>".
7. Save your changes and activate your flow.
    
    The flow is ready for sending in-app notifications to patients.

In addition to this flow configuration, we also recommend that you [set up custom labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm&type=5&language=en_US) for all the messages used in the flow. This setup helps your patients to see translated versions of those messages in any language that Salesforce supports.

#### See Also

- [_Salesforce Help_: Home Health Portal for Patients](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_patient.htm&type=5&language=en_US)
- [_Salesforce Help_: Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm&type=5&language=en_US)