---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 009bdfa27fd559004bcc9c7526d54c23b966fa0ba2313304a09658f5dd0ad9c8
title: AiAgentSessionTag DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-aiagentsessiontag_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-aiagentsessiontag_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0e74aee47eae2427f4e6da8170fdd6c168da75d8d6f4d414f5f512b144dfceb
products:
  - Data 360
---
# AiAgentSessionTag DLO Mappings

The AiAgentSessionTag object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for AiAgentSessionTag](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AiAgentSessionTag_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AiAgentTagAssociation DMO Object
The AiAgentSessionTag DLO is mapped to the [AiAgentTagAssociation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-aiagenttagassociationdmo-dmo.md).


![Mapping diagram for AiAgentSessionTag DLO to AiAgentTagAssociation DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AiAgentSessionTag_to_AiAgentTagAssociationDmo_def_v3.svg '{"class": "image-lg"}')
* The AiAgentSessionTag DLO field **Id** maps to the AiAgentTagAssociation DMO Object **Id** field.
* The AiAgentSessionTag DLO field **AiTagDefAssocId** maps to the AiAgentTagAssociation DMO Object **AiAgentTagDefinitionAssociationId** field.
* The AiAgentSessionTag DLO field **AiTagValueId** maps to the AiAgentTagAssociation DMO Object **AiAgentTagId** field.
* The AiAgentSessionTag DLO field **SessionIdentifier** maps to the AiAgentTagAssociation DMO Object **AiAgentSessionId** field.
* The AiAgentSessionTag DLO field **InteractionIdentifier** maps to the AiAgentTagAssociation DMO Object **AiAgentInteractionId** field.
* The AiAgentSessionTag DLO field **IntentIdentifier** maps to the AiAgentTagAssociation DMO Object **AiAgentMomentId** field.
* The AiAgentSessionTag DLO field **AssociationReason** maps to the AiAgentTagAssociation DMO Object **AssociationReasonText** field.
* The AiAgentSessionTag DLO field **ValueText** maps to the AiAgentTagAssociation DMO Object **ValueText** field.
* The AiAgentSessionTag DLO field **SourceType** maps to the AiAgentTagAssociation DMO Object **SourceType** field.
* The AiAgentSessionTag DLO field **AttributeText** maps to the AiAgentTagAssociation DMO Object **AttributeText** field.
* The AiAgentSessionTag DLO field **OutcomeType** maps to the AiAgentTagAssociation DMO Object **OutcomeType** field.
* The AiAgentSessionTag DLO field **SessionStartTimestamp** maps to the AiAgentTagAssociation DMO Object **AiAgentSessionStartTimestamp** field.
* The AiAgentSessionTag DLO field **CreatedDate** maps to the AiAgentTagAssociation DMO Object **CreatedDate** field.
* The AiAgentSessionTag DLO field **CreatedById** maps to the AiAgentTagAssociation DMO Object **CreatedByUserId** field.
* The AiAgentSessionTag DLO field **DataSource** maps to the AiAgentTagAssociation DMO Object **DataSourceId** field.
* The AiAgentSessionTag DLO field **DataSourceObject** maps to the AiAgentTagAssociation DMO Object **DataSourceObjectId** field.
* The AiAgentSessionTag DLO field **SfdcOrganizationId** maps to the AiAgentTagAssociation DMO Object **ExternalSourceId** field.
