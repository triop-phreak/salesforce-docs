---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e756c06b1a3127753820709af39c3ac5661ecc51652df021e86745de3c84a788
title: JobStatusNotificationService Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/cgcloud-jobstatusnotificationservice.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cgcloud-jobstatusnotificationservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41d21a08536dfc91d78d6eabb6f0cbb9bfac87b162bc7ce7c372cd0c82647117
products:
  - Consumer Goods
---

# JobStatusNotificationService Class

Processes job status notifications from external batch processing systems for Trade Promotion Management operations.

Use this Apex REST class to receive job status notifications from external batch processing systems. The class processes HTTP POST requests that contain job execution status information for Trade Promotion Management (TPM) operations. When a notification is received, the class validates TPM licensing, parses the notification payload, and routes status updates to the appropriate handler.

## Namespace

`cgcloud`

## doPost(notification)

Processes job status notification payloads received through HTTP POST requests. The method validates TPM licensing, parses the incoming JSON notification, identifies the job chain type, and delegates processing to the appropriate handler. Comprehensive logging and error handling are implemented for JSON parsing errors and general exceptions.

## Signature of the Method

`@HttpPost global static void doPost(String notification)`

## Parameters

**`notification: String`** A JSON payload that contains job status notification details, including job chain ID, job ID, batch run status, job type, sales organization, status information, item statistics, timestamps, duration, and process count.

## Return Value

Type: void

