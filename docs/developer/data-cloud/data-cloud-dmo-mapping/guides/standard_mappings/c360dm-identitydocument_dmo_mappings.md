---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39ec019e1e36f3b4db85b4234dff0cd8ce7b6b4295e61aa195add024d4565cb8
title: IdentityDocument DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-identitydocument_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-identitydocument_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57abd721ed101ebea16d1d54bead0f49fc4ede54d5fa203b8afc80a17142de39
products:
  - Data 360
---
# IdentityDocument DLO Mappings

The IdentityDocument object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for IdentityDocument](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/IdentityDocument_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PartyIdentification DMO Object
The IdentityDocument DLO is mapped to the [PartyIdentification DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-partyidentificationdmo-dmo.md).


![Mapping diagram for IdentityDocument DLO to PartyIdentification DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/IdentityDocument_to_PartyIdentificationDmo_def_v3.svg '{"class": "image-lg"}')
* The IdentityDocument DLO field **CreatedDate** maps to the PartyIdentification DMO Object **CreatedDate** field.
* The IdentityDocument DLO field **DataSource** maps to the PartyIdentification DMO Object **DataSourceId** field.
* The IdentityDocument DLO field **DataSourceObject** maps to the PartyIdentification DMO Object **DataSourceObjectId** field.
* The IdentityDocument DLO field **ExpirationDate** maps to the PartyIdentification DMO Object **ExpiryDate** field.
* The IdentityDocument DLO field **Id** maps to the PartyIdentification DMO Object **Id** field.
* The IdentityDocument DLO field **IdDocumentType** maps to the PartyIdentification DMO Object **PartyIdentificationTypeId** field.
* The IdentityDocument DLO field **IdentificationNumber** maps to the PartyIdentification DMO Object **IdentificationNumber** field.
* The IdentityDocument DLO field **IssueDate** maps to the PartyIdentification DMO Object **IssuedDate** field.
* The IdentityDocument DLO field **IssuingAuthority** maps to the PartyIdentification DMO Object **IssuedByAuthority** field.
* The IdentityDocument DLO field **LastModifiedDate** maps to the PartyIdentification DMO Object **LastModifiedDate** field.
* The IdentityDocument DLO field **Name** maps to the PartyIdentification DMO Object **NameInterfaceField** field.
* The IdentityDocument DLO field **RelatedLegalEntityId** maps to the PartyIdentification DMO Object **PartyId** field.
* The IdentityDocument DLO field **VerifiedById** maps to the PartyIdentification DMO Object **VerifiedByUserId** field.
* The IdentityDocument DLO field **VerifiedOn** maps to the PartyIdentification DMO Object **VerifiedDate** field.
