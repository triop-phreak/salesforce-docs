---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed06c426f7f675ea713102d6582495f1b99ea49a289b1827f10682baa52c1049
title: VisitWorkType Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/visitworktype/apex-class-healthcloudext-visitworktype.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-visitworktype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a04eb82fae09c78ef0813736d85fbb1bf3ff1c3d87af53f716ee7c0f3c970e4
products:
  - Health
---

# VisitWorkType Class

Represents a work type configuration for recurring home visits.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[VisitWorkType Properties](#visitworktype-properties)**

## VisitWorkType Properties

The following are properties for `VisitWorkType`.

- **[additionalVisitInstructions](#additionalvisitinstructions)**


    Additional instructions attached to the visit for this work type.

- **[alreadyScheduledDurationMinutes](#alreadyscheduleddurationminutes)**


    Total minutes of existing, non-canceled service appointments already scheduled for this work type under the clinical service request. The value is 0 when no clinical service request ID is provided. This property is output only.

- **[duration](#duration)**


    Duration of each appointment, in minutes. This value overrides the work type's default service appointment duration.

- **[preferredResources](#preferredresources)**


    IDs of the service resources preferred when scheduling this work type.

- **[requiredResources](#requiredresources)**


    IDs of the service resources required to schedule this work type.

- **[skillIds](#skillids)**


    IDs of the skills required for visits of this work type. Skills associated with the work type are removed before these IDs are used.

- **[totalDurationMinutes](#totaldurationminutes)**


    Total duration, in minutes, of scheduled and already scheduled time for this work type. This property is output only.

- **[workPlanTemplateIds](#workplantemplateids)**


    IDs of the work plan templates used to create work plans on the work order for this work type.

- **[workTypeId](#worktypeid)**


    ID of the work type that this configuration applies to.

### `additionalVisitInstructions`

Additional instructions attached to the visit for this work type.

#### Signature

`@AuraEnabled global List<String> additionalVisitInstructions {get; set;}`


#### Property Value

Type: [List\<String>](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)

### `alreadyScheduledDurationMinutes`

Total minutes of existing, non-canceled service appointments already scheduled for this work type under the clinical service request. The value is 0 when no clinical service request ID is provided. This property is output only.

#### Signature

`@AuraEnabled global Integer alreadyScheduledDurationMinutes {get; set;}`


#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

### `duration`

Duration of each appointment, in minutes. This value overrides the work type's default service appointment duration.

#### Signature

`@AuraEnabled global Integer duration {get; set;}`


#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

### `preferredResources`

IDs of the service resources preferred when scheduling this work type.

#### Signature

`@AuraEnabled global List<String> preferredResources {get; set;}`


#### Property Value

Type: [List\<String>](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)

### `requiredResources`

IDs of the service resources required to schedule this work type.

#### Signature

`@AuraEnabled global List<String> requiredResources {get; set;}`


#### Property Value

Type: [List\<String>](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)

### `skillIds`

IDs of the skills required for visits of this work type. Skills associated with the work type are removed before these IDs are used.

#### Signature

`@AuraEnabled global List<String> skillIds {get; set;}`


#### Property Value

Type: [List\<String>](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)

### `totalDurationMinutes`

Total duration, in minutes, of scheduled and already scheduled time for this work type. This property is output only.

#### Signature

`@AuraEnabled global Integer totalDurationMinutes {get; set;}`


#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

### `workPlanTemplateIds`

IDs of the work plan templates used to create work plans on the work order for this work type.

#### Signature

`@AuraEnabled global List<String> workPlanTemplateIds {get; set;}`


#### Property Value

Type: [List\<String>](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)

### `workTypeId`

ID of the work type that this configuration applies to.

#### Signature

`@AuraEnabled global String workTypeId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
