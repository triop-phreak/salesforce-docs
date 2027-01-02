---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 34b56d890484210d890ac7dc7847ca4afe489432b837bef7937bc8a02d6cbe3e
title: keysOf
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-core-functions-keysof.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-core-functions-keysof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f9f5315942b75d9f603603dca8bdda3bd56a483c499f1ebc8db670a84e8dca46
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
---
product: DataWeave
version: 2.3
---

# keysOf

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## keysOf(Object): Array<Key>

Returns an array of keys from key-value pairs within the input object.

The returned keys belong to the Key type. To return each key as a string, you can use `namesOf`,
instead.

_Introduced in DataWeave 2.3.0. Supported by Mule 4.3 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>object</code></p></td><td><p>The object to evaluate.</p></td></tr></tbody></table>

### Example

This example returns the keys from the key-value pairs within the input object.

#### Source

```DataWeave
%dw 2.0
output application/json
---
{ "keysOf" : keysOf({ "a" : true, "b" : 1}) }
```

#### Output

```JSON
{ "keysOf" : ["a","b"] }
```

### Example

This example illustrates a difference between `keysOf` and `namesOf`. Notice that `keysOf` retains
the attributes (`name` and `lastName`) and namespaces (`xmlns`) from the XML input, while `namesOf`
returns `null` for them because it does not retain them.

#### Source

```DataWeave
%dw 2.0
var myVar = read('<users xmlns="http://test.com">
                     <user name="Mariano" lastName="Achaval"/>
                     <user name="Stacey" lastName="Duke"/>
                  </users>', 'application/xml')
output application/json
---
{ keysOfExample: flatten([keysOf(myVar.users) map $.#,
                          keysOf(myVar.users) map $.@])
}
++
{ namesOfExample: flatten([namesOf(myVar.users) map $.#,
                    namesOf(myVar.users) map $.@])
}
```

#### Output

```JSON
{
  "keysOfExample": [
    "http://test.com",
    "http://test.com",
    {
      "name": "Mariano",
      "lastName": "Achaval"
    },
    {
      "name": "Stacey",
      "lastName": "Duke"
    }
  ],
  "namesOfExample": [
    null,
    null,
    null,
    null
  ]
}
```
