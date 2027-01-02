---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8575dc6a340730462acef2dd022790f1ac61ea14b35736fed1f5c3113108ce32
title: ResourceDetails Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/homehealth/apex-healthcloudext-homehealth-resourcedetails.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-healthcloudext-homehealth-resourcedetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4c5480a68e00bf3854fad9284d3c0c001e8e87a2f80dcd23c3463be18c9feab
products:
  - Health
---

# ResourceDetails Class

Represents the home visit details for manual scheduling of appointments. Once the scheduler has selected the recommended resources along with the time slot, it will schedule the appointment using this Apex class.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[resourceId](#resourceid)**


    The ID of the selected service resource.

- **[scheduleEnd](#scheduleend)**


    End date time of the selected slot for appointment.

- **[scheduleStart](#schedulestart)**


    Start date time of the selected slot for appointment.

- **[sequence](#sequence)**


    Sequence number on which appointment needs to schedule.

## `resourceId`

The ID of the selected service resource.

### Signature

`public String resourceId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `scheduleEnd`

End date time of the selected slot for appointment.

### Signature

`public String scheduleEnd {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `scheduleStart`

Start date time of the selected slot for appointment.

### Signature

`public String scheduleStart {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `sequence`

Sequence number on which appointment needs to schedule.

### Signature

`public String sequence {get; set;}`


### Property Value

Type: Integer
