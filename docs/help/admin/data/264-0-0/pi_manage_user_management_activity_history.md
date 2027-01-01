---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 414bb3e2b5bce3f7faac76475250c4adc75766290bcce55e4e0e9513d864fe85
title: Understand Activity History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_activity_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_activity_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f32aa87c67c634dec9186677343f27552f03f287dfa34108c5b1e96b34300a8
description: Activity history records the actions that users take in Apromore, so that you can monitor usage, troubleshoot issues, and keep records.
products:
  - Data 360
release: "264"
---
# Understand Activity History

Activity history records the actions that users take in Apromore, so that you can monitor usage, troubleshoot issues, and keep records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

Activity history records the timestamp of each activity that users perform, the assets used during that activity, and other related information. Use activity history to monitor user activity, troubleshoot issues, and maintain records of actions taken in Apromore.

## Who Sees Activity History

Administrators see the activity of all users in their organization. Users with other roles see only their own activity.

## Target Name and Target Type

Each activity that involves an artifact, such as a log, model, or folder, records a target name and a target type.

- Target Name is the name of the artifact used during the activity. For example, when you create a folder named test\_folder, the Target Name is test\_folder.
- Target Type is the type of artifact used during the activity. For example, when you create a folder, the Target Type is FOLDER.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note For login and logout activities, Apromore doesn't assign a target name or target type.

- **[View Activity History](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_activity_history_view.htm&release=264.0.0&type=5)**  
    To monitor usage, troubleshoot issues, and keep an audit trail of actions taken in Apromore, open the activity history dashboard to review, sort, and download user actions.
- **[Activity History Fields and Actions](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_activity_history_actions.htm&release=264.0.0&type=5)**  
    Look up the fields shown in the activity history dashboard and the full set of user actions that Apromore records. Each action belongs to an action type, such as Authentication, Authorization, Admin activity, Resource management, or Analysis, and applies to a log, model, folder, group, role, or user.