---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87a10ac2be55fd4e0b0ca1e467eda5a590710b1cad8375ccb418be11118ee1ae
title: Things to Keep in Mind While Using Batch Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_batch_management_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 526521612e32a47126431855f4e42cf59004f92a6d858fdb0a28fe3a8d0feeb3
description: Here are a few things to keep in mind while using Batch Management.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Things to Keep in Mind While Using Batch Management

Here are a few things to keep in mind while using Batch Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Batch Management. Then learn about how your product handles permissions and how to assign them.">View supported editions</a>.</td></tr></tbody></table>

## How Batch Management Processes Failed Records

Batch Management doesn’t update records partially in case of any failures in the batch job. All successful record updates are committed and any changes to failed records are simply reverted back. Batch jobs without failures are marked as completed.

## Batch Management Limits

You can’t do the following with Batch Management.

- Select Salesforce Shield encrypted fields in the filter criteria of a batch job.
- Create multiple versions of a batch job.
- View the details of the successfully processed records.
- Run more than five batch jobs simultaneously.
- Rerun a batch job after it’s complete.

Data and processes in your org are impacted if you delete or update a Batch Management job by updating or deleting the corresponding BatchProcessJobDefinition record. Create, update or delete a Batch Management job using the [BatchProcessJobDefinition Metadata API](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/meta_batchprocessjobdefinition.htm).

## CSV File Requirements for File-Based Processing

When using file-based processing, your CSV file must meet these requirements:

- Contains one column with record IDs (18-character Salesforce IDs recommended)
- Includes a header row
- Supports up to 10,000 record IDs per file
- Uses standard CSV formatting

For detailed CSV formatting guidance, see [Prepare CSV Files](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/datafiles_prepare_csv.htm) in Bulk API 2.0 and Bulk API Developer Guide.