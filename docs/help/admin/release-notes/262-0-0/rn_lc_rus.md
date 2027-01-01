---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 615d6791de39e0fb521f70a86b9f57d01a5c979fc27406a6ea4aca2ddb72c9cb
title: Lightning Components Release Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lc_rus.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_rus.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85dc2bbf17a4a05ceb2f1f0048341774def7c195ed96294d12f8e20690cad7a3
description: Check out new release updates for Lightning components.
products:
  - Cross Cloud
release: "262"
---
# Lightning Components Release Updates

Check out new release updates for Lightning components.

- **[Remove Non-Public Fields from Custom Object Data in Aura Action Responses (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_rus_remove_nonpublic_fields_ru_262.htm&release=262.0.0&type=5)**  
    To improve security, Salesforce is removing non-public system fields from custom object data returned in Aura action responses. This update filters out internal system fields that aren’t part of the public Salesforce API. Review your Lightning components that process custom object data to avoid JavaScript errors or missing data. Use only API-supported fields in your components to ensure that your data displays correctly.