---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f23a7d2e289884909ab1c048197942784b135e2a25475bf6ff57edfbf71d2d2
title: EmailMessage DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-emailmessage_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-emailmessage_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f58a89fabf93977d453d5b0911efb34f4beb0cb43188322585d50a5e8050ba16
products:
  - Data 360
---
# EmailMessage DLO Mappings

The EmailMessage object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for EmailMessage](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/EmailMessage_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the EmailMessage DMO Object
The EmailMessage DLO is mapped to the [EmailMessage DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-emailmessagedmo-dmo.md).


![Mapping diagram for EmailMessage DLO to EmailMessage DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/EmailMessage_to_EmailMessageDmo_def_v3.svg '{"class": "image-lg"}')
* The EmailMessage DLO field **CcAddress** maps to the EmailMessage DMO Object **InternalCcemailAddressListText** field.
* The EmailMessage DLO field **CreatedById** maps to the EmailMessage DMO Object **CreatedById** field.
* The EmailMessage DLO field **CreatedDate** maps to the EmailMessage DMO Object **CreatedDate** field.
* The EmailMessage DLO field **DataSource** maps to the EmailMessage DMO Object **DataSourceId** field.
* The EmailMessage DLO field **DataSourceObject** maps to the EmailMessage DMO Object **DataSourceObjectId** field.
* The EmailMessage DLO field **FromAddress** maps to the EmailMessage DMO Object **FromAddress** field.
* The EmailMessage DLO field **FromName** maps to the EmailMessage DMO Object **FromName** field.
* The EmailMessage DLO field **Headers** maps to the EmailMessage DMO Object **EmailHeaderText** field.
* The EmailMessage DLO field **HtmlBody** maps to the EmailMessage DMO Object **HtmlbodyText** field.
* The EmailMessage DLO field **Id** maps to the EmailMessage DMO Object **Id** field.
* The EmailMessage DLO field **Incoming** maps to the EmailMessage DMO Object **IsIncoming** field.
* The EmailMessage DLO field **IsPrivateDraft** maps to the EmailMessage DMO Object **IsPrivateDraft** field.
* The EmailMessage DLO field **IsTracked** maps to the EmailMessage DMO Object **IsTracked** field.
* The EmailMessage DLO field **LastModifiedById** maps to the EmailMessage DMO Object **LastModifiedById** field.
* The EmailMessage DLO field **LastModifiedDate** maps to the EmailMessage DMO Object **LastModifiedDate** field.
* The EmailMessage DLO field **MessageDate** maps to the EmailMessage DMO Object **MessageDate** field.
* The EmailMessage DLO field **Name** maps to the EmailMessage DMO Object **NameInterfaceField** field.
* The EmailMessage DLO field **ParentId** maps to the EmailMessage DMO Object **CaseId** field.
* The EmailMessage DLO field **RelatedToId** maps to the EmailMessage DMO Object **RelatedToId** field.
* The EmailMessage DLO field **Subject** maps to the EmailMessage DMO Object **Subject** field.
* The EmailMessage DLO field **TextBody** maps to the EmailMessage DMO Object **EmailMessageText** field.
* The EmailMessage DLO field **ToAddress** maps to the EmailMessage DMO Object **ToEmailAddressListText** field.

## Mappings to the Activity DMO Object
The EmailMessage DLO is mapped to the [Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-activitydmo-dmo.md).


![Mapping diagram for EmailMessage DLO to Activity DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/EmailMessage_to_ActivityDmo_def_v3.svg '{"class": "image-lg"}')
* The EmailMessage DLO field **DataSource** maps to the Activity DMO Object **DataSourceId** field.
* The EmailMessage DLO field **MessageDate** maps to the Activity DMO Object **ActivityDateTime** field.
* The EmailMessage DLO field **ActivityType** maps to the Activity DMO Object **ActivityType** field.
* The EmailMessage DLO field **CreatedDate** maps to the Activity DMO Object **CreatedDate** field.
* The EmailMessage DLO field **Subject** maps to the Activity DMO Object **SubjectText** field.
* The EmailMessage DLO field **Snippet** maps to the Activity DMO Object **SnippetText** field.
* The EmailMessage DLO field **Id** maps to the Activity DMO Object **Id** field.
* The EmailMessage DLO field **DataSourceObject** maps to the Activity DMO Object **DataSourceObjectId** field.
* The EmailMessage DLO field **CreatedById** maps to the Activity DMO Object **CreatedById** field.
