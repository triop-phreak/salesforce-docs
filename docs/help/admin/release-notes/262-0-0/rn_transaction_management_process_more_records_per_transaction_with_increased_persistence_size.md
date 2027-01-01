---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe99fa91824f1822978b5084596c887a14b93aedb798f12901b75894c694d409
title: Process More Records for Each Transaction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_transaction_management_process_more_records_per_transaction_with_increased_persistence_size.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_process_more_records_per_transaction_with_increased_persistence_size.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb1af82f0d5ffd2e9977980cc0848bd0237db4f6f8594f994763eeac9148401a
description: Increase the number of records persisted for each transaction to reduce saving cycles and improve efficiency for high-volume operations.
products:
  - Cross Cloud
release: "262"
---
# Process More Records for Each Transaction

Increase the number of records persisted for each transaction to reduce saving cycles and improve efficiency for high-volume operations.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** In Setup, find and select **Revenue Settings**. In Records Persisted per Transaction, select either 200 or 500 records. The default value is 200.

#### See Also

- [_Salesforce Help_: Manage Transaction Processing and Attribute Handling (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.qocal_manage_transaction_processing_and_attribute_handling.htm&language=en_US)