---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7c6e45b1624de220538adb869903110b1bb69b2a1bc5a1a7ded42576d5a0e35
title: Plan Territories Using Custom Area Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_custom_area_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_custom_area_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2882e55728d13a6dc80bc9005afcdc7837047910bdc766382f62a9c72133bebd
description: Import up to 20 custom fields from the Area object into an alignment, and then view and update the values while you plan. You see the fields in the legend and in the area editor, and you filter, sort, and search them the same way you work with other area attributes. Field-level security applies, so you edit only the fields you can access. Previously, area attributes came only from a CSV import.
products:
  - Cross Cloud
release: "264"
---
# Plan Territories Using Custom Area Fields

Import up to 20 custom fields from the Area object into an alignment, and then view and update the values while you plan. You see the fields in the legend and in the area editor, and you filter, sort, and search them the same way you work with other area attributes. Field-level security applies, so you edit only the fields you can access. Previously, area attributes came only from a CSV import.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions. A Sales Planning add-on license is required.

**When:** This change is available in sandbox orgs in late October 2026 and in production orgs in early November 2026.

**How:** From an open alignment, select **Settings**, and then **Attributes**. At the area level, select **Import from Area**, select the fields, and apply your changes. Supported field types include auto-number, lookup, formula, checkbox, currency, date, email, geolocation, number, percent, picklist, multi-select picklist, and text. Formula fields and auto-number fields are read-only. You can remove an imported field from the alignment. Publish actions that already include area fields also include these fields. Cloned alignments include them too.![Custom Area Fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/customareafields1.png)![custom area attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/customareafields2.png)![custom fields in the area editor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/customareafields3.png)

**See Also:** [Add and Remove Custom Area Fields in Territory Planning](https://help.salesforce.com/s/articleView?id=sales.add_and_remove_custom_area_fields_in_territory_planning.htm&type=5&language=en_US)