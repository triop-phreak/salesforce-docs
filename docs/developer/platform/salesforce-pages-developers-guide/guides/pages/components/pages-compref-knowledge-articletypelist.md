---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45e9b43bcbccd4113355dc848ed959be574d901c4803a96db469072d385e7a93
title: knowledge:articleTypeList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-knowledge-articletypelist.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-knowledge-articletypelist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3813ffa5eedab9729a66ea44e350437f2b090a26aec41ce36a08bf60edba7057
products:
  - Salesforce Platform
---

# knowledge:articleTypeList

A loop on all available article types.

## Example

Simple example to display a list of all the available article types.

```visualforce
<knowledge:articleTypeList articleTypeVar="articleType">
     {!articleType.label}<br />
</knowledge:articleTypeList>

```

## Attributes

| Attribute Name   | Attribute Type | Description                                                                                                                  | Required? | API Version | Access |
| ---------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------- | ----------- | ------ |
| `articleTypeVar` | String         | The name of the variable that can be used to represent the article type object in the body of the articleTypeList component. | Yes       | 43.0        |        |
| `id`             | String         | An identifier that allows the component to be referenced by other components in the page.                                    |           | 14.0        | global |
| `rendered`       | Boolean        | A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true. |           | 14.0        | global |
