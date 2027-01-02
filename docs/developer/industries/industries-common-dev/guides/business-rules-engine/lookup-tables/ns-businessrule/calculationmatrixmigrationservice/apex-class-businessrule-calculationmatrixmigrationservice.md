---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3e7faa9cb3c5191b3724720662688aea473cd0a7c0134849f4323c7314efeaf
title: CalculationMatrixMigrationService Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/lookup-tables/ns-businessrule/calculationmatrixmigrationservice/apex-class-businessrule-calculationmatrixmigrationservice.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-businessrule-calculationmatrixmigrationservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54c737e71a9bcb5fbb870505a0baa2f94909a77e9d9c7ea4f5d22fb2edcccbe1
products:
  - Industry Solutions
---

# CalculationMatrixMigrationService Class

Contains methods for migrating calculation matrices from the Vlocity package to the Business Rules Engine as decision matrices.

## Namespace

[BusinessRule](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-businessrule.md)

## Example

This example converts a list of calculation matrix IDs to decision matrix IDs and logs the result in the debug log.



```nolang

List<String> ids = new List<String>();
ids.add('a03xx000004WhvkAAC');
ids.add('a03xx000004WhxMAAS');
ids.add('a03xx000004WhyyAAC');

System.debug('TO MIGRATE A LIST OF CALCULATION MATRICES');
System.debug(BusinessRule.CalculationMatrixMigrationService.migrate(ids, 'vlocity_ins'));

```

This example converts a calculation matrix ID to a decision matrix ID and logs the result in the debug log.



```nolang

System.debug('TO MIGRATE A CALCULATION MATRIX');
System.debug(BusinessRule.CalculationMatrixMigrationService.migrate('a03xx000004Wi0aAAC', 'vlocity_ins'));

```

- **[CalculationMatrixMigrationService Methods](#calculationmatrixmigrationservice-methods)**

## CalculationMatrixMigrationService Methods

The following are methods for `CalculationMatrixMigrationService`.

- **[migrate(calculationMatrixIds, namespace)](#migratecalculationmatrixids-namespace)**

  Migrate calculation matrices from the Vlocity package to the Business Rules Engine as decision matrices.

- **[migrate(calculationMatrixId, namespace)](#migratecalculationmatrixid-namespace)**

  Migrate a calculation matrix from the Vlocity package as a decision matrix to the Business Rules Engine.

### `migrate(calculationMatrixIds, namespace)`

Migrate calculation matrices from the Vlocity package to the Business Rules Engine as decision matrices.

#### Signature

`public static Map<String,Object> migrate(List<String> calculationMatrixIds, String namespace)`


#### Parameters

- _calculationMatrixIds_

  - : Type: List\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)>

    The 18-character IDs of the calculation matrices in the Vlocity managed package to be migrated to the Business Rules Engine as decision matrices.

- _namespace_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    The namespace in which Vlocity is deployed as a managed package. For example, `vlocity_ins`. This contains the calculation matrix custom objects.

#### Return Value

Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string),Object>

### `migrate(calculationMatrixId, namespace)`

Migrate a calculation matrix from the Vlocity package as a decision matrix to the Business Rules Engine.

#### Signature

`public static Map<String,Object> migrate(String calculationMatrixId, String namespace)`


#### Parameters

- _calculationMatrixId_

  - : Type: String

    The 18-character ID of the calculation matrix in the Vlocity managed package to be migrated to the Business Rules Engine as a decision matrix.

- _namespace_

  - : Type: String

    The namespace in which Vlocity is deployed as a managed package. For example, `vlocity_ins`. This contains the calculation matrix custom objects.

#### Return Value

Type: Map\<String,Object>
