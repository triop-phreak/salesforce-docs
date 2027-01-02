---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6240949665c7b94be3c25155d259482b0a39c590881276eb32e2f4c062d9cc3
title: Decision Matrix Row Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-decision-matrix-row-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-matrix-row-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7cb885927863adca84264e4c59330da77a426798a0881f3fc11d762978b6665
products:
  - Industry Solutions
---

# Decision Matrix Row Output

Representation of the details of a row in a decision matrix version.

| Property Name | Type                 | Description                                     | Filter Group and Version | Available Version |
| ------------- | -------------------- | ----------------------------------------------- | ------------------------ | ----------------- |
| `id`          | String               | The ID of the row in a decision matrix version. | Small, 53.0              | 53.0              |
| `name`        | String               | The name of the row.                            | Small, 53.0              | 53.0              |
| `rowData`     | Map\<String, Object> | The key value pair of the row.                  | Small, 53.0              | 53.0              |
