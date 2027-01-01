---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a312a45724f6208acc0b21e1a5db0d94ad340e39edc0829bd1cad3764b99dded
title: Choose Between File-Based and Condition-Based Processing for Batch Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_batch_processing_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_batch_processing_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78c3327099739dc3319c1c23af81350e06f1aca7a51579032af3e0197bdf0737
description: When creating a batch job, you can select records for processing by either uploading a file with specific record IDs, or by defining conditions that filter records.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Choose Between File-Based and Condition-Based Processing for Batch Jobs

When creating a batch job, you can select records for processing by either uploading a file with specific record IDs, or by defining conditions that filter records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Batch Management. Then learn about how your product handles permissions and how to assign them.">View supported editions</a>.</td></tr></tbody></table>

## File-Based Processing

Upload a CSV file containing the unique identifiers of records you want to process. The batch job runs only on the records listed in your file. This approach works well when you have a predefined list of specific records to process, receive files from another system or team with records that need updates, want to run a one-time operation without creating complex filter logic, want to let users upload files through a screen flow, or when your organization receives regular file uploads from external systems.

File-based processing is quick to set up for one-time operations and is best for ad hoc updates. You upload a CSV file with specific IDs, and the file can contain up to 10,000 record IDs. The record list is fixed, meaning the batch job processes exactly the records you specify in the file. Use this approach when you have a specific list of record IDs or when you need a one-time update that is faster to set up than creating filter conditions.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/images/icon_example.png)

Example You receive a file with 5,000 record IDs that require a status update. Instead of manually filtering records or creating conditions, you can upload the CSV directly to your batch job.

## Condition-Based Processing

Use a criteria to identify records for processing. You define filter conditions, and the batch job finds all records that match. This approach works well when records share common field values that make them easy to identify, you need to run recurring operations with consistent logic, your record set changes over time and you want the job to automatically include new qualifying records, or you don't have a predefined list of specific record IDs.

Condition-based processing requires defining filter logic but is best for recurring operations. The record selection is dynamic based on current data, meaning the batch job queries the database to find all records that match your criteria. Record limits are determined by batch size settings rather than a fixed file size. Use this approach when you will run the operation regularly, when your records share common field values that make them easy to find automatically, or when you need the flexibility of processing different records each time based on current field values.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/images/icon_example.png)

Example You need to process all records where the Status field equals Pending and the Created Date is within the last 30 days. The batch job finds and processes all matching records each time it runs.