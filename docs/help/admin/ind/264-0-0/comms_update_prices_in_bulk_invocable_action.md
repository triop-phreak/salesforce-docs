---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 939338e9d2aba4c5b71df5003205ead88d1b6336eabd121c9386b3eb25c6911f
title: Update Prices in Bulk Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_update_prices_in_bulk_invocable_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_update_prices_in_bulk_invocable_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2f658ec8087a9c0f990423612774fd647d8335dab068e5a2b0998c54e4b265c
description: Apply price overrides across multiple quote line items in a single asynchronous request, without editing each line item individually.
products:
  - Communications
release: "264"
---
# Update Prices in Bulk Invocable Action

Apply price overrides across multiple quote line items in a single asynchronous request, without editing each line item individually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Available in Flow Builder and Agentforce for flows running API version 67.0 and later, the action starts a bulk price update job and immediately returns an asynchronous job ID for tracking status. The Bulk Price Update service performs all business validation, including parent-child relationship checks, pricing field validation, and price range checks, after the job starts.

## Input Values

   
| Parameter | Required | Description | Data Type |
| --- | --- | --- | --- |
| quoteId | Yes | The ID of the quote whose line-item prices are being updated. | String |
| updates | Yes | A JSON array of update objects. Each object requires `rootQuoteLineItemId`, `quoteLineItemId`, and a `pricingData` map of `{ <fieldApiName>: <absolutePrice> }`. | String (JSON array) |
| checkAsyncJobStatus | No | Optional. A Boolean value that indicates whether to check for running asynchronous jobs on the quote before starting the update. The default value is `true`. | Boolean |

## Output Values

  
| Parameter | Description | Data Type |
| --- | --- | --- |
| status | The status of the request. Valid values are `ACCEPTED` when queued and `FAILED` on envelope-level rejection. | String |
| success | A Boolean value that indicates whether the request was accepted and the asynchronous job was queued. | Boolean |
| quoteId | The ID of the quote. | String |
| asyncJobId | The batch job ID for status polling. | String |
| message | A human-readable status message. | String |
| error | An error message if the request was rejected. | String |

## Usage

Use this action when you need to update pricing overrides across many quote line items without updating each line item individually.

After the request is accepted, the action immediately returns an asynchronous job ID. Use the Get Async Job Status action to monitor the processing status.

The action delegates all business processing to the Bulk Price Update service. The invocable action performs only payload validation before submitting the asynchronous request.

## Extensibility

The Bulk Price Update service supports Apex hooks to trigger custom workflows during execution.

**Pre-Hook**

Execution & Availability: Supported via the `preHook` method defined in `B2BCmexAPIHookInterface`.

Behavior: If pre-flight validation fails during request kickoff (for example, malformed payload, invalid quote, or missing pricing field), the request is rejected synchronously before a job is enqueued. As a result, no batch fires and no post-hook runs.

**Post-Hooks**

Opt-in per org (configured via `bulkPriceUpdateHook` Setup > Custom Settings > Custom Class Implementation), post-hooks execute at two distinct fire points:

- Immediate Post-Hook (`executePostHook`): Runs synchronously on request acceptance with `phase=ACCEPTED` right after the batch job is enqueued. It fires strictly on the accepted path.
- Batch-Finish Post-Hook (`executePostHookForBatch`): Runs once from the batch finish handler upon completion with `phase=COMPLETED`. It receives an output payload containing `successCount`, `failureCount`, and a per-entry `results[]` array detailing the `{rootQuoteLineItemId, quoteLineItemId, status}` and failure message for each update entry.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note Post-hook exceptions are logged and swallowed by the manager so a failing hook never suppresses the accepted response, notifications, or finish handler processing.

## Considerations

- This action supports asynchronous processing only.
- Only one asynchronous job can run for a quote at a time unless `checkAsyncJobStatus` is set to `false`.
- The `updates` input must be a valid JSON array.
- Each update object must contain `rootQuoteLineItemId`, `quoteLineItemId`, and `pricingData`.
- The `pricingData` object maps pricing field API names to absolute override values.
- Multiple pricing fields can be updated for a single quote line item.

## Example Input

```json
{
  "quoteId": "0Q0XXXXXXXXXXXX",
  "updates": [
    {
      "rootQuoteLineItemId": "0QL9IXXXXXXXXXXWAQ",
      "quoteLineItemId": "0QL9IXXXXXXXXXXWAQ",
      "pricingData": {
        "vlocity_cmt__RecurringCharge__c": 4500,
        "vlocity_cmt__OneTimeCharge__c": 1500
      }
    },
    {
      "rootQuoteLineItemId": "0QL9IXXXXXXXXX9WAK",
      "quoteLineItemId": "0QL9IXXXXXXXXXXWAQ",
      "pricingData": {
        "vlocity_cmt__RecurringCharge__c": 5500,
        "vlocity_cmt__OneTimeCharge__c": 2500
      }
    }
  ],
  "checkAsyncJobStatus": true
}
```

## Example Output

```json
{
  "success": true,
  "quoteId": "0Q0XXXXXXXXXXXX",
  "status": "ACCEPTED",
  "asyncJobId": "707XXXXXXXXXXXX",
  "message": "Bulk price update accepted; poll asyncJobId for status."
}
```

## Error Handling

The action immediately returns a `FAILED` status when the request cannot be accepted.

Service-level validation errors are returned in the `Error` output using the following format:

```
[errorCode] errorMessage
```

For example,

```
[NOTHING_TO_UPDATE] Specify at least one entry for the updates parameter.
```

The action rejects the request before submitting the asynchronous job when:

- `quoteId` is blank.
- `updates` is blank.
- `updates` is not valid JSON.
- `updates` is not a JSON array.