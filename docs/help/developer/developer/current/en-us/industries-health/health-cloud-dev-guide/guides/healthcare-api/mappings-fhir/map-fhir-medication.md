---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0b44430c7a605c062fd35730cba3cae367a516d3d9babca082e7da93ddd4397
title: ​Medication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-medication.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-medication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85bced8838b9b7b4c0ae1669b6a2924931fd7e1e0b7679ceb719bc2028c48549
products:
  - Life Sciences
---

# ​Medication

The `medication` FHIR resource maps to the `​Medication` object in Salesforce​.

## FHIR V4​.0 - Clinical Data Model Mapping

Here’s how the fields defined by FHIR for [medication](https://www.hl7.org/fhir/medication.html) map to the fields in Salesforce​.

|​Medication Resource|Salesforce Field|Type|Salesforce Cardinality|Notes|
|--------------------|----------------|----|:--------------------:|-----|
|`identifier`|`Identifier`|Object|0​.M|The identifier information for a medication is represented as `Identifier` records that reference the `medication` record using their `Identifier​.Parent​RecordId` field​.|
|`code`|`Medication​.​Medication​CodeId`|Lookup: `CodeSet​​Bundle`|0​.1|N/A|
|`status`|`Medication​.​Status`|Picklist|1​.1|While FHIR defines `medication​.status` as a code set bundle, the Salesforce implementation of `Medication​.​Status` is picklist​.|
|`manufacturer`|`Medication​.​ManufacturerId`|Lookup: `Account`|0​.1|N/​A|
|`form`|`Medication​.Medication​FormId`|Lookup: `CodeSet​​Bundle`|0​.1|N/A|
|`amount`|`Medication​.​Quantity​Numerator`|Double|0​.1|Because Salesforce doesn’t support a native quantity data type, the medication.amount field is flattened into a set of numerator, denominator, and unit fields.|
|`amount`|`Medication​.​Quantity​Denominator`|Double|0​.1|Because Salesforce doesn’t support a native quantity data type, the medication.amount field is flattened into a set of numerator, denominator, and unit fields.|
|`amount`|`Medication​.​Quantity​UnitId`|Lookup: `​UnitOfMeasure`|0.1|Because Salesforce doesn’t support a native quantity data type, the medication.amount field is flattened into a set of numerator, denominator, and unit fields.|
|`ingredient​.item`|`Medicinal​Ingredient​.IngredientId`|Lookup: CodeSet​Bundle, Medication|0.1|Zero-to-many value for `medication.ingredient` is implmeneted using the child object `MedicinalIngredient`. Each ingredient record references the parent Medication record using the ParentRecordId field.|
|`ingredient​.isActive`|`Medicinal​Ingredient​.IsActive`|Boolean|0.1|Zero-to-many value for `medication.ingredient` is implmeneted using the child object `MedicinalIngredient`. Each ingredient record references the parent Medication record using the ParentRecordId field.|
|`ingredient​.strength`|`Medicinal​Ingredient​.Strength​Numerator`|Double|0.1|Zero-to-many value for `medication.ingredient` is implmeneted using the child object `MedicinalIngredient`. Each ingredient record references the parent Medication record using the ParentRecordId field.|
|`ingredient​.strength`|`Medicinal​Ingredient​.Strength​Numerator​UnitId`|Lookup: UnitOfMeasure|0.1|Zero-to-many value for `medication.ingredient` is implmeneted using the child object `MedicinalIngredient`. Each ingredient record references the parent Medication record using the ParentRecordId field.|
|`ingredient​.strength`|`Medicinal​Ingredient​.Strength​Denominator`|Double|0.1|Zero-to-many value for `medication.ingredient` is implmeneted using the child object `MedicinalIngredient`. Each ingredient record references the parent Medication record using the ParentRecordId field.|
|`ingredient​.strength`|`Medicinal​Ingredient​.Strength​Denominator​UnitId`|Lookup: UnitOfMeasure|0.1|Zero-to-many value for `medication.ingredient` is implmeneted using the child object `MedicinalIngredient`. Each ingredient record references the parent Medication record using the ParentRecordId field.|
|`batch​.lotNumber`|`Medication​.Batch​Number`|Int|0.1|N/A|
|`batch​.expiration​Date`|`Medication​.Expiration​DateTime`|DateTime|0.1|N/A|

**See Also**  


-   [Medication](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-medication.md)

