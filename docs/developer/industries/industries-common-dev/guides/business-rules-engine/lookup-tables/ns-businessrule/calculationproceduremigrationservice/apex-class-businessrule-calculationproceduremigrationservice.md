---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7d6e6fa46e7704f3e1b46ac2455bfd25f6075b3a0ae9e674657d9ce7952f18f
title: CalculationProcedureMigrationService Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/lookup-tables/ns-businessrule/calculationproceduremigrationservice/apex-class-businessrule-calculationproceduremigrationservice.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-businessrule-calculationproceduremigrationservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ca7ca0a13b74b1c3e1f6c362914f4b4791c377300448610dfb09c05b2ce1af7
products:
  - Industry Solutions
---

# CalculationProcedureMigrationService Class

Contains methods for migrating calculation procedures from the Vlocity package to the Business Rules Engine as expression sets.

## Namespace

[BusinessRule](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-businessrule.md)

## Usage

Consider these guidelines before migrating a calculation procedure that uses a calculation matrix.

- Migrate the calculation matrix first. This creates a decision matrix.
- Add data to the decision matrix and activate it.

## Example

This example converts a list of calculation procedure IDs to expression set IDs and logs the result in the debug log.



```nolang

List<String> calcProcIds = new List<String>();
calcProcIds.add('a00xx000000boy5AAA');
calcProcIds.add('a00xx000000bozhAAA');
calcProcIds.add('a00xx000000bp1JAAQ');

System.debug('TO MIGRATE A LIST OF CALCULATION PROCEDURES');
System.debug(BusinessRule.CalculationProcedureMigrationService.migrate(calcProcIds, 'vlocity_ins'));

```

This example converts a calculation procedure ID to an expression set ID and logs the result in the debug log.



```nolang

System.debug('TO MIGRATE A CALCULATION PROCEDURE');
System.debug(BusinessRule.CalculationProcedureMigrationService.migrate('a00xx000000bp2vAAA', 'vlocity_ins'));

```

- **[CalculationProcedureMigrationService Methods](#calculationproceduremigrationservice-methods)**

## CalculationProcedureMigrationService Methods

The following are methods for `CalculationProcedureMigrationService`.

- **[migrate(calcProcedureIds, namespace)](#migratecalcprocedureids-namespace)**

  Migrate calculation procedures from the Vlocity package as expression sets to the Business Rules Engine.

- **[migrate(calcProcedureId, namespace)](#migratecalcprocedureid-namespace)**

  Migrate a calculation procedure from the Vlocity package as an expression set to the Business Rules Engine.

### `migrate(calcProcedureIds, namespace)`

Migrate calculation procedures from the Vlocity package as expression sets to the Business Rules Engine.

#### Signature

`public static Map<String,Object> migrate(List<String> calcProcedureIds, String namespace)`


#### Parameters

- _calcProcedureIds_

  - : Type: List\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)>

    The 18-character IDs of the calculation procedures in the Vlocity managed package to be migrated to the Business Rules Engine as expression sets.

    18 character ID.

- _namespace_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    The namespace in which Vlocity is deployed as a managed package. For example, `vlocity_ins`. This contains the calculation procedure custom objects.

#### Return Value

Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string),Object>

### `migrate(calcProcedureId, namespace)`

Migrate a calculation procedure from the Vlocity package as an expression set to the Business Rules Engine.

#### Signature

`public static Map<String,Object> migrate(String calcProcedureId, String namespace)`


#### Parameters

- _calcProcedureId_

  - : Type: String

    The 18-character ID of the calculation procedure in the Vlocity managed package to be migrated to the Business Rules Engine as an expression set.

- _namespace_

  - : Type: String

    The namespace in which Vlocity is deployed as a managed package. For example, `vlocity_ins`. This contains the calculation procedure custom objects.

#### Return Value

Type: Map\<String,Object>
