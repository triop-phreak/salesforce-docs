---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f19773a0ce05a2706ddacde7ce1c02ad7d266775e5b86edb0287bf915a9e408d
title: DescribeSoqlListViewResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describesoqllistviewresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesoqllistviewresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3609b4bbee5b19b4edc2ec785dbaacc26f8b52dc30b76ad1c3ff9b31bc25474a
products:
  - Salesforce Platform
---

# DescribeSoqlListViewResult

Contains one or more `DescribeSoqlListView` objects, each of which contains information about one or more list views, including the ID, sObject type, columns, and SOQL query of each.

The `DescribeSoqlListViewResult` object has the following properties:

| Name                    | Type                                                                                    | Description                                                                                                |
| ----------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `describeSoqlListViews` | [DescribeSoqlListView](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesoqllistview.md#describesoqllistview)[] | Information about one or more list views, including the ID, sObject type, columns, and SOQL query of each. |
