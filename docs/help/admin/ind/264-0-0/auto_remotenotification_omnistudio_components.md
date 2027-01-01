---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd1ecb35c0725aadf839f184bc55e20aadb43e1c77e315af835253610d43bf93
title: Omnistudio Components for Remote Vehicle Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remotenotification_omnistudio_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remotenotification_omnistudio_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b7f04af40d4b58b46c1c5bef7bf536bd106faf91667d742acfc5ac77b1457dc
description: The Remote Vehicle Notifications and Alerts service process uses multiple Omnistudio components that help users remotely send notifications from a Vehicle record page.
products:
  - Automotive
release: "264"
---
# Omnistudio Components for Remote Vehicle Notifications

The Remote Vehicle Notifications and Alerts service process uses multiple Omnistudio components that help users remotely send notifications from a Vehicle record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Omniscript

The ConctVehicleRemoteActions/SendNotification omniscript contains Flexcards and integration procedures that users can use to easily send a remote notification to drivers or to the human machine interface (HMI) of a vehicle.

When users launch this Omniscript as a service process from the Action Launcher, they can select an object and a record, and type in a message. When they apply their changes, the integration makes an external call to the telematics provider system. A case is created and the request is sent to the telematics system. After the request is completed, the case is updated with either a failure or a success response, and the driver receives the message.

## FlexCards

Review the predefined Flexcards.

 
| Name | Descriptions |
| --- | --- |
| RemoteActionsDisplaySummary | Shows the summary screen after a user requests a remote action or sends a remote notification. |

## Integration Procedures

Review the predefined integration procedure.

 
| Name | Descriptions |
| --- | --- |
| RemoteActions/GetObjectsForNotification | Fetches a list of all the objects that the user can select from to set as the context for a remote notification. |
| RemoteActions/GetRecordsForNotification | Fetches a list of all the records for the object that the user sets as the context for a remote notification. |
| RemoteActions/CreateCaseForNotification | Creates a case record for a remote notification service catalog request. |