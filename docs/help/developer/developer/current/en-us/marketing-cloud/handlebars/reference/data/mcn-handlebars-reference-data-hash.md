---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d248100d1c621f2b7aa8cb973ad36a23a28f6c50aadc581855ca207f36ff1c3
title: "Handlebars Helper Function: hash"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/data/mcn-handlebars-reference-data-hash.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-data-references/mcn-handlebars-reference-data-hash.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3da53a5f2285f983942de7393f907daad1a9aa25d7186603674c50a02953c16
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: hash

Constructs an object from key-value pairs. Use this helper as a subexpression to pass structured data as a named parameter to other functions, such as [queryFirst](https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/data/mcn-handlebars-reference-data-queryfirst.md).

**note:** Use this helper only as a subexpression within other functions.

## Syntax

There are two ways to specify values for this helper. You can specify values by using the equals operator, as in this example:

```handlebars
(hash key1=value1 key2=value2 ...)
```

You can also specify values by using positional pairs of keys and values:

```handlebars
(hash key1 value1 key2 value2 ...)
```

## Return Value

The function returns a map (`LinkedHashMap`) that contains all of the specified key-value pairs. The function preserves the order of the key-value pairs.

## Usage Examples

This example creates a simple object that contains literal values.

```handlebars
{{hash name="Alice" age=30}}
```

The function returns a simple hashmap object: `{name=Alice, age=30}`.

### Using Variable References

You can specify variables as key values, as shown in this example:

```handlebars
{{hash greeting=firstName status="active"}}
```

The returned object includes the value of the `firstName` variable for the `greeting` key.

### Using with QueryFirst

This example uses the `hash` helper to provide search parameters to the `queryFirst` helper.

```handlebars
{{queryfirst type="CRM" object="Account"
  where="Name LIKE :search"
  params=(hash search="Acme%")}}
```

## Availability

This helper became available in Summer ’26.

## See Also

- [query](https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-data-references/mcn-handlebars-reference-data-query.md)
- [queryFirst](https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-data-references/mcn-handlebars-reference-data-queryfirst.md)
