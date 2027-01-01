---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad71c1d556d6e6c265929d2529c24d1df2816beabc8e153f1ec025d3707b92ed
title: Activity History Fields and Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_activity_history_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_activity_history_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed091d5434dea64318b240f244327078fe3bd6502d6a8d0db2b12a570567b11e
description: Look up the fields shown in the activity history dashboard and the full set of user actions that Apromore records. Each action belongs to an action type, such as Authentication, Authorization, Admin activity, Resource management, or Analysis, and applies to a log, model, folder, group, role, or user.
products:
  - Data 360
release: "264"
---
# Activity History Fields and Actions

Look up the fields shown in the activity history dashboard and the full set of user actions that Apromore records. Each action belongs to an action type, such as Authentication, Authorization, Admin activity, Resource management, or Analysis, and applies to a log, model, folder, group, role, or user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

The activity history dashboard records the fields and actions described in these tables. For each activity, Apromore assigns an action and an action type.

## Activity History Fields

 
| Field | Description |
| --- | --- |
| Timestamp | Time of the activity in YYYY-MM-DD and HH:MM:SS format. |
| Username | Name of the user who performed the activity. |
| User role | Role of the user who performed the activity. |
| User IP | Network IP address of the user. |
| Action | Specific activity that the user performed, such as User login. |
| Action Type | Category of the activity, such as Authentication. |
| Target Name | Name of the artifact used during the activity, such as a folder named test\_folder. |
| Target Type | Type of the artifact used during the activity, such as FOLDER. |
| Target ID | Auto-generated numeric ID that matches the artifact in your Workspace list view. |

## Log Activities

 
| Action | Action type |
| --- | --- |
| Copy log into a folder | Resource management |
| Delete log | Resource management |
| Export log | Resource management |
| Import log | Resource management |
| Move log into a folder | Resource management |
| Open log in dashboard | Analysis |
| Open log in process discoverer | Analysis |
| Rename log | Resource management |

## Model Activities

 
| Action | Action type |
| --- | --- |
| Copy a model into a folder | Resource management |
| Delete model | Resource management |
| Export model | Resource management |
| Import model | Resource management |
| Move a model into a folder | Resource management |
| Open model in the editor | Analysis |
| Rename model | Resource management |

## Folder Activities

 
| Action | Action type |
| --- | --- |
| Create folder | Resource management |
| Delete folder | Resource management |
| Move a folder into a folder | Resource management |
| Rename folder | Resource management |

## Group Activities

 
| Action | Action type |
| --- | --- |
| Assign homepage | Admin activity |
| Change access rights for a folder | Admin activity |
| Change access rights for log | Admin activity |
| Change access rights for model | Admin activity |
| Create group | Admin activity |
| Delete a group | Admin activity |
| Remove permissions from a folder | Admin activity |
| Remove permissions from the log | Admin activity |
| Remove permissions from model | Admin activity |
| Rename group | Admin activity |

## Role Activities

 
| Action | Action type |
| --- | --- |
| Change role permissions | Admin activity |
| Create role | Admin activity |
| Delete role | Admin activity |

## User Activities

 
| Action | Action type |
| --- | --- |
| Add user to group | Admin activity |
| Assign homepage | Admin activity |
| Change user role | Admin activity |
| Change access rights for a folder | Admin activity |
| Change access rights for log | Admin activity |
| Change access rights for model | Admin activity |
| Create user | Admin activity |
| Delete user | Admin activity |
| Remove a user from a group | Admin activity |
| Transfer ownership | Resource management |
| User login | Authentication |
| User logout | Authentication |

## Publication Activities

Apromore records the progress of a process model through the publication approval workflow with these action types. For how requester and approver groups drive this workflow, see [Manage Requester-Approver Relationships](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_groups_requester_approver.htm&release=264.0.0&type=5 "Set up a relationship between a Requesters group and an Approvers group to control the model publication approval workflow in Apromore. Users in a Requesters group submit publication requests, and users in the associated Approvers group review and approve them.").

 
| Action type | Description |
| --- | --- |
| Publication request | A requester submits a process model for approval. |
| Publication approved by first approver | The first approver approves a publication request. |
| Publication approved by second approver | The second approver approves a publication request. |
| Publication rejected by first approver | The first approver rejects a publication request. |
| Publication rejected by second approver | The second approver rejects a publication request. |
| Publication cancelled | A pending publication request is cancelled. |
| Publication unpublished | A published model is unpublished. |
| Model published, no approval required. | A model is published directly because no approval is required. |
| Renew of Published Model. | A published model is renewed. |