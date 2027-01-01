---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 998b06d64d5a40bcc9c76f208a8578a350172e5b43d5ddad08101fcf1e88904a
title: Filtered (Whitelisted) Picklists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_filtered_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_filtered_picklists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a290c7560eb6fe44a69cc6964bcf31b0dd8c937d371dbf583cca9f345ffb598
description: Restrict allowed picklist values using a whitelist.
products:
  - Consumer Goods
release: "264"
---
# Filtered (Whitelisted) Picklists

Restrict allowed picklist values using a whitelist.

```
<PicklistSource object="Visit__c" field="Status__c" whitelist="true">
  <Value picklist="Planned"/>
  <Value picklist="Completed"/>
</PicklistSource>
```