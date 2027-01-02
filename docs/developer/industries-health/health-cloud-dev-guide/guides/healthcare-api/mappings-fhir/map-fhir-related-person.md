---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 152d23477a72450b0270112d1941a1a612d090170a6bbef4758e19398b203aa8
title: RelatedPerson
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-related-person.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-related-person.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea3ae1581317ab06077727ec3cff0ba072f19fddf5064933b21d04e7002872bb
products:
  - Life Sciences
---

# RelatedPerson

The `relatedPerson` FHIR resource maps to the `Account` and `Contact` objects in Salesforce, and is connected to the person that person’s related to using the `ContactContactRelation__c` object​.

## FHIR V4​.0 - Clinical ​Data Model Mapping

Here’s how the fields defined by FHIR for [RelatedPerson](https://www.hl7.org/fhir/relatedperson.html) map to the fields in Salesforce​.

|RelatedPerson Resource|Salesforce Field|Type|Salesforce Cardinality|Notes|
|----------------------|----------------|----|:--------------------:|-----|
|`identifier`|`Identifier`|Object|0​.M|The identifier information for a related person is represented as `Identifier` records that reference the related person’s person account using their `Identifier​.Parent​RecordId` field​.|
|`active`|`Account​.IsActive`|Boolean|0​.1|N/A|
|`patient`|`Contact​Contact​Relation__c​.Contact__c`|Lookup: `Contact`|1.1|Though Salesforce can tehnically accommodate patient as a zero-to-many association, it is recommended to align with the FHIR defined one-to-one association.|
|`relationship`|`Contact​​Contact​​Relation__c​​.Role__c`|Lookup: ReciprocalRole__c|0​.M|While FHIR defines `relatedPerson​.relationship` as a code set bundle, its Salesforce implementation is a reference to ReicprocalRole__c​.|
|`name`|`Person​Name`|Object|0​.M|The name information for a related person is represented as `Person​Name` records that reference the related person’s person account using their `Person​Name​.Parent​RecordId` field​.|
|`telecom`|`Contact​Point​Phone`|Object|0​.M|The telecom information for a related person is represented as `Contact​Point​Phone` records that reference the related person’s person account using their `Contact​Point​Phone​.ParentId` field​.|
|`gender`|`Contact​.Gender`|Picklist|0​.1|While FHIR defines `relatedPerson​.gender` as a code set, its Salesforce implementation is a picklist​.|
|`birth​Date`|`Contact​.Birthdate`|​Date|0​.1|N/A|
|`address`|`Contact​Point​Address`|Object|0​.M|The address information for a related person is represented as `Contact​Point​Address` records that reference the related person’s person account using their `Contact​Point​Address​.ParentId` field​.|
|`photo`|N/A|N/A|N/A|Not supported|
|`period`|`Contact​​Contact​​Relation__c​​.StartDate__c`|​Date|0​.1|Because Salesforce doesn’t support a native period data type, the `relatedPerson.period` FHIR resource is flattened to a set of strart and end dates​.|
|`period`|`Contact​​Contact​​Relation__c​​.EndDate__c`|​Date|0​.1|Because Salesforce doesn’t support a native period data type, the `relatedPerson.period` FHIR resource is flattened to a set of strart and end dates​.|
|`communication`|`Person​Language`|Object|0​.M|The language information for a related person is represented as `Person​Language` records that reference the related person’s person account using their `Person​Language​.IndividualId` field​.|
|`communication​.language`|`Person​Language​.​Language`|Picklist|0​.1|While FHIR defines `relatedPerson​.communication​.language` as a code set bundle, its Salesforce implementation is a picklist​.|
|`communication​.preferred`|`Person​Language​.Rank`|Double|0​.1|While FHIR defines `relatedPerson​.communication​.preferred` as a boolean, its Salesforce implementation is an integer field that ranks the degree of preference​.|

