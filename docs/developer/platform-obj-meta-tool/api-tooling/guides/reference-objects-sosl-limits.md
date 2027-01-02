---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7dc0c022c838c2e955722ac44b3c08a3c82887563e1923e245750ae2759ecc1
title: SOSL Operation Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/reference-objects-sosl-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/reference-objects-sosl-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be22a2f52deaf88507696b339130235cd21850808c9e06ccae6ddda2300cfbbd
products:
  - Salesforce Platform
---

# SOSL Operation Limitations

Two Tooling API objects, EntityDefinition and FieldDefinition, have some SOSL limitations. ExternalString and MetadataComponentDependency (Beta) don’t support SOSL searches.

## EntityDefinition and FieldDefinition

EntityDefinition and FieldDefinition support the following SOSL operations:

`FIND`

- Literal text search, for example:

  

  ```nolang
  FIND {account}
  ```

- Text search with a single wildcard, for example:

  

  ```nolang
  FIND {account*} RETURNING EntityDefinition
  FIND {account?} RETURNING FieldDefinition
  FIND {account*fax} RETURNING EntityDefintion
  FIND {account?fax} RETURNING FieldDefinition
  ```

  The wildcard can’t be the first character in a search term, consistent with search behavior for all objects.

- Quotation marks are supported.
- The escape character `\` (slash) is supported. For example, to search for the character `*` (asterisk), include the escape character:

  

  ```nolang
  FIND {account\*}
  RETURNING EntityDefinition
  ```

RETURNING is required.



```nolang
FIND {MyString}
RETURNING FieldDefinition
```

- - Multiple object type names are supported.

    

    ```nolang
    ...RETURNING EntityDefinition, FieldDefinition
    ```

  - A field list is supported.

    

    ```nolang
     ... RETURNING EntityDefinition (MasterLabel, QualifiedApiName)
    ```

WHERE is supported, though logical operators are not.

LIMIT is supported.

Example:



```nolang
FIND {account*}
RETURNING FieldDefinition (MasterLabel, NamespacePrefix
WHERE EntityDefinitionId='Account')
```

All other [SOSL operations](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_sosl_about.htm) are unsupported. If you include an unsupported expression in a search term, the expression is ignored, except for the following, which cause an error:

- Multiple wildcards in a search term
- Unsupported operators OR or NOT
- Parentheses for grouping operators
- Morphological tokenization
- An asterisk wildcard isn’t added at the end of single-character searches.

## ExternalString

ExternalString doesn’t support SOSL searches.

## MetadataComponentDependency (Beta)

MetadataComponentDependency is a virtual entity, so it doesn’t support SOSL searches.
