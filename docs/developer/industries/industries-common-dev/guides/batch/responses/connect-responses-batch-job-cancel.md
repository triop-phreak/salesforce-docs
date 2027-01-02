---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bef875d7facc7877a24a0fe3363a1bd6e62ce0b80dabe0cf576eb4ccbf85e6f
title: Batch Job Cancel Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/responses/connect-responses-batch-job-cancel.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-batch-job-cancel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86d80ebe96644a9f926259483ddab50d6881e413b7eca9d6515e0acc1a6bbfb3
products:
  - Industry Solutions
---

# Batch Job Cancel Output

Output representation of the batch job cancel request.

| Property Name | Type   | Description                                            | Filter Group and Version | Available Version |
| ------------- | ------ | ------------------------------------------------------ | ------------------------ | ----------------- |
| `message`     | String | Details about why the batch job cancel request failed. | Small, 52.0              | 52.0              |

This table lists HTTP response code descriptions that are unique to this resource.

| HTTP Response Code | Error Code              | Description                                                                                                                                                     |
| ------------------ | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 400                | `INVALID_STATUS`        | We can't cancel the batch job that doesn't have an active run. Specify the ID of a batch job with an active run and try again.                                  |
| 400                | `INVALID_STATUS`        | We can't cancel the batch job that is already canceled or completed. Specify the ID of a valid batch job with the status InProgress or Submitted and try again. |
| 400                | `DELETE_FAILED`         | We can’t cancel the batch job of which the results are already being written back.                                                                              |
| 400                | `DELETE_FAILED`         | We can’t cancel the batch job because of an error in processing your org’s data. Run the Data Processing Engine definition and try again.                       |
| 403                | `FORBIDDEN`             | You don’t have the permission to cancel a batch job. Ask your Salesforce admin for help.                                                                        |
| 404                | `RESOURCE_NOT_FOUND`    | Specify the ID of a valid batch job and try again.                                                                                                              |
| 500                | `INTERNAL_SERVER_ERROR` | Something went wrong when we tried to cancel the batch job. Try again or ask your Salesforce admin for help.                                                    |
