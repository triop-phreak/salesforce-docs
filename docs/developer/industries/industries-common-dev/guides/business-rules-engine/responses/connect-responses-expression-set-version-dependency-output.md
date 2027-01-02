---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 473f929e43e6d5093e78201a2ff7115eaa3b3335a9ad959e6e2d7bc1c2a3140b
title: Expression Set Version Dependency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-expression-set-version-dependency-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-expression-set-version-dependency-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0969adaf0b732ef655e8707894f8ef849e216099c8bba1272a38290eac8b17f0
products:
  - Industry Solutions
---

# Expression Set Version Dependency

Output representation for the expression set version dependency.

| Property Name  | Type                                                                        | Description                                         | Filter Group and Version | Available Version |
| -------------- | --------------------------------------------------------------------------- | --------------------------------------------------- | ------------------------ | ----------------- |
| `dependencies` | [Dependency Detail Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-dependency-detail-output.md)[] | Dependent components of the expression set version. | Small, 58.0              | 58.0              |
| `id`           | String                                                                      | Expression set dependency version ID.               | Small, 58.0              | 58.0              |
