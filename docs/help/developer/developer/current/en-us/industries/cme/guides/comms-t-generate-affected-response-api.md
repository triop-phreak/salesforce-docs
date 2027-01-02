---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cd3dbba4c720a1596eb337e4fd9c8eb2307ff2b76e5af51b0d41502bdc58888
title: Generate Affected Response API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-generate-affected-response-api.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-generate-affected-response-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 509a6312dbfd8aac4f46e24d35c8661cdd2828c9b22762c9e3e918a64bd5e8a9
products:
  - Industry Solutions
---
# Generate Affected Response API

As part of the generation of records, a cachedAPIChangeEntryId query parameter generates the cache data for the change entry Id passed in the input.

This call is required if the generateAction node is present in the response from Get Affected Cache. If you have at least one offer availability change based on the response you received from the Get Affected Cache, then you must execute certain populate cache APIs again using the catalog codes provided in the response. For example, you may receive the generateAction asking you to perform five of the populate cache APIs with the catalog code AS_hierarchywithpromotion.

The Generate Affected Response API:

- Checks if the Id is valid and the corresponding cachedAPIChangeEntryId record is unprocessed.

- Gets the cachedAPIchange Id and checks if the dependent change entry is processed. If not, then the API throws an error to indicate that the dependent records are not processed.

- If the generation is successful, the API marks the cachedAPIChangeEntryId record as processed.

This is the predefined sequence for specific types of records to generate:

| Sequence for the itemType     | Priority |
| ----------------------------- | -------- |
| dataProfileResultItem         | 1        |
| ruleSetCombinationResultItem  | 2        |
| contextDimensionsResultItem   | 3        |
| contextCombinationsResultItem | 4        |
| catalogCtxEligibilityResult   | 5        |
| offerItem                     | 6        |
| hierarchyResult               | 8        |
| priceResult                   | 9        |
| itemDetails                   | 10       |
| bundleWrapper                 | 11       |
| promotionWrapper              | 11       |
| item                          | 12       |
| orderConfiguration            | 13       |

For example, if you execute changeEntryId for bundle wrapper with sequence 11, but there is an unprocessed ChangeEntryId in the cachedAPIChange entry table for itemDetails with sequence 10 for the same offer, then an error occurs for violating the dependency check. You can obtain the ChangeEntryId required as a query parameter in the API from the Affected Cache API records.regenerateAction.bundleWrapper.params.ChangeEntryId node.

## Action Nodes

An action node contains the request format in the REST Node. These are the action node fields:

| Action Node Fields | Description                                                                   |
| ------------------ | ----------------------------------------------------------------------------- |
| requestBody        | Indicates if there are any request bodies to provide in the respective API.   |
| params             | Indicates if there are any query parameters to provide in the respective API. |
| link               | Specifies the API URI to invoke the service.                                  |
| method             | Indicates if the respective API is a GET or POST request.                     |

## HTTP Headers

| Header       | Description      |
| ------------ | ---------------- |
| Content-Type | application/json |

## HTTP Response Codes

| Code | Description           |
| ---- | --------------------- |
| 200  | OK                    |
| 500  | Internal Server Error |
