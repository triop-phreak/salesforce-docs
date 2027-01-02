---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92e4650bed411cfdcaae64193c1bf401c5f0f380751d30d5dca7de031e6ae27c
title: Associate Actions to Records with Process Builder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce_guided_engagement/guides/guided-engagement-setup-process-builder.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-setup-process-builder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abe4bbfab2c9b8c7f9ea2f10b3ad42b04399a7f54804b2997ed674aa588b9166
products:
  - Service Cloud
---

# Associate Actions to Records with Process Builder

Process Builder is a point-and-click automation tool that you can use to design processes that kick off when a new or updated record meets specific criteria. After you create flows and quick actions, you can associate them with a record by building a process. Use Process Builder to create a process that, when triggered, creates a RecordAction. The RecordAction represents an association between an action and the record that kicked off the process.

RecordActions appear in the Actions & Recommendations component on the record page, ready for your users to start.

**note:** When you associate actions to records using Process Builder, you override any channel defaults that you configured in an Actions & Recommendations deployment.

1.  [Define the process properties](https://help.salesforce.com/articleView?id=process_properties.htm).

    The process properties uniquely identify your process.

2.  [Configure the process trigger](https://help.salesforce.com/articleView?id=process_start.htm).

    Every process includes a trigger, which tells the process when to start. How you configure that trigger depends on what type of process you’re creating.

3.  [Add process criteria](https://help.salesforce.com/articleView?id=process_criteria.htm).

    Define the criteria that must be true before the process can execute the associated actions.

4.  [Add actions to your process](https://help.salesforce.com/articleView?id=process_action.htm) and [create a record from the process](https://help.salesforce.com/articleView?id=process_action_create.htm).

    After you define a criteria node, create a record from the process when criteria are met. Actions are executed in the order in which they appear in the Process Builder.

    **note:** Flows is a supported Action Type in Process Builder. This type is different from creating a RecordAction. An Action Type of Flows supports only flows that don’t have screens, and is invoked immediately when the process is triggered. Creating a RecordAction doesn’t invoke the flow; rather, it associates a record with the flow so that your users can run it.

    **important:** To associate flows or quick actions to records, you must create a RecordAction.

    Specify the following.

    -   Action Type: Create a Record
    -   Record Type: RecordAction
    Set field values for the Create a Record action.

    |Field|Type|Value|
    |-----|----|-----|
    |Action|Picklist|Specify the action that you want to associate with the record.|
    |Action Type|Picklist|Specify whether the action is a flow or a quick action.|
    |Order|Number|Specify the order of the action among all actions associated with this record. Actions are ordered in comparison to other actions in their pinned or unpinned region. If two actions have the same order, then they are sorted by their last modified date.|
    |Parent Record ID|Field Reference|Specify the record associated with the action. For most use cases, select the ID for the object you’ve selected for your process trigger. For example, if you used the contact object, set the value to `[Contact].Id`.|
    |Is Mandatory|Boolean|If set to `True`, the flow is required. When a mandatory screen flow is launched, if the user tries to close the tab or window, a message appears and reminds the user to complete the flow. The reminder doesn’t appear for quick actions or autolaunched flows.|
    |Hide Remove Action in UI|Boolean|If set to `True`, users can’t see the Remove option for the action in the component. However, actions can still be deleted using the API.|
    |Pinned|Picklist|Specify whether the action is pinned to the top or bottom of the component. To display the action in the unpinned region, use None.|

5.  Activate your process.


When your criteria are met and your process runs, the actions that you specified are associated with the parent record.


## Example
Create a process that adds a required flow for users to verify a contact’s information, like an email address, when their phone number changes.

1.  Choose the contact object, and start the process when a record is created or edited.

    ![Screen shot of the Process Builder start screen.](https://developer.salesforce.com/docs/media/guided_engagement_process_builder_start.png)

2.  Create criteria for when the `[Contact].MobilePhone` field changes.

    ![Screen shot of the criteria window with specified changes.](https://developer.salesforce.com/docs/media/guided_engagement_process_builder_criteria.png)

3.  Add a Create a Record action, and specify `RecordAction` for the Record Type
4.  Set field values for the record, pointing to your `Verify_Information` flow and the parent record ID. To encourage the user to complete this flow, specify the Is Mandatory field as `True`.

    ![Screen shot of the create a record window with specified changes.](https://developer.salesforce.com/docs/media/guided_engagement_process_builder_create_record_action.png)

5.  Activate the process.

    When the contact’s MobilePhone field changes, the Verify Information flow opens as a subtab on the contact record. An asterisk next to the flow indicates that it is mandatory.


