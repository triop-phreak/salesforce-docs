---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25e321c28bf4e8c229c3a6754ceb6e5edb9006e1b19d384c7edbc183a22b2402
title: LifeScienceEmail DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-lifescienceemail_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-lifescienceemail_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60fecf52a3faefbb048ef88b7687b1ff2d874efdefdf89b5131d47e10a568697
products:
  - Data 360
---
# LifeScienceEmail DLO Mappings

The LifeScienceEmail object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for LifeScienceEmail](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/LifeScienceEmail_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the EmailMessage DMO Object
The LifeScienceEmail DLO is mapped to the [EmailMessage DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-emailmessagedmo-dmo.md).


![Mapping diagram for LifeScienceEmail DLO to EmailMessage DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/LifeScienceEmail_to_EmailMessageDmo_def_v3.svg '{"class": "image-lg"}')
* The LifeScienceEmail DLO field **BccEmailAddressList** maps to the EmailMessage DMO Object **ExternalBccemailAddressListText** field.
* The LifeScienceEmail DLO field **BodyAttachmentIdentifier** maps to the EmailMessage DMO Object **BodyAttachmentIdentifier** field.
* The LifeScienceEmail DLO field **BouncedDate** maps to the EmailMessage DMO Object **BouncedDateTime** field.
* The LifeScienceEmail DLO field **BouncedReason** maps to the EmailMessage DMO Object **BouncedReasonDesc** field.
* The LifeScienceEmail DLO field **CancelledDateTime** maps to the EmailMessage DMO Object **CancelledDateTime** field.
* The LifeScienceEmail DLO field **CcEmailAddressList** maps to the EmailMessage DMO Object **InternalCcemailAddressListText** field.
* The LifeScienceEmail DLO field **CommSubscriptionConsentId** maps to the EmailMessage DMO Object **CommSubscriptionConsentId** field.
* The LifeScienceEmail DLO field **Consent_Ignored** maps to the EmailMessage DMO Object **IsConsentIgnored** field.
* The LifeScienceEmail DLO field **CreatedById** maps to the EmailMessage DMO Object **CreatedById** field.
* The LifeScienceEmail DLO field **CreatedDate** maps to the EmailMessage DMO Object **CreatedDate** field.
* The LifeScienceEmail DLO field **DataSource** maps to the EmailMessage DMO Object **DataSourceId** field.
* The LifeScienceEmail DLO field **DataSourceObject** maps to the EmailMessage DMO Object **DataSourceObjectId** field.
* The LifeScienceEmail DLO field **EmailLanguage** maps to the EmailMessage DMO Object **EmailLanguageCode** field.
* The LifeScienceEmail DLO field **EmailTemplateId** maps to the EmailMessage DMO Object **EmailTemplateId** field.
* The LifeScienceEmail DLO field **ErrorMessage** maps to the EmailMessage DMO Object **ErrorMessageText** field.
* The LifeScienceEmail DLO field **FailedAttemptCount** maps to the EmailMessage DMO Object **FailedAttemptCount** field.
* The LifeScienceEmail DLO field **FirstOpenedDate** maps to the EmailMessage DMO Object **FirstOpenDateTime** field.
* The LifeScienceEmail DLO field **FromUserEmailAddress** maps to the EmailMessage DMO Object **FromUserEmailAddress** field.
* The LifeScienceEmail DLO field **Html_Body** maps to the EmailMessage DMO Object **IsHtmlBody** field.
* The LifeScienceEmail DLO field **Id** maps to the EmailMessage DMO Object **Id** field.
* The LifeScienceEmail DLO field **IsBounced** maps to the EmailMessage DMO Object **IsBounced** field.
* The LifeScienceEmail DLO field **LastEventDateTime** maps to the EmailMessage DMO Object **LastEventDateTime** field.
* The LifeScienceEmail DLO field **LastModifiedById** maps to the EmailMessage DMO Object **LastModifiedById** field.
* The LifeScienceEmail DLO field **LastModifiedDate** maps to the EmailMessage DMO Object **LastModifiedDate** field.
* The LifeScienceEmail DLO field **LastOpenedDate** maps to the EmailMessage DMO Object **LatestOpenDateTime** field.
* The LifeScienceEmail DLO field **Name** maps to the EmailMessage DMO Object **NameInterfaceField** field.
* The LifeScienceEmail DLO field **PresentationId** maps to the EmailMessage DMO Object **PresentationId** field.
* The LifeScienceEmail DLO field **ResponseStatus** maps to the EmailMessage DMO Object **ResponseStatus** field.
* The LifeScienceEmail DLO field **ScheduledDateTime** maps to the EmailMessage DMO Object **ScheduledDateTime** field.
* The LifeScienceEmail DLO field **SenderEmailAddress** maps to the EmailMessage DMO Object **FromAddress** field.
* The LifeScienceEmail DLO field **SenderTerritoryId** maps to the EmailMessage DMO Object **SenderTerritoryId** field.
* The LifeScienceEmail DLO field **SenderUserId** maps to the EmailMessage DMO Object **SenderUserId** field.
* The LifeScienceEmail DLO field **SenderUserName** maps to the EmailMessage DMO Object **FromName** field.
* The LifeScienceEmail DLO field **SentDateTime** maps to the EmailMessage DMO Object **SentDateTime** field.
* The LifeScienceEmail DLO field **SentToContactPointEmailId** maps to the EmailMessage DMO Object **SentToContactPointEmailId** field.
* The LifeScienceEmail DLO field **SentToEmailAddress** maps to the EmailMessage DMO Object **ToEmailAddressListText** field.
* The LifeScienceEmail DLO field **SourceSystemIdentifier** maps to the EmailMessage DMO Object **SourceSystemIdentifier** field.
* The LifeScienceEmail DLO field **SourceSystemName** maps to the EmailMessage DMO Object **SourceSystemName** field.
* The LifeScienceEmail DLO field **SourceReferenceRecordId** maps to the EmailMessage DMO Object **SourceReferenceRecordId** field.
* The LifeScienceEmail DLO field **Status** maps to the EmailMessage DMO Object **EmailStatus** field.
* The LifeScienceEmail DLO field **SubjectText** maps to the EmailMessage DMO Object **EmailSubjectText** field.
* The LifeScienceEmail DLO field **ToAccountId** maps to the EmailMessage DMO Object **RelatedToId** field.
* The LifeScienceEmail DLO field **ToContactId** maps to the EmailMessage DMO Object **ToIndividualId** field.
* The LifeScienceEmail DLO field **UrgencyType** maps to the EmailMessage DMO Object **UrgencyType** field.
