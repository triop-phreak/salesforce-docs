---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db53d4fc948a2e8cb531066dca2537533bc79671aee74ffe3feb292846ffbf1d
title: Conversions That Generate a Gap Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-field-conversion-gap-event.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-field-conversion-gap-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33655500cf26e1b1215fb949f459b43e36b361206dc4720706ff1cd383918ddf
products:
  - Salesforce Platform
---

# Conversions That Generate a Gap Event

A gap event is generated for all the affected records for some field conversions from Picklist. The change event header of the gap event message contains information about the records, including the record IDs and a change type of `GAP_UPDATE`.

These field type conversions generate a gap event.

-   Changing a Picklist field to Checkbox
-   Changing a Picklist field to Picklist (Multi-Select)

**See Also**  


-   [Gap Events](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-other-events-gap.md)

