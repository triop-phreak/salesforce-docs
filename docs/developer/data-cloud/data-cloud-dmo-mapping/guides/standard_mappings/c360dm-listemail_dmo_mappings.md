---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f82b0f5651b21e4d26348fcb40f463e099ccd7587871671f879b6a9bacb070c7
title: ListEmail DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-listemail_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-listemail_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f573d16058f90c8ec385282eccc15be7c861dd198aac7f7d9a61f6f0de5ba74
products:
  - Data 360
---
# ListEmail DLO Mappings

The ListEmail object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ListEmail](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ListEmail_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the BulkEmailMessage DMO Object
The ListEmail DLO is mapped to the [BulkEmailMessage DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-bulkemailmessagedmo-dmo.md).


![Mapping diagram for ListEmail DLO to BulkEmailMessage DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ListEmail_to_BulkEmailMessageDmo_def_v3.svg '{"class": "image-lg"}')
* The ListEmail DLO field **CampaignId** maps to the BulkEmailMessage DMO Object **CampaignId** field.
* The ListEmail DLO field **FromAddress** maps to the BulkEmailMessage DMO Object **FromAddress** field.
* The ListEmail DLO field **FromName** maps to the BulkEmailMessage DMO Object **FromName** field.
* The ListEmail DLO field **HasAttachment** maps to the BulkEmailMessage DMO Object **HasAttachment** field.
* The ListEmail DLO field **HtmlBody** maps to the BulkEmailMessage DMO Object **HtmlbodyText** field.
* The ListEmail DLO field **Id** maps to the BulkEmailMessage DMO Object **Id** field.
* The ListEmail DLO field **Name** maps to the BulkEmailMessage DMO Object **NameInterfaceField** field.
* The ListEmail DLO field **ScheduledDate** maps to the BulkEmailMessage DMO Object **ScheduledDate** field.
* The ListEmail DLO field **Subject** maps to the BulkEmailMessage DMO Object **Subject** field.
* The ListEmail DLO field **DataSource** maps to the BulkEmailMessage DMO Object **DataSourceId** field.
* The ListEmail DLO field **DataSourceObject** maps to the BulkEmailMessage DMO Object **DataSourceObjectId** field.
* The ListEmail DLO field **FlowRecordElementId** maps to the BulkEmailMessage DMO Object **FlowElementId** field.
* The ListEmail DLO field **IsClickTrackingEnabled** maps to the BulkEmailMessage DMO Object **DoesTrackClicks** field.
* The ListEmail DLO field **IsOpenTrackingEnabled** maps to the BulkEmailMessage DMO Object **DoesTrackOpens** field.
* The ListEmail DLO field **ManagedContentId** maps to the BulkEmailMessage DMO Object **DigitalContentId** field.
* The ListEmail DLO field **ManagedContentId** maps to the BulkEmailMessage DMO Object **EmailContentId** field.
* The ListEmail DLO field **MessagePurpose** maps to the BulkEmailMessage DMO Object **MessagePurpose** field.
* The ListEmail DLO field **SegmentId** maps to the BulkEmailMessage DMO Object **MarketSegmentId** field.
* The ListEmail DLO field **CustomDomainAddress** maps to the BulkEmailMessage DMO Object **CustomDomainAddress** field.
* The ListEmail DLO field **CommSubscriptionChannelTypeId** maps to the BulkEmailMessage DMO Object **CommunicationSubscriptionChannelTypeId** field.
* The ListEmail DLO field **SentVia** maps to the BulkEmailMessage DMO Object **SendMechanismName** field.
* The ListEmail DLO field **OwnerId** maps to the BulkEmailMessage DMO Object **OwnerId** field.
* The ListEmail DLO field **OwnerObject** maps to the BulkEmailMessage DMO Object **OwnerObject** field.
* The ListEmail DLO field **TotalRecipients** maps to the BulkEmailMessage DMO Object **TotalRecipientCount** field.
* The ListEmail DLO field **SentDate** maps to the BulkEmailMessage DMO Object **SentDateTime** field.
* The ListEmail DLO field **ReplyToAddress** maps to the BulkEmailMessage DMO Object **ReplyToAddress** field.
* The ListEmail DLO field **ReplyToName** maps to the BulkEmailMessage DMO Object **ReplyToName** field.
* The ListEmail DLO field **CcAddress** maps to the BulkEmailMessage DMO Object **CcAddress** field.
* The ListEmail DLO field **IsSyntheticCcEnabledBoolean_c** maps to the BulkEmailMessage DMO Object **IsSyntheticCcEnabled** field.
