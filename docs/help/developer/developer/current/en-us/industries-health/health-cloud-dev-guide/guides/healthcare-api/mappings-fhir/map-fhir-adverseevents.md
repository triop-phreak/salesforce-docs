---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0abf1266066e014963f94366cee5523c61e61222c8f6b5e645b6d3a2a22d70d
title: AdverseEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-adverseevents.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-adverseevents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0401376902d82ba190a5e98837e7a040ea4e7a02c42f2bf87f519da7434639aa
products:
  - Life Sciences
---

# AdverseEvent

The `AdverseEvent` FHIR resource maps to the `AdverseEvent` objects in Salesforce.

## FHIR V4.0 - Clinical Data Model Mapping

Here’s how the fields defined by FHIR for [adverseEvent](https://build.fhir.org/adverseevent-definitions.html) map to the fields in Salesforce.

|Adverse​Event Resource|Salesforce Field|Type|Salesforce Cardinality|Notes|
|----------------------|----------------|----|:--------------------:|-----|
|`status`|`Adverse​Event​Entry.​Status`|Dynamic Enum|1.1|While FHIR defines `adverse​Event​Entry​.status` as a code set, the Salesforce implementation of `Adverse​Event​Entry​.Status` is text.|
|`actuality`|`Adverse​Event​Entry​.​Type`|Dynamic Enum|1.1|While FHIR defines `adverse​Event​Entry​.actuality` as a code set, the Salesforce implementation of `Adverse​Event​Entry​.type` is dynamic enum.|
|`category`|`Adverse​Event​​Entry​.Category`|Picklist (Multi-Select)|0.M|While FHIR defines `adverse​Event​Entry​.category` as a code set bundle, the Salesforce implementation of `Adverse​Event​Entry​.Category` is picklist (Multi-Select).|
|`code`|`Adverse​Event​Entry​.Event​Code`|Look​up: Code Set, Code Set Bundle|0.1|While FHIR defines `adverse​Event​Entry​.event​Code` as a code set bundle, the Salesforce implementation of `Adverse​Event​Entry​.EventCode` is a lookup.|
|`subject`|`Adverse​Event​Entry​.Subject`|Polymorphic Look​up: Care​Program​​​Enrollee, Account, Team​Member, Care​Program​Group, Team, Health​Care​Provider|1.1|N/A|
|`encounter`|`Adverse​Event​Entry​.Clinical​Encounter`|Look​up: Clinical Encounter|0.1|N/A|
|`cause`|`Adverse​Event​Entry.​Cause​Start​Date​Time`|Date/Time|0.1|Since Salesforce doesn’t natively support the period data type, `adverse​Event​.​cause` is flattened into a set of cause start date time and cause end date time fields.|
|`cause`|`Adverse​Event​Entry​.Cause​End​Date​Time`|Date​/Time|0.1|Since Salesforce doesn’t natively support the period data type, `adverse​Event​.​cause` is flattened into a set of cause start date time and cause end date time fields.|
|`effect`|`Adverse​Event​Entry​.Event​Start​Date​Time`|Date/Time|0.1|Since Salesforce doesn’t natively support the period data type, `adverse​Event​.​effect` is flattened into a set of event start date time and event end date time fields.|
|`effect`|`Adverse​Event​Entry​.Event​End​Date​Time`|Date/Time|0.1|Since Salesforce doesn’t natively support the period data type, `adverse​Event​.​effect` is flattened into a set of event start date time and event end date time fields.|
|detected|`Adverse​Event​Entry​.Detected​Date`|Date/Time|0.1|N/A|
|recorded​Date|Adverse​Event​Entry​.Recorded​Date|Date/Time|0.1|N/A|
|resulting​Effect|Adverse​Event​Resulting​Effect​.Effect|Lookup: Health Condition, Care Observation|1.1|While FHIR defines `adverse​Event​Resulting​Effect​.resulting​Effect` as a zero-to-many resource, the Salesforce implementation of `Adverse​Event​Resulting​Effect​.Effect` is one-to-many.|
|`location`|Adverse​Event​Entry​.Location|Lookup: Healthcare Facility, Care Program Site|0.1|N/A|
|`seriousness`|Adverse​Event​Entry​.Severity|Picklist|0.1|While FHIR defines `adverse​Event​Entry​.Severity` as a code set bundle, the Salesforce implementation of `Adverse​Event​Entry​.Severity` is picklist.|
|outcome|Adverse​Event​Outcome​.Outcome​Code|Look​up: Code Set, Code Set Bundle|1.1|While FHIR defines `adverse​Event​Outcome.outcome` as a Code​Set​Bundle, the Salesforce implementation of `Adverse​Event​​Outcome.Outcome​Code` is a lookup.|
|recorder|Adverse​Event​Entry.​Recorded​By|Look​up: Account Care Program Enrollee|1.1|While FHIR defines `adverse​Event​Outcome​.recorder` as a zero-to-many resource, the Salesforce implementation of `Adverse​Event​Outcome​.RecordedBy` is one-to-one.|
|participant​.function|Adverse​Event​Party​.Role|Dynamic Enum|0.1|N/A|
|participant​.actor|Adverse​Event​Party​.Party|Look​up: Account, Contact, Care Program Enrollee, Healthcare Facility, Care Registered Device, Healthcare Practitioner Facility|1.1|N/A|
|expected​In​Research​Study|Adverse​Event​Entry​.Expected|Boolean|0.1|N/A|
|`suspect​Entity​.instance`|`Adverse​Event​Cause.​Cause`|Look​up: Patient Immunization, Medication, Medication Statement, Research Study, Patient Medical Procedure, Care Registered Device|1.1|While FHIR defines `adverse​Event​Cause​.suspect​Entity​.instance` as a Code​Set​Bundle, the Salesforce implementation of `Adverse​Event​Cause​.Cause` is a lookup.|
|suspect​Entity.​causality​.assessment​Method|Adverse​Event​Cause.​Assessment​Method​Code|Look​up: Code​Set, Code​Set​Bundle|0.1|N/A|
|suspect​Entity.​causality.​entity​Relatedness|Adverse​Event​Cause.​Probability|Dynamic Enum|0.1|N/A|
|`suspect​Entity.​causality​.author`|Adverse​Event​Cause.​Authored​By|Polymorphic Look​up: Account, Contact, User, Healthcare​Facility, Healthcare​Practitioner​Facility, Research​Study​Participant|0.1|N/A|
|contributing​Factor​.item|Adverse​Event​Contributing​Factor.​Contributing​Factor|Polymorphic Look​up: Health​Condition, Care​Observation, Allergy​Intolerance, Patient​Immunization, Care​Registered​Device, Medication, Medication​Statement, Diagnostic​Summary, Patient​Medical​Procedure, Medication​Administration|1.M|While FHIR defines `adverse​Event​Contributing​Factor.​contributing​Factor​.item` as a zero-to-many resource, the Salesforce implementation of `Adverse​Event​Contributing​Factor.​Contributing​Factor` is one-to-many.|
|preventive​Action​.item|Adverse​Event​Action​.Action​Code|Polymorphic Look​up: Code​Set, Code​Set​Bundle|0.1|While FHIR defines `adverse​Event​Action.​preventive​Action​.item` as a one-to-one resource, the Salesforce implementation of `Adverse​Event​Action​.ActionCode` is zero-to-one.|
|mitigating​Action​.item|Adverse​Event​Action​.Action​Code|Polymorphic Look​up: Code​Set, Code​Set​Bundle|0.1|While FHIR defines `adverse​Event​Action.​mitigating​Action​.item` as a one-to-one resource, the Salesforce implementation of `Adverse​Event​Action​.ActionCode` is zero-to-one.|
|supporting​Info​.item|Adverse​Event​Supporting​Information​.Supporting​Information|Polymorphic Look​up: Health​Condition, Care​Observation, Allergy​Intolerance, Patient​Immunization, Diagnostic​Summary, Medication, Medication​Statement|1.1|N/A|

