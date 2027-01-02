---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a52ef28186e693655a190ffe7eaa968d8cae6c344cf2f4f3c54f62748b54f82
title: Parameterized Typing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/langcon/datatypes/langcon-apex-parameterized-types.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-parameterized-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac30a91b090fa260aa5a305583032572172ee746d73effa58b9825468e5e8f2e
products:
  - Salesforce Platform
---

# Parameterized Typing

Apex, in general, is a statically-typed programming language, which means users must specify the data type for a variable before that variable can be used.

This is legal in Apex:



```apex
Integer x = 1;
```

This is not legal, if `x` has not been defined earlier:



```apex
x = 1;
```

Lists, maps and sets are _parameterized_ in Apex: they take any data type Apex supports for them as an argument. That data type must be replaced with an actual data type upon construction of the list, map or set. For example:



```apex
List<String> myList = new List<String>();
```

## Subtyping with Parameterized Lists

In Apex, if type `T` is a subtype of `U`, then `List<T>` would be a subtype of `List<U>`. For example, the following is legal:



```apex
List<String> slst = new List<String> {'alpha', 'beta'};
List<Object> olst = slst;
```
