---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d63e8e005d5eaeb0464e2ef7aa55cd989ff2a2756bd46c520695f2affc00450
title: Automapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_automapping_dlo_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_automapping_dlo_dmo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3b412cc27b9da13810f7f8da181a716addf58742a57b024998a773eff08a0ba
description: Automapping in Data 360 maps data lake object (DLO) fields to the correct data model object (DMO) fields. When you choose a specific DMO during field mapping, Data 360 calculates and applies the field mappings. You can then make any necessary changes and save the mappings.
products:
  - Data 360
release: "264"
---
# Automapping

Automapping in Data 360 maps data lake object (DLO) fields to the correct data model object (DMO) fields. When you choose a specific DMO during field mapping, Data 360 calculates and applies the field mappings. You can then make any necessary changes and save the mappings.

Data 360 suggests mappings based on these considerations:

- Historical Data - Previously mapped field pairs are used to suggest mapping recommendations.
- String Comparisons - DLO and DMO fields with similar names are a good match. String comparisons are done using a combination of exact match, standardized match, and fuzzy match. If two strings are identical they’re exact matches. The fuzzy match technique identifies terms that are similar but not identical and allows minor differences in spelling, format, or structure. It helps in comparing strings with slight variations. Standardized match applies a consistent format or structure to strings before comparing them.
- Synonyms - Common synonyms of DLO field names are included in comparisons. For example when suggesting mappings for a DLO field `subscriber key`, its synonym `Individual ID` is also considered to compare and map.

The mapping suggestions improve over time. Data type compatibility is maintained. For example, a boolean field in DLO is mapped to a boolean field in DMO.