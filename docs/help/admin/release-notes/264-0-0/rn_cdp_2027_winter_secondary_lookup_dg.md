---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69ba3022a08c66aa0516741958e12e976614efac2f79c91491e74ea51235dde3
title: Look Up Data Graphs by Non-Primary-Key Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_secondary_lookup_dg.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_secondary_lookup_dg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7da979fca8fbe0669f24136104b4b65df4b3985cc3a09b8381e2714e1fb2dcf3
description: In Data 360, use secondary lookup to retrieve a data graph by a non-primary-key field, such as an email address or phone number, on a participating data model object (DMO). The secondary lookup field can be on either the root or any child DMO. Data stewards select the fields to enable lookup in the data graph configuration UI, and the Data Cloud Query API returns the matching data graph record.
products:
  - Cross Cloud
release: "264"
---
# Look Up Data Graphs by Non-Primary-Key Fields

In Data 360, use secondary lookup to retrieve a data graph by a non-primary-key field, such as an email address or phone number, on a participating data model object (DMO). The secondary lookup field can be on either the root or any child DMO. Data stewards select the fields to enable lookup in the data graph configuration UI, and the Data Cloud Query API returns the matching data graph record.

**Where:** This change applies to Data 360 in Lightning Experience in all editions.

**When:** This feature is available in November 2026.

**Why:** Previously, data graph lookups required the primary key of the primary DMO or the primary key of a participating DMO. With secondary lookup, you can retrieve a data graph using familiar business identifiers when your application doesn't have the profile's primary key at hand.

**How:** In the data graph builder, select up to three text or number fields on participating DMOs to enable as secondary-lookup fields. After the data graph builds or updates, call the existing data graph lookup API and pass the field name and value as the lookup key. If more than one data graph record matches the value, the API returns up to 100 matching records.

#### See Also

- [_Salesforce Help_: Secondary Lookup for Non-Primary-Key Lookups in Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_secondary_lookup_dg.htm&language=en_US)
- [_Salesforce Help_: Enable Non-Primary-Key Lookups with Secondary lookup](https://help.salesforce.com/s/articleView?id=data.c360_enable_nonpk_sec_lookup_dg.htm&language=en_US)