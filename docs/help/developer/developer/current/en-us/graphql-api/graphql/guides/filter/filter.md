---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 404dbf44e4bd26eabb305b27e1e07f11f2ec7a6d5b35497bf2d8b164d036c71f
title: Filter Results
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/graphql-api/graphql/guides/filter/filter.md
canonical_url: https://developer.salesforce.com/docs/platform/graphql/guide/filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c1142b4f1efc9feff8c9abe0d1caf78074c227a9acf701188324a94509ef7ad
products:
  - Salesforce Platform
---
# Filter Results

Filter objects are used to filter the result set of records. All sObjects in the schema have a corresponding `Filter` type created, which combines the object API name with the `_Filter` suffix. For example, `Account` has a corresponding `Account_Filter` type created.

```
Account(
  first: Int
  after: String
  scope: ACCOUNT_SCOPE
  orderBy: Account_OrderBy
  where: Account_Filter
): AccountConnection # the "Account" field returns the "AccountConnection" type
```

Filter your results using a combination of [field operators](https://developer.salesforce.com/docs/platform/graphql/guide/filter-fields.md), [boolean operators](https://developer.salesforce.com/docs/platform/graphql/guide/filter-boolean.md), and more. For example, you can filter through a [parent relationship](https://developer.salesforce.com/docs/platform/graphql/guide/filter-parent.md) or use [a semi-join or anti-join](https://developer.salesforce.com/docs/platform/graphql/guide/filter-joins.md).
