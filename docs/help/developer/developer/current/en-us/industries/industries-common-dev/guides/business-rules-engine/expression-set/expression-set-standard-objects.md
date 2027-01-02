---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 341a875d808f0413e3f0d93fcdf520cb0ca4a17dc8138a91684fad155d049bd9
title: Expression Set Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/expression-set/expression-set-standard-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/expression-set-standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d019b3b3410754dd3b3470fb58b76435d1a8e3551bd0a97892933d78bd71e42b
products:
  - Industry Solutions
---

# Expression Set Standard Objects

Use standard objects to create, update, and activate Expression Set components.

| Required Editions                                                                         |
| ----------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                        |
| Available in: **Enterprise**, **Professional**, **Unlimited**, and **Developer** Editions |

- **[ExpressionSet](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-expressionset.md)**

  Represents information about an expression set. An expression set performs a series of calculations using lookups and user-defined variables and constants. This object is available in API version 55.0 and later.

- **[ExpressionSetDefinitionContextDefinition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-expressionsetdefinitioncontextdefinition.md)**

  Represents a relationship between an expression set definition and a context definition. This object is available in API version 58.0 and later.

- **[ExpressionSetVersion](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-expressionsetversion.md)**

  Represents information about a specific version of an expression set. This object is also accessible through the UI API, which enables its use in components like Lightning Web Components (LWC). This object is available in API version 55.0 and later.

- **[ExpressionSetView](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-expressionsetview.md)**

  Represents a virtual object that provides a consolidated view of file-based expression set. File-based expression sets are read-only templates. To be able to modify file-based expression sets, you must clone them first. This object is available in API version 55.0 and later.

- **[ExpsSetObjectAliasFieldVw](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-expssetobjectaliasfieldvw.md)**

  Represents the virtual object that provides a consolidated view of source object and its alias, and the source object fields and their aliases that are used in an expression set. This object is used to check the permission level required to access the underlying object fields associated with their field aliases. This object is available in API version 56.0 and later.
