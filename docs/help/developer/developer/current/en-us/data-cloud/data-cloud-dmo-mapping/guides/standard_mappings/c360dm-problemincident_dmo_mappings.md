---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7a48fc266420e5ef3924a8b4bacb1b531245c497cd61289b60137c73c423c2e
title: ProblemIncident DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-problemincident_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-problemincident_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0496ebdabf8ace8729a541de88a67b32e26c714ffcc2b608fd9add536c85481
products:
  - Data 360
---
# ProblemIncident DLO Mappings

The ProblemIncident object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ProblemIncident](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProblemIncident_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the IssueRelationship DMO Object
The ProblemIncident DLO is mapped to the [IssueRelationship DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-issuerelationshipdmo-dmo.md).


![Mapping diagram for ProblemIncident DLO to IssueRelationship DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProblemIncident_to_IssueRelationshipDmo_def_v3.svg '{"class": "image-lg"}')
* The ProblemIncident DLO field **DataSource** maps to the IssueRelationship DMO Object **DataSourceId** field.
* The ProblemIncident DLO field **DataSourceObject** maps to the IssueRelationship DMO Object **DataSourceObjectId** field.
* The ProblemIncident DLO field **Id** maps to the IssueRelationship DMO Object **Id** field.
* The ProblemIncident DLO field **IssueId** maps to the IssueRelationship DMO Object **IssueId** field.
* The ProblemIncident DLO field **IssueObject** maps to the IssueRelationship DMO Object **IssueObject** field.
* The ProblemIncident DLO field **Name** maps to the IssueRelationship DMO Object **IssueRelationshipNumber** field.
* The ProblemIncident DLO field **RelatedEntityType** maps to the IssueRelationship DMO Object **RelatedIssueObject** field.
* The ProblemIncident DLO field **RelatedIssueId** maps to the IssueRelationship DMO Object **RelatedIssueId** field.
* The ProblemIncident DLO field **RelationshipType** maps to the IssueRelationship DMO Object **RelationshipTypeName** field.
