---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c3b30d2fea8c6fcbc4f3a5e8dd7bd01d69c8706f82407ed200d43df8d220502
title: Lightning Components Release Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lc_rus.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_rus.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e80fe0b4d7132987a3ec2f7c20212cfa5ce2e1b5d97769d5defdad711d1715bd
description: Check out new release updates for Lightning components.
products:
  - Cross Cloud
release: "264"
---
# Lightning Components Release Updates

Check out new release updates for Lightning components.

- **[Remove Non-Public Fields from Record Data in Aura Action Responses (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_rus_remove_nonpublic_fields_ru.htm&release=264.0.0&type=5)**  
    To improve security, Salesforce is removing non-public system fields from record data returned in Aura action responses. This update filters out internal system fields that aren’t part of the public Salesforce API. Review your Lightning components that process standard and custom object data to avoid JavaScript errors or missing data. Use only API-supported fields in your components to make sure that your data appears correctly. This update was first available in Summer ’26 and is enforced in Spring ’27.