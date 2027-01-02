---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 972dceacaf22a306a4a343af1a0a7eaa23fde57725008cf8dbf6c794612c2590
title: Change Events for PricebookEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-standard-objects-pricebookentry.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-pricebookentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 963158711ee6c6473b37ca4fb76483b5c71ea2c7d48742c038d6231b7fdb1789
products:
  - Salesforce Platform
---

# Change Events for PricebookEntry

The Create Change Events payload does not include the system fields (sCreatedById, CreatedDate, LastModifiedById, and LastModifiedDate). This is due to the highly customized nature of the PricebookEntry object, which prevents these specific fields from being captured at the time the event is generated.

