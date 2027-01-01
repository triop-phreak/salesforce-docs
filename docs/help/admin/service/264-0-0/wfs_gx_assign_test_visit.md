---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6a01da451b1cb48bb15da3d38f4a09dba4b5f3675f5ad8f4483af7a3599120a
title: Assign a Guided Experience to a Test Visit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_assign_test_visit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_assign_test_visit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4529b8149c4ee1c50b865c4a3612b75e564e302657dda86de8f8c2a1f92b6ac
description: To test a new guided experience for Workforce Scheduling, set GX Flow Definition on the service appointment of a test visit. The guided experience then opens when the mobile worker taps the visit.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Assign a Guided Experience to a Test Visit

To test a new guided experience for Workforce Scheduling, set GX Flow Definition on the service appointment of a test visit. The guided experience then opens when the mobile worker taps the visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11379e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11379e62 ">To add fields to page layouts:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11379e62 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11379e62 ">To set GX Flow Definition on service appointments and assigned resources:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11379e62 ">Edit on service appointments and assigned resources AND Edit access to the GX Flow Definition field</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11379e62 ">To select a Guided Experience orchestration in GX Flow Definition:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11379e62 ">Manage Flow</td>
          </tr>
        </tbody>
      </table>

Before you begin, schedule a visit to test with, and make sure that:

- Your test inspector is the mobile worker (visitor) for the visit, so that the visit appears on the inspector's Schedule tab in the Field Service mobile app.
- Your test inspector has the permissions in the Give Mobile Workers Guided Experience Permissions section of [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").
- GX Flow Definition is on the Service Appointment page layout that admins use or on the Assigned Resource page layout if you assign guided experiences to individual mobile workers.
- The Fire Safety Inspection Job orchestration and all of its flows are active.

For the fire inspection example, make sure that:

- The visit has an account.
- The visit's account has at least one PDF file attached, so that the Prior Inspection Reports card has a file to show.
- The visit's status is Dispatched. To change it, use the Change Status action in the console. You can't edit the Status field on a visit record directly.

1. From a Service Appointment list view or a report, find and open the service appointment that Workforce Scheduling created for the visit.
    
    The service appointment doesn't appear in Operations Console list views, on the Gantt, or on the map.
2. Click **Edit**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note Workforce Scheduling keeps a visit and its service appointment synchronized, and changes made on a record page or through the API bypass scheduling logic. On the service appointment, change only the GX Flow Definition field.
3. In GX Flow Definition, search for and select **Fire Safety Inspection Job**, and then click **Save**. Only active Guided Experience orchestrations appear. You can search by name or API name.

To assign a guided experience to one mobile worker on a visit, set GX Flow Definition on that worker's assigned resource record on the visit's service appointment. A value on the mobile worker's assigned resource takes precedence over the service appointment's. GX Flow Definition stores the orchestration's record ID, which is different in each org. After you deploy the guided experience to another org, assign it again in that org.

When you finish testing, clear GX Flow Definition on the test visit's service appointment.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_tip.png)

Tip To compare, schedule a second visit for the same inspector and don't assign a guided experience to it. In the app, that visit opens its Details and Related tabs.

Next, test the guided experience as if you are an inspector or mobile worker. See [Test Your Guided Experience on a Visit](https://help.salesforce.com/s/articleView?id=service.wfs_gx_test_visit.htm&release=264.0.0&type=5 "Test a guided experience for Workforce Scheduling on a mobile device as the mobile worker, so that you find permission, offline, and sync problems before you roll it out.").

#### See Also

- [What Are Workforce Scheduling Visits](https://help.salesforce.com/s/articleView?id=service.wfs_manage_visits_what.htm&release=264.0.0&type=5 "A Visit is a record that represents field work performed at a constituent or customer location or another external site. Workforce Scheduling creates a background Service Appointment and Work Order for each Visit — the scheduling engine acts on those underlying records, which syncs automatically with the Visit.")