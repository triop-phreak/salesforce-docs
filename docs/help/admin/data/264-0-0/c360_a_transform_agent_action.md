---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a67d2b655660809cd6fa51a20684054808dfc5dcadfad57782669a7eee4e2afb
title: Transform Agent Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_transform_agent_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_transform_agent_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76cb94aa351193acce4976206cc17983a749248989ed4907f1d27e5c5c3fb3b7
description: Standard Agentforce actions that the Transform Agent uses to create, run, monitor, and manage data transforms.
products:
  - Data 360
release: "264"
---
# Transform Agent Actions

Standard Agentforce actions that the Transform Agent uses to create, run, monitor, and manage data transforms.

   
| Action | API Name | Reference action | Purpose |
| --- | --- | --- | --- |
| Create Data Transform | CdpCreateDataTransform | cdpCreateDataTransforms | Creates a data transform from natural language. Generates SQL. |
| Run Data Transform | CdpRunDataTransforms | CdpRunDataTransforms | Starts a run. |
| Retry Data Transform | CdpRetryDataTransform | cdpRetryDataTransform | Retries a create or run that didn't complete. |
| Refresh Data Transform Status | CdpRefreshDataTransformStatus | cdpRefreshDataTransformStatus | Refreshes current status. |
| Get Data Transform Schedule | CdpGetDataTransformSchedule | cdpGetDataTransformSchedule | Returns schedule details. |
| Get Data Transform Run History | CdpGetDataTransformRunHistory | cdpGetDataTransformRunHistory | Returns run history. |
| Cancel Data Transform | CdpCancelDataTransform | cdpCancelDataTransform | Cancels a run in progress. |
| Delete Data Transform | CdpDeleteDataTransform | cdpDeleteDataTransform | Deletes a transform. |

## Create Data Transform

Creates a data transform. This action generates SQL from your natural-language description.

- Inputs: dataTransformApiName, dcSql, dataTransformTarget, dataTransformLabel, dataTransformDescription, dataSpaceName, currencyIsoCode, targetCategory, targetPrimaryKey,
- Outputs: dataTransformApiName
- Sample utterances
    - For the opportunity home DLO, can you please fill records with empty lead source values with "other"?
    - Create transform.
    - Create a new column called "duration" which is the difference in time between the created and closed date in the opportunity home DLO.
    - Can you fill all of the empty billing country records with the appropriate country based on billing state and city in the account DLO?
    - Find all missing and improperly formatted values in the zip/postal code field and replace them with "00000" in the account DLO.
- Guidelines
    - The target can be an existing DLO or DMO.
    - To create a new target object, provide a primary key and fully qualified key columns. The create flow builds the object from the generated SQL.
    - For a new DLO, provide a category: Profile, Engagement, or Others.
    - For an Engagement DLO, provide an event time field.
    - Optionally provide a record modified field so the object can track when records change.

## Run Data Transform

Runs a data transform.

- Inputs: dataTransformApiNameOrId
- Outputs: success, errors
- Sample utterances
    - Run the transform "X". (Replace X with the name or API name or ID.)
    - Please run the "X" transform right away.
    - Start the "X" transform now.

## Retry Data Transform

Retries a data transform by name or API name or ID. Use this action when the create didn't finish or a run didn't complete. Don't use it in place of Run for an active transform.

- Inputs: dataTransformApiNameOrId
- Outputs: success, errors
- Sample utterances
    - Try creating the "X" transform again.
    - Restart the failed creation process for data transform "X".

## Refresh Data Transform Status

Refreshes the status of a data transform.

- Inputs: dataTransformApiNameOrId
- Outputs: success, errors
- Sample utterances
    - Give me a status update on the "X" transform.
    - Update the status for data transform "X".

## Get Data Transform Schedule

Gets schedule details for a data transform by name or API name or ID.

- Inputs: dataTransformApiNameOrId
- Outputs: scheduleObject, frequency, nextScheduledDate, time, type, interval, weekOfMonth, dayOfWeek, daysOfWeek, daysOfMonth
- Sample utterances
    - Show me the schedule for the "X" transform.
    - When is my "X" transform supposed to run next?

## Get Data Transform Run History

Gets run history for a data transform.

- Inputs: dataTransformApiNameOrId, limitNumber, offsetNumber
- Outputs: historyObjects
- Sample utterances
    - Show me the history of the last 5 runs for the "X" transform.
    - What was the duration of the most recent run for API name "X"?

## Cancel Data Transform

Cancels a data transform run that's in progress.

- Inputs: dataTransformApiNameOrId
- Outputs: success, errors
- Sample utterances
    - Stop the current run of the "X" transform.
    - Cancel the data transform process for API name "X".

## Delete Data Transform

Deletes a data transform by API name or ID. The agent asks you to confirm. Deleting the transform doesn't delete the target DLO or DMO.

- Inputs: dataTransformApiNameOrId
- Outputs: success, errors
- Sample utterances
    - Remove the transform named "X".
    - Delete the data transform with API name "X".