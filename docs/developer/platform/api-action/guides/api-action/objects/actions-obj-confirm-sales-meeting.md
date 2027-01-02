---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 364c6f6412bfafeab96ae38909591cdf7cdd3ae466870c8e1b05118a8aa750a2
title: Confirm Sales Meeting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-confirm-sales-meeting.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-confirm-sales-meeting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69bc6e4b42629f7c91664cb0665ce03f578d21fe43fba9f5c67efb281e75c789
products:
  - Salesforce Platform
---

# Confirm Sales Meeting

Confirms a meeting time that's part of a request to get available meeting time slots.

Salesforce Inbox must be enabled in your org.

This object is available in API version 66.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/confirmSalesMeeting`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`meetingRequestId`|string|Required. The ID of the meeting request associated with a Get Available Meeting Times request.|
|`meetingTime`|string|Required. The meeting time in epoch milliseconds corresponding to the selected start time.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`meetingStatus`|string|The status of the meeting scheduling attempt.|
|`outputErrorCode`|string|The error code returned by the Confirm Sales Meeting action.|
|`outputErrorMessage`|string|The error message returned by the Confirm Sales Meeting action.|

## Usage

**Sample Input**

```apex
{
    "inputs": [
        {
            "meetingRequestId": "0MRXX00000001ABCDE",
            "meetingTime": "1752566400000"
        }
    ]
}
```

**Sample Output**

```apex
{
    "outputs": [
        {
            "meetingStatus": "Success"
        }
    ]
}
```

**note:** If an error occurs, the output includes `outputErrorCode` and `outputErrorMessage` fields instead of `meetingStatus`.

For more information about this invocable action, see [Sales | Return Calendar Link](https://help.salesforce.com/s/articleView?id=ai.agent_ref_return_calendar_link.htm) and [Sales | Send Meeting Request](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_send_meeting_request.htm&) in the Agentforce Standard Action Reference and [Flow Core Actions: Generate Sales Meeting Link Action](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_generate_sales_meeting_link.htm) in Salesforce Help.

