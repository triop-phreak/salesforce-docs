---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50bfd19617ff758c55daf96844192017344e45db02ee999faa74a775aa7c1cab
title: CRM Match Links
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-crm-match-links.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-crm-match-links.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 740d1279ae29f7ceda13972deb115ff1375de4ecb4a4957ec23c2ce466ef178c
products:
  - Industry Solutions
---

# CRM Match Links

Output representation that contain links related to the CRM match update, including a self link and a link to the associated relationship insight.

## JSON Example



```nolang

  "links": {
    "self": "/services/data/v67.0/connect/relationship-research/insights/rra-insight-000456/entities/rra-entity-001/crm-match",
    "insight": "/services/data/v67.0/connect/relationship-research/insights/rra-insight-000456"
  }

```

## Properties

| Property Name | Type   | Description                                                               | Filter Group and Version | Available Version |
| ------------- | ------ | ------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `insight`     | String | URL of the parent relationship insight resource that contains the object. | Big, 67.0                | 67.0              |
| `self`        | String | URL of the CRM match resource.                                            | Big, 67.0                | 67.0              |
