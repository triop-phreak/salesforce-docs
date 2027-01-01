---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1620fce29eaea731401c26b2baed1bca7bc3d503df25800a23d355dcb1714608
title: Record Modified Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_record_modified_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_record_modified_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14fc6dc72329d7008cf7fa489524801c39b747571e9aa06c31b6a6725cbf9ae4
description: The record modified field is set when defining the source object during setup in Data 360.
products:
  - Data 360
release: "264"
---
# Record Modified Field

The record modified field is set when defining the source object during setup in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

The record modified field acts as a reference point when the system is deciding whether to update the record in the event data is received out of order.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example Three files exist, each containing customer record 123. File 3 comes first, then File 1, then File 2. The files are ingested in a different order: File 1, File 2, File 3.

File 1 is received and, as it’s a new customer ID, the record is created and the customer’s favorite color is logged as Blue.

**Content of File 1**

| Customer\_ID | Favorite\_Color | Record\_Modified\_Date |
| --- | --- | --- |
| 123 | Blue | 12/17/2020 00:00:00 UTC |

When File 2 comes into the system, the Record Modified Field was set in the UI as Record\_Modified\_Date. The system compares the timestamp of the Blue record with the timestamp of the Red record and determines that the Red record is more up to date. So the system overwrites the Blue record with the Red record.

**Content of File 2**

| Customer\_ID | Favorite\_Color | Record\_Modified\_Date |
| --- | --- | --- |
| 123 | Red | 12/17/2020 02:00:00 UTC |

File 3 comes into the system. Because this record’s modified date is older than file 2, it isn’t the most current record. The favorite color attribute isn’t overwritten and remains Red.

**Content of File 3**

| Customer\_ID | Favorite\_Color | Record\_Modified\_Date |
| --- | --- | --- |
| 123 | Yellow | 12/15/2020 13:00:00 UTC |