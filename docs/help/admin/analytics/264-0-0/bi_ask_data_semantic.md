---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d47d4f9c0ff7190233a16fee60c86d810084999b097576b9a32644a6efe51095
title: Find Dashboards and Datasets by Field Using Semantic Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_ask_data_semantic.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_ask_data_semantic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e355766114aeeca65bf9d7b235d61c1ae48b4b058240619a7fec9efa96d6b28c
description: Uncover CRM Analytics items beyond just those matching exact keywords. Semantic search boosts searching with a behind-the-scenes view of object fields and dataset columns across all your org’s data. You can ask to see dashboards using specific sObject or dataset fields, or ask for datasets containing specific sObject fields. Semantic search inspects all your data, but the search results are tailored for you, adhering to user access, sharing rules, and row-level security.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Find Dashboards and Datasets by Field Using Semantic Search

Uncover CRM Analytics items beyond just those matching exact keywords. Semantic search boosts searching with a behind-the-scenes view of object fields and dataset columns across all your org’s data. You can ask to see dashboards using specific sObject or dataset fields, or ask for datasets containing specific sObject fields. Semantic search inspects all your data, but the search results are tailored for you, adhering to user access, sharing rules, and row-level security.

To initiate semantic search, use this syntax in the home page search bar:

```
targetAssetType sourceAssetType:fieldName1,fieldName2
```

The `targetAssetType` can be dashboard or dataset. The `sourceAssetType` can be object-field or dataset-field. The `fieldName` must be the developerName of the field. For example:

- To list dashboards using the activity.ActivityName sObject field, enter dashboard object-field:activity.ActivityName
- To list dashboards using the Opportunity.Amount dataset field, enter dashboard dataset-field:Opportunity.Amount
- To list datasets containing the case.CaseNumber sObject field, enter dataset object-field:case.CaseNumber

![Semantic search on the Search > Data Match page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_onboard_search_4.png)