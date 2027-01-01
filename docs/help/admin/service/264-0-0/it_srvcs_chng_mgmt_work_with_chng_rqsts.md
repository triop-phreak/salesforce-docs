---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2eb26213df1d2dd5522ea4b481a414776d0daf214106302d7a725b517a03963a
title: Work with Change Requests for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_chng_mgmt_work_with_chng_rqsts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_chng_mgmt_work_with_chng_rqsts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e49d273bdbbafb3bc80d5f9d8e58b2c6e6610d7bf96ec2b6ced1b2bcc2dcf41
description: Work with change requests to streamline the implementation of service improvements. You can create change requests, associate change requests to other records, and even view the change requests on a centralized calendar.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Work with Change Requests for IT Services

Work with change requests to streamline the implementation of service improvements. You can create change requests, associate change requests to other records, and even view the change requests on a centralized calendar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119548e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119548e74 ">To associate a Change Request to an Incident:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119548e74 ">IT Service Incident and Change Associator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119548e74 ">To associate a Change Request to a Problem:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119548e74 ">IT Service Incident and Problem Associator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119548e74 ">To associate a Change Request to a Release:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119548e74 ">IT Service Incident and Release Associator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119548e74 ">To resolve an association:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119548e74 ">IT Service Change Request Associations Resolver</td>

          </tr>
        </tbody>
      </table>

## Create Change Requests

Change managers and change fulfillers can create change requests in the IT Service Desk console to capture the IT changes required.

1. From App Launcher, search for and select **Change Requests**.
2. From the Change Requests list view page, click **New**.
    
    Enter **Subject**, **Status**, **Priority**, **Risk Level**, **Impact**, **Urgency**, and **Type**. These are the mandatory fields, you can fill out the rest of the fields after you have created the change request.
3. Save your changes.
4. You can also create a change request from an incident or a problem record.

## Associate Change Requests

Associating a change request with incidents, problems, and releases is a best practice that enhances traceability, accountability, and service quality.

1. To associate a change request to another record:
    1. On the Details tab of a Change Request record click **Associate** or go to the **Associations** tab and click **Add**.
    2. Select the **Record Type** and **Relationship Type**.
    3. Select all the records that you would like to associate to the current record. You can associate a single record or multiple records in the same interaction.
    4. Save your changes.
2. To remove existing associations:
    1. From a Change Request record, go to the Associations tab, click **Remove**.
    2. Choose the Record Type and select the records you want to remove and then click **Remove**.
        
        Removing Associations does not lead to deletion of associated records.
3. To close multiple associations:
    1. From a Change Request record, go to the Associations tab, choose the **Record Type**.
    2. Select the records that you want to resolve, and click **Resolve**.

## Associate Affected and Impacted CIs with Change Requests

Add configuration items to a change request so you can see which items are directly involved and which depend on them.

To associate configuration items with a change request, follow the steps in [Associate Affected and Impacted CIs with IT Service Records](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_affctd_impctd_ci.htm&release=264.0.0&type=5 "Track how configuration items (CIs) relate to IT service records like incidents, problems, and change requests. Use affected and impacted CI references to improve context, speed up resolution, and reduce service disruption.").

## Associate Cases with Change Requests

Associate cases with a change request to give fulfillers more context while they plan and implement the change.

Your admin must add the **Change Request Related Issues** related list to the change request object’s page layout using the enhanced page layout editor. See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).

1. Open a change request record, and then click the **Related** tab.
2. In the **Change Request Related Issues** related list, click **New**.
3. In the **Case** field, search for and select a case.
4. Select a **Relationship Type**.
5. Click **Save**.
6. To remove an association, select the case, click **Remove**, and then confirm the removal.
    
    Only the association is removed. The case record isn't deleted.

## Associate Service Requests with Change Requests

Associate service requests with a change request to give fulfillers more context while they plan and implement the change.

Your admin must add the **Service Request Related Records** related list to the change request object’s page layout using the enhanced page layout editor. See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).

1. Open a change request record, and then click the **Related** tab.
2. In the **Service Request Related Records** related list, click **New**.
3. Search for and select a service request.
4. Select a **Relationship Type**.
5. Click **Save**.
6. To remove an association, select the service request, click **Remove**, and then confirm the removal.
    
    Only the association is removed. The service request record isn't deleted.

