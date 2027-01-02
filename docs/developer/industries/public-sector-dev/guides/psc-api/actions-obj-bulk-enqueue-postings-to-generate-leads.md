---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb59428d1b7b65e95f873a23520a1d10ce916bfe3989da39becc3df1ec8121d2
title: Bulk Enqueue Postings to Generate Leads Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/actions-obj-bulk-enqueue-postings-to-generate-leads.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/actions-obj-bulk-enqueue-postings-to-generate-leads.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e7053ef5e0ac9041283e59edbafa31174302547b3fff32f3c4d883edbeb4e5f
products:
  - Public Sector
---

# Bulk Enqueue Postings to Generate Leads Action

Enqueues recruitment posting IDs so that candidate leads are generated asynchronously.

This action is available in API version 68.0 and later.

Pass one or more `RecruitmentPosting` IDs to enqueue asynchronous candidate lead generation. Duplicate IDs are removed before enqueueing. Postings that generated leads in the last 24 hours are skipped. The action returns as soon as the postings are enqueued and doesn't wait for leads to be created. Use it from a scheduled flow, a process, or REST API.

You can pass up to 2,000 posting IDs in one request. If you pass more, the request fails with the `INVALID_INPUT` error.

## Special Access Rules

To access the Bulk Enqueue Postings to Generate Leads action, your org must have the Talent Recruitment Management Specialist Add-on, and the user must have the **Talent Recruitment Management Specialist Access** permission set. When you invoke this action from a scheduled flow, it runs as the Automated Process user. For setup, see [Set Up Lead Sourcing](https://help.salesforce.com/s/articleView?id=ind.aps_recruitment_campaigns_lead_sourcing.htm).

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/bulkEnqueuePostingsToGenLeads`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: GET, POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`recruitmentPostingIds`|String[]|Required.<br/>A collection of `RecruitmentPosting` record IDs to enqueue for candidate lead generation. Accepts 15-character or 18-character IDs. You can also pass a comma-separated string of IDs. The action normalizes IDs to the 15-character format and removes duplicates, keeping the first occurrence of each ID. Maximum 2,000 IDs per request. Non-existent posting IDs are reported as `FAILED` in the response.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`enqueuedPostings`|Apex-defined variable|The enqueue result for each recruitment posting ID. Each item includes:<ul><li>`recruitmentPostingId` (String)—The recruitment posting ID from the request.</li><li>`status` (String)—The outcome of the enqueue attempt. Valid values:<ul><li>`ENQUEUED`—The posting was enqueued. Lead generation continues asynchronously.</li><li>`SKIPPED`—The posting wasn't enqueued because it generated leads in the last 24 hours. Skipped postings don't cause the overall action to fail.</li><li>`FAILED`—The posting couldn't be enqueued. See `errorMessage`.</li></ul></li><li>`mqMessageId` (String)—The message ID of the enqueued request. Returned only when `status` is `ENQUEUED`. Retain this value to track the asynchronous request.</li><li>`errorMessage` (String)—Why the posting wasn't enqueued. Returned only when `status` is `SKIPPED` or `FAILED`.</li></ul>|
|`responseMessage`|String|A summary of the operation, such as how many postings were enqueued, skipped, or failed.|

The invocable action result also includes `isSuccess`. This value is `true` when every posting is `ENQUEUED` or `SKIPPED`. If any posting is `FAILED`, `isSuccess` is `false` and the result includes `errors`. Always inspect `status` on each item in `enqueuedPostings`.

## Example

**GET**

This example shows how to get the details of the Bulk Enqueue Postings to Generate Leads action type.


```nolang
curl --include --request GET \
--header 'Authorization: Bearer 00DR...xyz' \
--header 'Content-Type: application/json' \
"https://instance.salesforce.com/services/data/v68.0/actions/standard/bulkEnqueuePostingsToGenLeads"

```

**POST**

Here’s a request for the Bulk Enqueue Postings to Generate Leads action.


```nolang
{
  "inputs": [
    {
      "recruitmentPostingIds": [
        "a03xx0000001QzAAI",
        "a03xx0000001QzBAI"
      ]
    }
  ]
}

```

Here’s a response for the Bulk Enqueue Postings to Generate Leads action.


```nolang
[
    {
        "actionName": "bulkEnqueuePostingsToGenLeads",
        "errors": null,
        "invocationId": null,
        "isSuccess": true,
        "outcome": null,
        "outputValues": {
            "enqueuedPostings": [
                {
                    "recruitmentPostingId": "a03xx0000001QzAAI",
                    "status": "ENQUEUED",
                    "mqMessageId": "707xx0000004L1vAAE"
                },
                {
                    "recruitmentPostingId": "a03xx0000001QzBAI",
                    "status": "SKIPPED",
                    "errorMessage": "Posting generated leads within the last 24 hours"
                }
            ],
            "responseMessage": "Enqueued 1 posting(s). Skipped 1 (generated within last 24h). 0 failed."
        },
        "sortOrder": -1,
        "version": 1
    }
]

```

**See Also**  


-   [*Salesforce Help*: Set Up Lead Sourcing](https://help.salesforce.com/s/articleView?id=ind.aps_recruitment_campaigns_lead_sourcing.htm)

