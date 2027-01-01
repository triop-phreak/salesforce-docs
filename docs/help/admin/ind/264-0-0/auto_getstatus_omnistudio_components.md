---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6539a8e59b1d8a713b3e254ff920ce3218975caea49e78d762cd851353179a4
title: Omnistudio Components For Vehicle Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_getstatus_omnistudio_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_getstatus_omnistudio_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dd8cdd98429fa017117c529d2bcdc2a8525c6257b2e1716569039163ba7b826
description: The Vehicle Status Panel uses multiple Omnistudio components that help users view telemetry metrics in real time on a Vehicle record.
products:
  - Automotive
release: "264"
---
# Omnistudio Components For Vehicle Status

The Vehicle Status Panel uses multiple Omnistudio components that help users view telemetry metrics in real time on a Vehicle record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## FlexCards

Review the predefined Flexcards.

 
| Name | Descriptions |
| --- | --- |
| ConnectedServicesVehicleStatusParentCard | Parent card that contains up to five cards that show vehicle status metrics. You can customize the Flexcard to show more than five metrics. Use the Lightning App Builder to add this card to a Vehicle record page. This card uses the Vehicle Identification Number of the vehicle record as the context. |
| ConnectedServicesVehicleSingleMetricCard | Shows the value for a single vehicle status metric. Admins can add multiple child Flexcards to the parent Flexcard based on the number of metrics they want to show on a Vehicle page. For example, if the admin wants to show 7 metrics on the Vehicle page, they add 7 ConnectedServicesVehicleSingleMetricCard flexcards to the ConnectedServicesVehicleStatusParentCard Flexcard. |
| ConnectedServicesVehicleDisplayNameCard | Shows the name of the vehicle for which the metric values are received from the external telematics system. |
| ConnectedServicesVehicleStatusRefreshTime | Shows the last refreshed time for the vehicle’s status metrics and a Refresh action that the user can select to get the latest metric values. |

## Integration Procedure

Review the predefined integration procedure.

 
| Name | Descriptions |
| --- | --- |
| RemoteActions/GetVehicleMetrics | Fetches the vehicle health metrics and status from the external telematics system via an integration layer to show on the parent card. |

## Omnistudio Data Mapper

Review the predefined data mappers.

 
| Name | Descriptions |
| --- | --- |
| RemoteActionsGetVehicleDisplayName | Fetches the name of the vehicle from a Vehicle record. |
| RemoteActionsTransformApexError | Transforms the integration call’s response to identify and set error values. |
| RemoteActionsTransformExposedAttributes | Transforms the exposed attributes on the parent Flexcard to match with the metrics in the integration call’s response. |
| RemoteActionsGetVehicleMetrics | Gets the status of a vehicle from an external system via an integration layer. |
| RemoteActionsTransformVehicleMetrics | Transforms the vehicle metrics from the integration call response to show in a specific format. |