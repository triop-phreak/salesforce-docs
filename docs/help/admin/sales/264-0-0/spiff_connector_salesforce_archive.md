---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3feda09f4c2a27af4d8ecf6f94c89c0bc518035750273b4a22a2eb7a1d8d6624
title: Archiving Synced Salesforce Records in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_connector_salesforce_archive.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_connector_salesforce_archive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c8b16dfffa2bb10c732929a1ac208bd999b83d9c8dae4601d7d0b7a44766285
description: When you use the Salesforce connector in Salesforce Spiff but records aren't available for syncing in Salesforce, Spiff archives the records. Archived records are soft-deleted and hidden from view, but you can restore them.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Archiving Synced Salesforce Records in Salesforce Spiff

When you use the Salesforce connector in Salesforce Spiff but records aren't available for syncing in Salesforce, Spiff archives the records. Archived records are soft-deleted and hidden from view, but you can restore them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

If the Salesforce API doesn’t return a record in a request during a sync, Spiff determines that the record no longer exists and must be archived. However, frozen statements require that records exist in Spiff even if the corresponding records were deleted in Salesforce.

Each record in Spiff has a field called soft\_deleted. When this field is `true`, the record is considered archived. When this field is `false`, the record is active. Spiff sets that value during a sync.

In the Data Sources page, the Archived column includes an option, Show Archived Records, that's off by default. When this option is turned on, archived records appear in your list of records and are searchable.

![Show Archived Records option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_sync_archived.png)

You can also manually archive imported records.

#### See Also

- [Imported Data in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_import.htm&release=264.0.0&type=5 "You can manually import data into Salesforce Spiff, in addition to data synced from external sources, such as Salesforce. You can view your imported data in Data Sources and Designer.")