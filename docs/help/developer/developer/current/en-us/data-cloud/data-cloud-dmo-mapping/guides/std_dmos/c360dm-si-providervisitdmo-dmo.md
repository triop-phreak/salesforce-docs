---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a83ba1bbc77251831913fd7dda8e117099704eb9da1a02e97f9c4f3fefaf045
title: Provider Visit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-providervisitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-providervisitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8798e5b9f6851b67b2aa13b8d0abd9df0a46d4f78cef777d6cedd479b2a2e067
products:
  - Data 360
---
# Provider Visit DMO

## Object Properties

**Object API Name:** `ssot__ProviderVisit__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **VisitId** has a FOREIGNKEY relationship with the [Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-visitdmo-dmo.md) `Id` field.
- **ShippingAddressId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **OnSubmitGeolocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [AdditionalInformationText](#additionalinformationtext)
- [BookingStatus](#bookingstatus)
- [BookingStatusReason](#bookingstatusreason)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelType](#channeltype)
- [ComplianceStatementText](#compliancestatementtext)
- [ComplianceStmtAgreeStatus](#compliancestmtagreestatus)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HasAttachments](#hasattachments)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvitationEmailAddress](#invitationemailaddress)
- [InvitationEmailBouncedReasonText](#invitationemailbouncedreasontext)
- [InvitationEmailStatus](#invitationemailstatus)
- [IsAdhocProviderVisit](#isadhocprovidervisit)
- [IsBackdatedSbmtVldSkipped](#isbackdatedsbmtvldskipped)
- [IsBackdatedSgnVldSkipped](#isbackdatedsgnvldskipped)
- [IsConfirmed](#isconfirmed)
- [IsOfflineModeSignature](#isofflinemodesignature)
- [IsOfflineModeSubmit](#isofflinemodesubmit)
- [IsRecordOwner](#isrecordowner)
- [IsSignedAwayFrmAllowDstn](#issignedawayfrmallowdstn)
- [IsSubmitAwayFrmAllowDstn](#issubmitawayfrmallowdstn)
- [KQ_Id](#kq_id)
- [KQ_OnSubmitGeolocationId](#kq_onsubmitgeolocationid)
- [KQ_ShippingAddressId](#kq_shippingaddressid)
- [KQ_VisitId](#kq_visitid)
- [NextProviderVisitObjectiveText](#nextprovidervisitobjectivetext)
- [NextPrvdVisitObjectiveType](#nextprvdvisitobjectivetype)
- [OnSubmitGeolocationId](#onsubmitgeolocationid)
- [PhysicalFormIdentifier](#physicalformidentifier)
- [PreProviderVisitNotesText](#preprovidervisitnotestext)
- [ProvVisitDlvrSampleCount](#provvisitdlvrsamplecount)
- [ProvVisitMktItemCount](#provvisitmktitemcount)
- [ProvVisitProdDtlCount](#provvisitproddtlcount)
- [ProvVisitReqSampleCount](#provvisitreqsamplecount)
- [RemoteAttendanceStatus](#remoteattendancestatus)
- [ShippingAddressId](#shippingaddressid)
- [SubmitDelayReasonText](#submitdelayreasontext)
- [SubmitDelayReasonType](#submitdelayreasontype)
- [SubmitGeolcMissingReasonType](#submitgeolcmissingreasontype)
- [SubmitGeolocationTimestamp](#submitgeolocationtimestamp)
- [VisitId](#visitid)

### AdditionalInformationText

- **Field API Name:** `ssot__AdditionalInformationText__c`
- **Data Type:** TEXT
- **Description:** Information captured on signature capture or Provider Visit submission for auditability including Account Name.

### BookingStatus

- **Field API Name:** `ssot__BookingStatus__c`
- **Data Type:** TEXT
- **Description:** Booking status of the Provider Visit.

### BookingStatusReason

- **Field API Name:** `ssot__BookingStatusReason__c`
- **Data Type:** TEXT
- **Description:** Indicates the reason for the booking status of the Provider Visit.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelType

- **Field API Name:** `ssot__ChannelType__c`
- **Data Type:** TEXT
- **Description:** The channel type of the Provider Visit.

### ComplianceStatementText

- **Field API Name:** `ssot__ComplianceStatementText__c`
- **Data Type:** TEXT
- **Description:** Compliance statements displayed to the field user.

### ComplianceStmtAgreeStatus

- **Field API Name:** `ssot__ComplianceStmtAgreeStatus__c`
- **Data Type:** TEXT
- **Description:** Status of compliance statements acceptance.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HasAttachments

- **Field API Name:** `ssot__HasAttachments__c`
- **Data Type:** BOOLEAN
- **Description:** On submission indicates if the Provider Visit has attachments.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProviderVisit record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvitationEmailAddress

- **Field API Name:** `ssot__InvitationEmailAddress__c`
- **Data Type:** TEXT
- **Description:** Email address used to send invitation for the Remote Visit.

### InvitationEmailBouncedReasonText

- **Field API Name:** `ssot__InvitationEmailBouncedReasonText__c`
- **Data Type:** TEXT
- **Description:** Reason for the bounced email invitation for the Remote Visit.

### InvitationEmailStatus

- **Field API Name:** `ssot__InvitationEmailStatus__c`
- **Data Type:** TEXT
- **Description:** Shows the current status of the attendee's email invitation (, sent, accepted, declined, bounces) for the Remote Visit.

### IsAdhocProviderVisit

- **Field API Name:** `ssot__IsAdhocProviderVisit__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the provider visit was initiated spontaneously, without prior scheduling.

