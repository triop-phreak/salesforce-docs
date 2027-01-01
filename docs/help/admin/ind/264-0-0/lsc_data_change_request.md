---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 480e80127eb9b2dd4eef8400fe1471acd6cc9eb73dee76a21a9815555c96ef33
title: Data Change Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_data_change_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7faaefa20a0635bb6eea230e4f4b8490b4ef75a1a570702ddeb759d44006977e
description: Use Data Change Request to manage how data changes are submitted, validated, and implemented across the Life Sciences Cloud for Customer Engagement app. Reduce manual corrections, prevent unapproved changes from being applied, and maintain data consistency across both web and mobile apps.
products:
  - Life Sciences
release: "264"
---
# Data Change Request

Use Data Change Request to manage how data changes are submitted, validated, and implemented across the Life Sciences Cloud for Customer Engagement app. Reduce manual corrections, prevent unapproved changes from being applied, and maintain data consistency across both web and mobile apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Here’s a video of the setup process to help you get started.

If you aren’t able to watch the video in full screen mode, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Set Up Data Change Requests](https://salesforce.vidyard.com/watch/GA9SFuW4B5rHUS4QssszSN).

## How Data Change Request Works

Data Change Request is a process that keeps unapproved edits out of the system and helps reduce manual corrections . When someone creates or updates an account—or related information such as an address, phone number, specialty, or affiliation—those changes do not reflect in your live data without review. Life Sciences Cloud can turn them into a Data Change Request and send that request to an admin, manager, or other approver. Behind that request is a separate Data Change Request record: the system creates it when a user saves a change to a field you mark as managed, then routes it for review. If you require approval for new records, Salesforce creates only that request at first and waits to create the actual account or related record until someone approves it. The approver reviews the change and accepts or rejects it.

You control how strict that process is. You choose which fields must go through a request, whether your organization reviews the change or an external system such as OneKey does, and whether new records wait for approval before they are created. You also choose when users see the change: only after approval, or right away—in which case a rejection puts the old values back, on mobile after the next sync.

## Considerations

If you create [custom flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US), [Apex triggers](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers.htm), and [validation rules](https://help.salesforce.com/s/articleView?id=platform.fields_about_field_validation.htm&type=5&language=en_US) to interact with data change requests, the web and the iPad handle it differently.

**Flows, Apex triggers, and validation rules run on the web, but not when you edit a managed field on the iPad**

The iPad supports data change request, but doesn't run your flows, Apex triggers, or validation rules when it captures a managed field edit. A before-save flow, Apex trigger, and validation rules are types of web automation that run while Salesforce saves the actual account or related record. It can fill in a field or stop the save. The mobile app does not run the automation. It only creates and syncs data change requests.

On the web, an edit is saved on the actual record right away, so the flow stops the save. On the iPad, an edit to a managed field record is stored only as a data change request. Salesforce does not save that change on the actual record yet, so the flow does not run then. It runs later, when someone approves the request and the values are written into your live data. Creating a record on the mobile app, or editing a field that is not managed, is saved on the actual record when the app syncs. The flow runs at that sync and can cause the sync to fail. No data change request is created for that change.

To stop invalid edits on the iPad instead of turning them into a data change request, remove the fields from the Life Science Data Change Definition Managed Fields record. The fields that are removed no longer go through data change request approval on the iPad.

**A value that an automation fills in may be overwritten after an offline sync**

Because the mobile app does not run automation, a value that a before-save flow (or a flow that runs when a record is created or updated) fills in on the web can be lost after a create on the mobile app syncs. The device sends a Data Change Request. It does not send or apply the flow.

When Salesforce creates the actual record, a flow on the server can still fill in the value—for example, ContactPointAddress Name set to the parent account name, a hyphen, and the street. Next, Salesforce applies the Data Change Request using the values the mobile app stored. Only fields you have marked as managed are left alone. Any other field, such as Name, is written again from those stored values and replaces what the flow set. If the flow runs only when a record is created, it does not run again on that update, so the mobile app’s original value stays. A value that stays correct on the web can look like it reverted on the iPad.

To keep the flow’s value, do one of the following.

- Set the custom flow to run when a record is created or updated (set the record-triggered flow's trigger condition as "A record is created or updated"), so it fills the value in again on the second save.
- [Create a Life Sciences Data Change Definition Managed Field](https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_create_managed_fields.htm&release=264.0.0&type=5 "Managed fields determine which updates trigger a data change request for supported objects. Creating records for each object makes sure that changes to critical data are reviewed, validated, and approved through the Data Change Request workflow."), with validation type as Internal and the Apply Change Immediately setting turned off.

The second save then skips that field, and the value from the first save is kept.

- **[Set Up Data Change Request by User Profile](https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_setup.htm&release=264.0.0&type=5)**  
    Control how you govern data updates for various objects in Life Sciences Cloud for Customer Engagement. Specify whether changes apply immediately or require review before finalization. This setup makes sure that data updates comply with your organization’s review policies and support profile-specific handling of data changes.
- **[Set Up Data Change Request Validation Types](https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_setup_validation_types.htm&release=264.0.0&type=5)**  
    Use validation types to define the validation of data change requests for different record types. Configure each request to go through internal validation, which your organization manages, or external validation, managed by OneKey. Select the option that aligns with your organization's quality requirements.
- **[Configure Related Lists for Data Change Requests](https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_related_list.htm&release=264.0.0&type=5)**  
    To enable users to access all the data change requests that they created for a specific record, add the Life Science - Related List component to the Life Science Data Change Request record page.
- **[Create Life Science Data Change Definition Managed Fields](https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_create_managed_fields.htm&release=264.0.0&type=5)**  
    Managed fields determine which updates trigger a data change request for supported objects. Creating records for each object makes sure that changes to critical data are reviewed, validated, and approved through the Data Change Request workflow.
- **[Approve or Reject a Data Change Request](https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_approve_reject_tab.htm&release=264.0.0&type=5)**  
    Review and act on data change requests submitted directly by users in the Life Sciences Cloud for Customer Engagement app. Create a Lightning Component tab to approve or reject a change request.
- **[Mobile App Configuration for Data Change Request](https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_dbschema_metadata.htm&release=264.0.0&type=5)**  
    Configure object metadata settings for the supported Data Change Request objects. Generate a metadata cache to package the configuration into a downloadable metadata cache that the iPad uses for online and offline access.