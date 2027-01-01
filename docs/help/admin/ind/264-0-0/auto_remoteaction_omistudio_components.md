---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6cb24840f1a997ce19f58f23d76f0c7e52c6d50215ddadce37e08e31744e46a
title: Omnistudio Components for Remote Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remoteaction_omistudio_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remoteaction_omistudio_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf98b1c83cae245159230652699bdc370369bd29d5fc9ec3d50dfde5fe597717
description: The Remote Vehicle Door Lock and Unlock service process uses multiple Omnistudio components that help users remotely lock or unlock doors from a Vehicle record page.
products:
  - Automotive
release: "264"
---
# Omnistudio Components for Remote Actions

The Remote Vehicle Door Lock and Unlock service process uses multiple Omnistudio components that help users remotely lock or unlock doors from a Vehicle record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Omniscript

Users can easily launch a remote action for locking and unlocking doors by using the Flexcards, Data Mappers, and integration procedures in the ConctVehicleRemoteActions/DoorLockUnlock Omniscript.

When users launch this Omniscript as a service process from the Action Launcher, the integration API makes an external call to the telematics provider system. The user can view the status of all doors of the vehicle, and change the status of one or multiple doors. A case is created and the request is sent to the telematics system. After the request is completed, the case is updated with either a failure or success response, and the door statuses reflect the changes.

## FlexCards

Review the predefined Flexcards.

 
| Name | Descriptions |
| --- | --- |
| RemoteActionsDisplayDoorLockUnlockStatus | Shows the status of all doors in a vehicle, locked or unlocked. |
| RemoteActionsDisplaySummary | Shows the summary screen after a remote action is requested or a remote notification is sent. |

## Integration Procedures

Review the predefined integration procedure.

 
| Name | Descriptions |
| --- | --- |
| RemoteActions/CreateCaseForRemoteOperation | Creates a case record for a remote operation service catalog request. |
| RemoteActions/DoorLockUnlockStatus | Gets the status of all vehicle doors, locked or unlocked, from an external call. |

## Omnistudio Data Mappers

Review the predefined Data Mappers.

 
| Name | Descriptions |
| --- | --- |
| RemoteActionsTransformDoorStatusList | Transforms the integration call’s response to show in a specific list format. |
| RemoteActionsTransformDoorStatusResponse | Transforms the status list to show in a specific format on the Flexcard. |