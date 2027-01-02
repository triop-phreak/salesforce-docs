---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 528e863ff629b18aa69c52fafed1841a6a53a74bdd21845405d4416c9b0d2aae
title: DescribeDataCategoryGroupResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describedatacategorygroups-describedatacategorygroupresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describedatacategorygroups-describedatacategorygroupresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6725524d102a31abf5c7b3a074b7d046a6b52519eeb4b8994108e3bf00ae8956
products:
  - Salesforce Platform
---

# DescribeDataCategoryGroupResult

The describeDataCategoryGroups() call returns a DescribeDataCategoryGroupResult object containing the list of the category groups associated with the specified objects.

| Name          | Type   | Description                                                         |
| ------------- | ------ | ------------------------------------------------------------------- |
| categoryCount | int    | The number of visible data categories in the data category group.   |
| description   | string | The description of the data category group.                         |
| label         | string | Label for the data category group in the Salesforce user interface. |
| name          | string | The unique name used for API access to the data category group .    |
| sobject       | string | The object associated with the data category group.                 |