### IsBackdatedSbmtVldSkipped

- **Field API Name:** `ssot__IsBackdatedSbmtVldSkipped__c`
- **Data Type:** BOOLEAN
- **Description:** Specifies if the backdated validation is skipped on Provider Visit Submission.

### IsBackdatedSgnVldSkipped

- **Field API Name:** `ssot__IsBackdatedSgnVldSkipped__c`
- **Data Type:** BOOLEAN
- **Description:** Specifies if the backdated validation is skipped on Signature/Document Id.

### IsConfirmed

- **Field API Name:** `ssot__IsConfirmed__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a confirmation was received from the Provider for the scheduled date and time of the planned visit.

### IsOfflineModeSignature

- **Field API Name:** `ssot__IsOfflineModeSignature__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the Provider Visit is signed offline and online validation has not been applied to this visit.

### IsOfflineModeSubmit

- **Field API Name:** `ssot__IsOfflineModeSubmit__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that Provider Visit is submitted offline and online validation has not been applied to this visit.

### IsRecordOwner

- **Field API Name:** `ssot__IsRecordOwner__c`
- **Data Type:** BOOLEAN
- **Description:** Indicate if current user is the owner of the Provider Visit record.

### IsSignedAwayFrmAllowDstn

- **Field API Name:** `ssot__IsSignedAwayFrmAllowDstn__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that Provider Visit was submitted outside the allowed distance.

### IsSubmitAwayFrmAllowDstn

- **Field API Name:** `ssot__IsSubmitAwayFrmAllowDstn__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that Provider Visit was submitted outside the allowed distance.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OnSubmitGeolocationId

- **Field API Name:** `KQ_OnSubmitGeolocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OnSubmitGeolocationId

### KQ_ShippingAddressId

- **Field API Name:** `KQ_ShippingAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShippingAddressId

### KQ_VisitId

- **Field API Name:** `KQ_VisitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VisitId

### NextProviderVisitObjectiveText

- **Field API Name:** `ssot__NextProviderVisitObjectiveText__c`
- **Data Type:** TEXT
- **Description:** Next visit objective for the Provider to help the field user better prepare for the upcoming visit.

### NextPrvdVisitObjectiveType

- **Field API Name:** `ssot__NextPrvdVisitObjectiveType__c`
- **Data Type:** TEXT
- **Description:** Next visit objective type for the Provider to help the field user better prepare for the upcoming visit.

### OnSubmitGeolocationId

- **Field API Name:** `ssot__OnSubmitGeolocationId__c`
- **Data Type:** TEXT
- **Description:** GPS location captured upon the Provider Visit submission.

### PhysicalFormIdentifier

- **Field API Name:** `ssot__PhysicalFormIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier of the physical form signed instead of an electronic signature.

### PreProviderVisitNotesText

- **Field API Name:** `ssot__PreProviderVisitNotesText__c`
- **Data Type:** TEXT
- **Description:** The notes derived from the Next Provider Visit Objectives of the previous Provider Visit submitted on the Account by the user.

### ProvVisitDlvrSampleCount

- **Field API Name:** `ssot__ProvVisitDlvrSampleCount__c`
- **Data Type:** DOUBLE
- **Description:** The record count of delivered samples linked to the Provider Visit.

### ProvVisitMktItemCount

- **Field API Name:** `ssot__ProvVisitMktItemCount__c`
- **Data Type:** DOUBLE
- **Description:** The record count of marketing items linked to the Provider Visit.

### ProvVisitProdDtlCount

- **Field API Name:** `ssot__ProvVisitProdDtlCount__c`
- **Data Type:** DOUBLE
- **Description:** The record count of detailing products linked to the Provider Visit.

### ProvVisitReqSampleCount

- **Field API Name:** `ssot__ProvVisitReqSampleCount__c`
- **Data Type:** DOUBLE
- **Description:** The record count of requested samples linked to the Provider Visit.

### RemoteAttendanceStatus

- **Field API Name:** `ssot__RemoteAttendanceStatus__c`
- **Data Type:** TEXT
- **Description:** Whether an attendee joined the remote call or missed it, with possible statuses such as Attended or No Show.

### ShippingAddressId

- **Field API Name:** `ssot__ShippingAddressId__c`
- **Data Type:** TEXT
- **Description:** Shipping address of the requestsed samples for the Provider Visit.

### SubmitDelayReasonText

- **Field API Name:** `ssot__SubmitDelayReasonText__c`
- **Data Type:** TEXT
- **Description:** Reason for a delay in submitting the Provider Visit.

### SubmitDelayReasonType

- **Field API Name:** `ssot__SubmitDelayReasonType__c`
- **Data Type:** TEXT
- **Description:** Reason type for a delay in submitting the Provider Visit.

### SubmitGeolcMissingReasonType

- **Field API Name:** `ssot__SubmitGeolcMissingReasonType__c`
- **Data Type:** TEXT
- **Description:** Reason populated when GPS is not captured upon the Provider Visit submission.

### SubmitGeolocationTimestamp

- **Field API Name:** `ssot__SubmitGeolocationTimestamp__c`
- **Data Type:** DATETIME
- **Description:** Date and time when GPS is captured upon the Provider Visit submission.

### VisitId

- **Field API Name:** `ssot__VisitId__c`
- **Data Type:** TEXT
- **Description:** The associated parent Visit record.
