---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3625e446deb3056e88ccc825a96e23b17994c278e03f72c939737dcacfab4a5e
title: Change Who Gets Consumption Threshold Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_change_who_gets_threshold_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_who_gets_threshold_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ad822ce3d159f97979b650e6958e1e4e8934169ebdb1e8e8679a5166d177008
description: By default, the Digital Wallet Consumption Threshold Alerts flow sends notifications to all users who are assigned the System Administrator profile. However, you can change the flow behavior to send notifications to users who belong to a public group or are assigned a specific permission set.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Change Who Gets Consumption Threshold Alerts

By default, the Digital Wallet Consumption Threshold Alerts flow sends notifications to all users who are assigned the System Administrator profile. However, you can change the flow behavior to send notifications to users who belong to a public group or are assigned a specific permission set.

#### See Also

- [_Salesforce Help_: Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)
- [_Salesforce Help_: Create and Edit Public Groups](https://help.salesforce.com/s/articleView?id=platform.creating_and_editing_groups.htm&language=en_US)

## Delete the Existing User Recipient Behavior

To notify users assigned to a profile other than the System Administrator, see [Configure and Activate the Consumption Threshold Alerts Flow](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_alerts_create.htm&release=264.0.0&type=5 "Quickly configure consumption thresholds alerts using the provided Consumption Threshold Alerts template. Alerts trigger only for consumption cards with active entitlements."). You can easily swap the profile name in the flow.

To send notifications to users in a public group or permission set requires additional modifications to the flow. First delete the existing elements that retrieve all users with the System Administrator profile.

1. Create a new flow with the Consumption Threshold Alerts template or open an existing Consumption Threshold Alerts flow to edit it.
2. With flow open, click the Create Alert and Notify action in the flow itself or click the element in the toolbox in the side panel to edit it.
3. Go to Set Inputs for the Selected Action. Clear the value from the Recipient IDs input. This will allow us to delete the flow elements that were previously referenced here.
4. Go back to the main Flow Builder pane. Find the Collect User IDs element.
    1. Click the element.
    2. Click remove element.
    3. Repeat for the Get Users and Get Sys Admin Profile elements.
5. To set your new recipients, now follow the steps for sending alerts to either users in a public group or users with a certain permission set.

## Send Notifications to Users in a Public Group

Before starting, complete the instructions above in Delete the Existing User Recipient Behavior. To ensure that all users in a specific public group get consumption notifications, follow the steps below.

The instructions below assume that you have a [public group](https://help.salesforce.com/s/articleView?id=platform.ls_create_public_groups.htm&type=5&language=en_US) you’d like to use and have assigned users to it. These instructions only cover how to notify users that are directly part of a Public Group. It doesn’t consider members of a nested group.

1. Open the flow you edited in the first set of steps on this page (Delete the Existing User Recipient Behavior).
2. Add a Get Records element to retrieve the desired Group object.
    1. In the main Flow Builder pane, click the + immediately below the Has Cards decision branch label.
    2. Select Get Records. Go to the edit pane.
    3. Set Object to Group.
    4. Add a new Filter. Set the Field to DeveloperName. Set Operator to Equals. Set Value to the developer name of the group you’d like to select.
    5. Set How Many Records to Store to Only the first record.
    6. Add a label and name for the element.
3. Add another Get Records element to retrieve all Group Member records for your group.
    1. In the main Flow Builder pane, click the + immediately below the Get Records element you just added.
    2. Select Get Records. Go to the edit pane.
    3. Set Object to Group Member.
    4. Configure the Filter. Set the Field to GroupId. Set Operator to Equals. Set Value to Group from \[Name of previous element\] > Id.
    5. Set How Many Records to Store to All Records.
    6. Add a label and name for the element.
4. Add a Transform element to collect the user or group IDs from the group members you just selected.
    1. In the main Flow Builder pane, click the + immediately below the Get Records element you just added.
    2. Select Transform. Go to the edit pane.
    3. Click the + next to Source Data. Select the name of your Group Member Get Records element.
    4. Click the + next to Target Data. Select Text as the data type and check the box to allow multiple elements.
    5. Under Source Data, click the socket icon next to UserOrGroupId, then click the socket icon next to the new resource you created in the Target Data section. This establishes the mapping.
    6. Add a label and name for the element.
5. Find the Create Alert and Notify element.
    1. Click the element to edit it.
    2. Go to the Recipients IDs parameter.
    3. Select the name of the output collection from the user IDs transform element.
6. Add another Get Records element to retrieve all Users matching the user or group IDs we collected.
    1. In the main Flow Builder pane, click the + immediately below the Transform element you just added.
    2. Select Get Records. Go to the edit pane.
    3. Set Object to User.
    4. Configure the Filter. Set Field to UserId. Set Operator to In. Set Value to \[Name of output collection from the user or group IDs transform element\].
    5. Set How Many Records to Store to All Records.
    6. Add a label and name for the element.
7. Add another Transform element to collect user IDs from the users you just selected.
    1. In the main Flow Builder pane, click the + immediately below the Get Records element you just added.
    2. Select Transform. Go to the edit pane.
    3. Click the + next to Source Data. Select the name of your User Get Records element.
    4. Click the + next to Target Data. Select Text as the data type and check the box to allow multiple elements.
    5. Under Source Data, click the socket icon next to UserId, then click the socket icon next to the new resource you created in the Target Data section. This establishes the mapping.
    6. Add a label and name for the element.
8. To keep your changes, click Save. The original flow template stays the same.
9. To start notifications, click Activate.

## Send Notifications to Users with a Permission Set

Before starting, complete the instructions above in Delete the Existing User Recipient Behavior. To ensure that all users with a specific permissions set get consumption notifications, follow the steps below.

These instructions assume that you already have a permission set to use and have assigned users to it. These instructions cover how to notify users with a specific permission set directly assigned. This method doesn’t consider users that have the permission set assigned as part of a permission set group. However, this method can easily be adapted to notify users that have a specific permission set group assignment. Simply use the Permission Set Group object instead of the Permission Set object in the following instructions.

1. Open the flow you edited in the first set of steps on this page (Delete the Existing User Recipient Behavior).
2. Add a Get Records element to retrieve the desired Permission Set object.
    1. In the main Flow Builder pane, click the + immediately below the Has Cards decision branch label.
    2. Select Get Records. Go to the edit pane.
    3. Set Object to Permission Set
    4. Add a new Filter. Set Field to Name. Set Operator to Equals. Set Value to the name of the permission set you’d like to use.
    5. Set How Many Records to Store to Only the first record
    6. Add a label and name for the element
3. Add another Get Records element to retrieve all Permission Set Assignment records for your permission set.
    1. In the main Flow Builder pane, click the + immediately below the Get Records element you just added.
    2. Select Get Records. Go to the edit pane.
    3. Set Object to Permission Set Assignment.
    4. Configure Filter. Set Field to PermissionSetId (or if using Permission Set Group, PermissionSetGroupId). Set Operator to Equals. Set Value to Permission Set from \[Name of Permission Set Get Records element\] > Id
    5. Set How Many Records to Store to All Records.
    6. Add a label and name for the element.
4. Add a Transform element to collect user IDs from the permission set assignments you just selected.
    1. In the main Flow Builder pane, click the + immediately below the Get Records element you just added.
    2. Select Transform. Go to the edit pane.
    3. Click the + next to Source Data. Select the name of your Permission Set Assignments Get Records element.
    4. Click the + next to Target Data. Select Text as the data type and check the box to allow multiple elements.
    5. Under Source Data, click the socket icon next to AssigneeId, then click the socket icon next to the new resource you created in the Target Data section. This establishes the mapping.
    6. Add a label and name for the element.
5. Find the Create Alert and Notify element. Add the user IDs you just collected as an input parameter.
    1. Click the element to edit it.
    2. Go to the Recipients IDs parameter.
    3. Select the name of the output collection from the user IDs transform element.
6. To keep your changes, click Save. The original flow template stays the same.
7. To start notifications, click Activate.