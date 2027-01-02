---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 965cbb3beb575cf443766b77572994d4a07883bcf74ef3d15b867c4f16c07c83
title: HomeVisitDetails Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/homehealth/apex-healthcloudext-home-visit-details.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-healthcloudext-home-visit-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18c3cf46a206583b7be9662aed166383174cc6d9dd8d43f41a08988e9aac4495
products:
  - Health
---

# `HomeVisitDetails Class`

Represents the details of the home visit requests. Once the scheduler approves the visit requests submitted by the patient or the quote requests submitted by the care coordinator, use this Apex class to retrieve the home visit details.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[resourceId](#resourceid)**


    The ID of the selected service resource.

- **[source](#source)**


    The source of the home visit service resource.

## `resourceId`

The ID of the selected service resource.

### Signature

`public String resourceId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `source`

The source of the home visit service resource.

### Signature

`public String source {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
