---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56c5c6d6e46dddcbf6fe24ffba64d3eb962a66a6eaf5126d61bc163563bbf621
title: HealthcareFacilityNetwork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-healthcarefacilitynetwork.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-healthcarefacilitynetwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3518427879c94c8ab8a7a5f9f0058835c2c551627f069d40107528466af98b4
products:
  - Life Sciences
---

# HealthcareFacilityNetwork

Represents a junction object identifying the insurance network that a location or business entity is a part of. Network participation records are also stored in this object.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Account associated with this facility network.

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Description of the facility network.

### EffectiveFrom

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from which this facility network is effective.

### EffectiveTo

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which this facility network is no longer effective.

### GenderRestriction

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicates whether this facility network only applies to male or female patients or members instead of all patients or members.

### HealthcareFacilityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: References the HealthcareFacility record associated with the network. Use this field if the associated provider is a business account.

    This is a relationship field.

-   **Relationship Type**: Lookup
-   **Refers To**: HealthcareFacility

### HealthcareProviderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Healthcare provider associated with this facility network.
-   **Relationship Type**: Lookup
-   **Refers To**: HealthcareProvider

### HighestValidAge

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicates the highest age of patient that this facility network is applicable for.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is active.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it's possible that this record was referenced (LastReferencedDate) and not viewed.

### LowestValidAge

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicates the lowest age of patient that this facility network is applicable for.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Name of the facility network record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

### PanelLimit

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Indicates the maximum number of patients in the practitioner's panel for this payer network and practitioner location.

### PanelStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicates whether the practitioner is accepting new patients based on the status of their patient panel.

### PayerNetworkId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Payer network associated with this facility network.

### PractitionerFacilityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Practitioner facility associated with this facility network. Use this field if the provider associated with the network is an individual practitioner.

### PractitionerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The individual practitioner associated with the facility network.

### ProviderNetworkContractId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Provider network contract associated with this facility network

    This is a relationship field.

-   **Relationship Type**: Lookup
-   **Refers To**: ProviderNetworkContract

### ProviderNetworkTierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Provider network tier associated with this facility network.

    This is a relationship field.

-   **Relationship Type**: Lookup
-   **Refers To**: ProviderNetworkTier

### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: System from which the record was sourced.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the system from which the record was sourced.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [HealthcareFacilityNetworkChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 60.0)

    - : Change events are available for the object.

- [HealthcareFacilityNetworkFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [HealthcareFacilityNetworkHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [HealthcareFacilityNetworkOwnerSharingRule](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [HealthcareFacilityNetworkShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

