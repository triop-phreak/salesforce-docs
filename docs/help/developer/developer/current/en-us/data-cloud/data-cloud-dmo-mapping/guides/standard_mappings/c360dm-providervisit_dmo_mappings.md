---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 520207d73cfa870d93b5839148562f77fbf21b12d4f382e51962ec6928af8cbe
title: ProviderVisit DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-providervisit_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-providervisit_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdb99d61f0bb702ada104d2c6af6eec07cf3d37a1835a8b8209f0c5f0b840fc3
products:
  - Data 360
---
# ProviderVisit DLO Mappings

The ProviderVisit object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ProviderVisit](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProviderVisit_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ProviderVisit DMO Object
The ProviderVisit DLO is mapped to the [ProviderVisit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-providervisitdmo-dmo.md).


![Mapping diagram for ProviderVisit DLO to ProviderVisit DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProviderVisit_to_ProviderVisitDmo_def_v3.svg '{"class": "image-lg"}')
* The ProviderVisit DLO field **AdditionalInformation** maps to the ProviderVisit DMO Object **AdditionalInformationText** field.
* The ProviderVisit DLO field **Adhoc_Provider_Visit** maps to the ProviderVisit DMO Object **IsAdhocProviderVisit** field.
* The ProviderVisit DLO field **Backdated_Signature_Validation_Skipped** maps to the ProviderVisit DMO Object **IsBackdatedSgnVldSkipped** field.
* The ProviderVisit DLO field **Backdated_Submit_Validation_Skipped** maps to the ProviderVisit DMO Object **IsBackdatedSbmtVldSkipped** field.
* The ProviderVisit DLO field **BookingStatus** maps to the ProviderVisit DMO Object **BookingStatus** field.
* The ProviderVisit DLO field **BookingStatusReason** maps to the ProviderVisit DMO Object **BookingStatusReason** field.
* The ProviderVisit DLO field **Channel** maps to the ProviderVisit DMO Object **ChannelType** field.
* The ProviderVisit DLO field **ComplianceStatements** maps to the ProviderVisit DMO Object **ComplianceStatementText** field.
* The ProviderVisit DLO field **DataSourceObject** maps to the ProviderVisit DMO Object **DataSourceObjectId** field.
* The ProviderVisit DLO field **DataSource** maps to the ProviderVisit DMO Object **DataSourceId** field.
* The ProviderVisit DLO field **Has_Attachments** maps to the ProviderVisit DMO Object **HasAttachments** field.
* The ProviderVisit DLO field **Id** maps to the ProviderVisit DMO Object **Id** field.
* The ProviderVisit DLO field **InvitationEmailAddress** maps to the ProviderVisit DMO Object **InvitationEmailAddress** field.
* The ProviderVisit DLO field **InvitationEmailBouncedRsn** maps to the ProviderVisit DMO Object **InvitationEmailBouncedReasonText** field.
* The ProviderVisit DLO field **InvitationEmailStatus** maps to the ProviderVisit DMO Object **InvitationEmailStatus** field.
* The ProviderVisit DLO field **Is_Confirmed** maps to the ProviderVisit DMO Object **IsConfirmed** field.
* The ProviderVisit DLO field **NextProviderVisitObjective** maps to the ProviderVisit DMO Object **NextProviderVisitObjectiveText** field.
* The ProviderVisit DLO field **NextPrvdVisitObjectiveType** maps to the ProviderVisit DMO Object **NextPrvdVisitObjectiveType** field.
* The ProviderVisit DLO field **Offline_Mode_Signature** maps to the ProviderVisit DMO Object **IsOfflineModeSignature** field.
* The ProviderVisit DLO field **Offline_Mode_Submit** maps to the ProviderVisit DMO Object **IsOfflineModeSubmit** field.
* The ProviderVisit DLO field **On_Submit_Geolocation** maps to the ProviderVisit DMO Object **OnSubmitGeolocationId** field.
* The ProviderVisit DLO field **PhysicalFormIdentifier** maps to the ProviderVisit DMO Object **PhysicalFormIdentifier** field.
* The ProviderVisit DLO field **PreProviderVisitNotes** maps to the ProviderVisit DMO Object **PreProviderVisitNotesText** field.
* The ProviderVisit DLO field **ProvVisitDlvrSampleCount** maps to the ProviderVisit DMO Object **ProvVisitDlvrSampleCount** field.
* The ProviderVisit DLO field **ProvVisitMktItemCount** maps to the ProviderVisit DMO Object **ProvVisitMktItemCount** field.
* The ProviderVisit DLO field **ProvVisitProdDtlCount** maps to the ProviderVisit DMO Object **ProvVisitProdDtlCount** field.
* The ProviderVisit DLO field **ProvVisitReqSampleCount** maps to the ProviderVisit DMO Object **ProvVisitReqSampleCount** field.
* The ProviderVisit DLO field **Record_Owner** maps to the ProviderVisit DMO Object **IsRecordOwner** field.
* The ProviderVisit DLO field **RemoteAttendanceStatus** maps to the ProviderVisit DMO Object **RemoteAttendanceStatus** field.
* The ProviderVisit DLO field **ShippingAddressId** maps to the ProviderVisit DMO Object **ShippingAddressId** field.
* The ProviderVisit DLO field **Signed_Away_From_Allowed_Distance** maps to the ProviderVisit DMO Object **IsSignedAwayFrmAllowDstn** field.
* The ProviderVisit DLO field **SubmitDelayReason** maps to the ProviderVisit DMO Object **SubmitDelayReasonText** field.
* The ProviderVisit DLO field **SubmitDelayReasonType** maps to the ProviderVisit DMO Object **SubmitDelayReasonType** field.
* The ProviderVisit DLO field **SubmitGeolcMissingReason** maps to the ProviderVisit DMO Object **SubmitGeolcMissingReasonType** field.
* The ProviderVisit DLO field **SubmitGeolocationTimestamp** maps to the ProviderVisit DMO Object **SubmitGeolocationTimestamp** field.
* The ProviderVisit DLO field **Submit_Away_From_Allowed_Distance** maps to the ProviderVisit DMO Object **IsSubmitAwayFrmAllowDstn** field.
* The ProviderVisit DLO field **VisitId** maps to the ProviderVisit DMO Object **VisitId** field.
