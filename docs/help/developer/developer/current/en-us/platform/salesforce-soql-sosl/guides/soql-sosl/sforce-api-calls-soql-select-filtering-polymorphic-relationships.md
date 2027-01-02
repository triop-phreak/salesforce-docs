---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 434c2e0ebfaa8e14f56e1f1c0301fa5730d254e9e83f0c4a7c9e871483108bad
title: Filter on Polymorphic Relationship Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-soql-sosl/guides/soql-sosl/sforce-api-calls-soql-select-filtering-polymorphic-relationships.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-filtering-polymorphic-relationships.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1201090b5ae4268cf42e8fb8002d30feb7b0123151b77a8602c952c427dac424
products:
  - Salesforce Platform
---

# Filter on Polymorphic Relationship Fields

You can search polymorphic relationship fields on a SOQL query. A polymorphic relationship is one where the current object can be one of several object types.

To filter on a polymorphic relationship field, use the `Type` qualifier.

```soql
WHERE polymorphicRelationship.Type comparisonExpression
```

| Syntax                    | Description                                                                                                                                                                                                                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `polymorphicRelationship` | A polymorphic relationship field in object being queried that can reference multiple object types. For example, the `Who` relationship field of a Task can be a Contact or a Lead.                                                                                                   |
| `comparisonExpression`    | The comparison being made against the object type in the polymorphic relationship. For more information, see [fieldExpression](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-conditionexpression.md#fieldexpression) syntax . Note that type names returned by `Type` are string values, like ‘User’. |

The following example only returns records where the `What` field of Event is referencing an Account or Opportunity. If an Event record referenced a Campaign in the `What` field, it wouldn’t be returned as part of this `SELECT`.

```soql
SELECT Id
FROM Event
WHERE What.Type IN ('Account', 'Opportunity')
```

See [Understanding Relationship Fields and Polymorphic Fields](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-and-polymorph-keys.md#understanding-relationship-fields-and-polymorphic-fields) for details on polymorphic relationships, and more filtering examples.
