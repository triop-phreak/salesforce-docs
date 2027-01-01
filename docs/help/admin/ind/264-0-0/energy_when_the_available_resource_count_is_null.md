---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da62c5c29dcf7c1e241386db781c7cd73a8c128027f411bf2562994a8e4160c5
title: When the Available Resource Count Is Null
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_when_the_available_resource_count_is_null.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_when_the_available_resource_count_is_null.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a5eb451541b0736733ac693564f13f5f015b5ae367499dac7414951aeb68c37
description: A null count means that the availability step didn't run or didn't write back to the requirement record.
products:
  - Energy and Utilities
release: "264"
---
# When the Available Resource Count Is Null

A null count means that the availability step didn't run or didn't write back to the requirement record.

Check these settings:

- Confirm that the Update Workforce Availability flow is active and has the correct Apex action configured to update the available count on the resource callout requirement records.
- Confirm that the IsRequirementGenerated flag is set to true on the resource callout record. This flag is the hand-off signal that requirement records are ready for the availability flow.