## View and Filter Change Requests on IT Service Calendar

Each change request is represented as an event in the IT Service Calendar if the scheduled start and end date is populated. The calendar helps IT Service team view the change schedule on a calendar and avoid conflict decisions.

To view and filter change requests on the IT Service Calendar, see [IT Service Calendar](https://help.salesforce.com/s/articleView?id=service.it_srvcs_calendar.htm&release=264.0.0&type=5 "Manage IT change requests, releases, business moratoriums, maintenance windows, and holidays in a single, color-coded calendar. The IT Service Calendar automatically creates events for new change requests and releases to help teams plan efficiently and avoid scheduling conflicts.")

## Add Ticket Comments to a Change Request

Post ticket comments to record the updates that people deliberately share on a change request, such as an approval note, an implementation update, or a rollback decision. Comments stay in a dedicated thread, separate from system-generated feed activity.

Your admin must add the **Ticket Comments** component to the Change Request record page.

Ticket comments and the Chatter feed serve different purposes and run alongside each other. The feed records system activity, such as field changes. Ticket comments record what people deliberately post. Posting a comment doesn't create a Chatter post, and comments aren't synced to the feed.

If your admin added the Change Request Comments related list to the page layout, you can also add a comment from the **Related** tab. In the **Change Request Comments** related list, click **New**.

1. Open a change request record.
2. Click **Comments**.
3. Enter your update in the comment editor.
    
    Use the toolbar to format the text, add hyperlinks, insert code snippets, and insert inline images, such as screenshots.
    
    A comment can contain up to 68,630 characters. A counter shows how many characters you have left.
4. Select the visibility for the comment.
    
    |  |  |
    | --- | --- |
    | Public | to share the update with the requester and all stakeholders, including employees on your Employee Services portal. Public comments show a Public badge. |
    | Private | to keep the update visible only to IT service desk users in the console. Employees on your Employee Services portal can't see private comments. Private comments show a Private badge and a blue background. |
    
    Your admin sets the default visibility for each object. Change the visibility before you post the comment.
5. To give the team more context, attach files to the comment.
    
    You can attach up to 10 files to each comment. Attached files also appear in the **Files** list on the change request.
6. Post the comment.
    
    Comments show a relative timestamp, such as 2 hours ago, for the first 6 hours. After that, they show the date and time. If your admin turned on absolute timestamps, comments always show the date and time.
    
    To notify users when a comment is posted or updated, your admin configures a notification for the Change Request Comment object. See [Configure Related Object Notifications for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_notif_config_related_obj_notif.htm&release=264.0.0&type=5 "Send notifications when related (child) records are added, removed, or when parent records are updated. Use related object notifications to track child entities associated with your reference object.").
7. To find a comment in a long thread, filter, search, or sort the comments.
    
    - To show all comments, only public comments, or only private comments, select the **All**, **Public**, or **Private** tab.
    - To match text in the comment body or the author's name, enter a keyword in the search box.
    - To change the order of the thread, sort the comments by newest or oldest first.
    
    To see comments that other users posted after you opened the record, refresh the page.

## Edit or Delete Your Ticket Comments on a Change Request

Correct a comment that you posted on a change request, or remove a comment that you posted in error.

You can edit or delete only the comments that you posted. Users with the Modify All Data permission can edit or delete any comment.

1. Open the change request record and click **Comments**.
2. Find a comment that you posted.
3. From the actions menu on the comment, select **Edit** or **Delete**.
4. If you're editing the comment, update the text, and then save your changes.
    
    Edited comments show an Edited label so that readers know the text changed after it was posted.

## Resolve and Close Change Requests

After you've successfully completed the change, you can resolve and close the change request. Closing a change request is an important part of the process, as it helps maintain accurate records, track completion, and analyze the effectiveness of the change.

1. From an existing Change Request record page, click **Close Change Request**.
2. Enter the **Close Code** and a **Close Summary**.
3. Save your changes.
    
    When the status of a change request changes to Closed, Salesforce automatically populates the Closed Date field.