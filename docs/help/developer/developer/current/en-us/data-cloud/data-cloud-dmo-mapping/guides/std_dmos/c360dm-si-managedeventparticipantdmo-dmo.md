---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c13e3f8d84361dc4fefcecccbc765e244bce27d614ea7031b62ce7b909a9d346
title: Mng Event Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-managedeventparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c05bb88f259a22dbfa42797dbf493a13782e112217c39bd202de4ac863fb6338
products:
  - Data 360
---
# Mng Event Participant DMO

Represents a participant of a managed event.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MngEventParticipant_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ManagedEventId** has a FOREIGNKEY relationship with the [Managed Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Prospect DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-prospectdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Party Profile DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyprofiledmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Expert DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-expertdmo-dmo.md) `Id` field.
- **EventMgmtPtcpTypeRoleMapId** has a FOREIGNKEY relationship with the [Event Mgmt Participant Type Role Map DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmgmtparticipanttyperolemapdmo-dmo.md) `Id` field.
- **InvitedById** has a FOREIGNKEY relationship with the [Mng Event Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventparticipantdmo-dmo.md) `Id` field.
- **InvitedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **InvitedById** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **InvitedById** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **InviterTerritoryId** has a FOREIGNKEY relationship with the [Sales Territory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesterritorydmo-dmo.md) `Id` field.
- **PrimaryHealthcareProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **ManagedEventCapacityRsvId** has a FOREIGNKEY relationship with the [Mng Event Capacity Rsv DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventcapacityrsvdmo-dmo.md) `Id` field.
- **EventMgmtParticipantTypeId** has a FOREIGNKEY relationship with the [Event Management Participant Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmanagementparticipanttypedmo-dmo.md) `Id` field.
- **EventMgmtParticipantRoleId** has a FOREIGNKEY relationship with the [Event Mgmt Participant Role DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmgmtparticipantroledmo-dmo.md) `Id` field.


## Fields

- [AttendanceConsentDateTime](#attendanceconsentdatetime)
- [AttendanceConsentIndicator](#attendanceconsentindicator)
- [AttendanceModeName](#attendancemodename)
- [AttendanceStatus](#attendancestatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentText](#commenttext)
- [CurrentInvitationCount](#currentinvitationcount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiscrepancyReasonText](#discrepancyreasontext)
- [DoesRequireMeal](#doesrequiremeal)
- [EventMgmtParticipantRoleId](#eventmgmtparticipantroleid)
- [EventMgmtParticipantTypeId](#eventmgmtparticipanttypeid)
- [EventMgmtPtcpTypeRoleMapId](#eventmgmtptcptyperolemapid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvitationConsentDateTime](#invitationconsentdatetime)
- [InvitationConsentIndicator](#invitationconsentindicator)
- [InvitationQuotaCount](#invitationquotacount)
- [InvitationSentDateTime](#invitationsentdatetime)
- [InvitationSentStatus](#invitationsentstatus)
- [InvitedById](#invitedbyid)
- [InvitedByObject](#invitedbyobject)
- [InviterTerritoryId](#inviterterritoryid)
- [InvtCntDiscrepancyReasonText](#invtcntdiscrepancyreasontext)
- [IsCapacityExempt](#iscapacityexempt)
- [IsCurrentUser](#iscurrentuser)
- [IsInvitationSent](#isinvitationsent)
- [KQ_EventMgmtParticipantRoleId](#kq_eventmgmtparticipantroleid)
- [KQ_EventMgmtParticipantTypeId](#kq_eventmgmtparticipanttypeid)
- [KQ_EventMgmtPtcpTypeRoleMapId](#kq_eventmgmtptcptyperolemapid)
- [KQ_Id](#kq_id)
- [KQ_InvitedById](#kq_invitedbyid)
- [KQ_InviterTerritoryId](#kq_inviterterritoryid)
- [KQ_ManagedEventCapacityRsvId](#kq_managedeventcapacityrsvid)
- [KQ_ManagedEventId](#kq_managedeventid)
- [KQ_ParticipantId](#kq_participantid)
- [KQ_PrimaryHealthcareProviderId](#kq_primaryhealthcareproviderid)
- [ManagedEventCapacityRsvId](#managedeventcapacityrsvid)
- [ManagedEventId](#managedeventid)
- [MealType](#mealtype)
- [ParticipantId](#participantid)
- [ParticipantObject](#participantobject)
- [ParticipantPartyRecileStatus](#participantpartyrecilestatus)
- [ParticipantResponseText](#participantresponsetext)
- [PrimaryHealthcareProviderId](#primaryhealthcareproviderid)
- [RegistrationDateTime](#registrationdatetime)
- [RegistrationStatus](#registrationstatus)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemName](#sourcesystemname)
- [WaitlistAdjustmentDateTime](#waitlistadjustmentdatetime)
- [WaitlistPositionNumber](#waitlistpositionnumber)

### AttendanceConsentDateTime

- **Field API Name:** `AttendanceConsentDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the managed event participant has consented to attend the managed event.

### AttendanceConsentIndicator

- **Field API Name:** `AttendanceConsentIndicator__c`
- **Data Type:** TEXT
- **Description:** Specifies whether the managed event participant has consented to attend the managed event and includes details of the mode used to provide consent.

### AttendanceModeName

- **Field API Name:** `AttendanceModeName__c`
- **Data Type:** TEXT
- **Description:** Specifies the mode in which the participant has attended the managed event.

### AttendanceStatus

- **Field API Name:** `AttendanceStatus__c`
- **Data Type:** TEXT
- **Description:** Specifies the attendance status of the participant for the managed event.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentText

- **Field API Name:** `CommentText__c`
- **Data Type:** TEXT
- **Description:** The notes that are attached to the managed event participant.

### CurrentInvitationCount

- **Field API Name:** `CurrentInvitationCount__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the number of invitations the managed event participant has sent till date.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiscrepancyReasonText

- **Field API Name:** `DiscrepancyReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason for discrepancy identified during system validations.

### DoesRequireMeal

- **Field API Name:** `DoesRequireMeal__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the managed event participant requires to be served a meal at the managed event.

### EventMgmtParticipantRoleId

- **Field API Name:** `EventMgmtParticipantRoleId__c`
- **Data Type:** TEXT
- **Description:** Derived from EventMgmtPtcpTypeRoleMap: the event management participant role for this participant.

### EventMgmtParticipantTypeId

- **Field API Name:** `EventMgmtParticipantTypeId__c`
- **Data Type:** TEXT
- **Description:** Derived from EventMgmtPtcpTypeRoleMap: the event management participant type for this participant.

### EventMgmtPtcpTypeRoleMapId

- **Field API Name:** `EventMgmtPtcpTypeRoleMapId__c`
- **Data Type:** TEXT
- **Description:** The participant type and role mapping row that defines the allowed EventMgmt participant type and role for this participant.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The ID of the managed event participant.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvitationConsentDateTime

- **Field API Name:** `InvitationConsentDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the managed event participant has consented to the managed event invitation.

### InvitationConsentIndicator

- **Field API Name:** `InvitationConsentIndicator__c`
- **Data Type:** TEXT
- **Description:** Specifies whether the managed event participant has consented to the invitation for the managed event, and includes details of the mode used to provide consent.

### InvitationQuotaCount

- **Field API Name:** `InvitationQuotaCount__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the number of invitations the managed event participant can send.

### InvitationSentDateTime

- **Field API Name:** `InvitationSentDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when managed event invitation was sent to the participant.

### InvitationSentStatus

- **Field API Name:** `InvitationSentStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the invitation that is sent to the participants.

### InvitedById

- **Field API Name:** `InvitedById__c`
- **Data Type:** TEXT
- **Description:** The person who has invited the participant to the managed event.

### InvitedByObject

- **Field API Name:** `InvitedByObject__c`
- **Data Type:** TEXT
- **Description:** The object name for the Invited By.

### InviterTerritoryId

- **Field API Name:** `InviterTerritoryId__c`
- **Data Type:** TEXT
- **Description:** The active territory of the colleague who added this attendee to the managed event.

### InvtCntDiscrepancyReasonText

- **Field API Name:** `InvtCntDiscrepancyReasonText__c`
- **Data Type:** TEXT
- **Description:** Specifies the reason due which there is a mismatch between the invitation quota and the current invitation count.

### IsCapacityExempt

- **Field API Name:** `IsCapacityExempt__c`
- **Data Type:** BOOLEAN
- **Description:** When true, platform skips all counter increments and capacity evaluation for this participant. They always land as Registered regardless of CurrentRegistrationCount. Use for speakers, staff, organisers and other non-attendee roles.

### IsCurrentUser

- **Field API Name:** `IsCurrentUser__c`
- **Data Type:** BOOLEAN
- **Description:** Specifies whether the managed event participant is the primary owner of the managed event.

### IsInvitationSent

- **Field API Name:** `IsInvitationSent__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the managed event participant has been sent the invitation to the managed event.

### KQ_EventMgmtParticipantRoleId

- **Field API Name:** `KQ_EventMgmtParticipantRoleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EventMgmtParticipantRoleId

### KQ_EventMgmtParticipantTypeId

- **Field API Name:** `KQ_EventMgmtParticipantTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EventMgmtParticipantTypeId

### KQ_EventMgmtPtcpTypeRoleMapId

- **Field API Name:** `KQ_EventMgmtPtcpTypeRoleMapId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EventMgmtPtcpTypeRoleMapId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InvitedById

- **Field API Name:** `KQ_InvitedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InvitedById

### KQ_InviterTerritoryId

- **Field API Name:** `KQ_InviterTerritoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InviterTerritoryId

### KQ_ManagedEventCapacityRsvId

- **Field API Name:** `KQ_ManagedEventCapacityRsvId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagedEventCapacityRsvId

### KQ_ManagedEventId

- **Field API Name:** `KQ_ManagedEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagedEventId

### KQ_ParticipantId

- **Field API Name:** `KQ_ParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantId

### KQ_PrimaryHealthcareProviderId

- **Field API Name:** `KQ_PrimaryHealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryHealthcareProviderId

### ManagedEventCapacityRsvId

- **Field API Name:** `ManagedEventCapacityRsvId__c`
- **Data Type:** TEXT
- **Description:** Optional capacity reservation this participant registered against. Null for general capacity.

### ManagedEventId

- **Field API Name:** `ManagedEventId__c`
- **Data Type:** TEXT
- **Description:** The managed event that the participant has been invited to.

### MealType

- **Field API Name:** `MealType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of meal provided to the managed event participant at the managed event.

### ParticipantId

- **Field API Name:** `ParticipantId__c`
- **Data Type:** TEXT
- **Description:** The participant who has been invited to the managed event.

### ParticipantObject

- **Field API Name:** `ParticipantObject__c`
- **Data Type:** TEXT
- **Description:** The object name for the Participant.

### ParticipantPartyRecileStatus

- **Field API Name:** `ParticipantPartyRecileStatus__c`
- **Data Type:** TEXT
- **Description:** Specifies whether the managed event participant has been associated with a healthcare provider.

### ParticipantResponseText

- **Field API Name:** `ParticipantResponseText__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of the invitation that's sent to the managed event participant.

### PrimaryHealthcareProviderId

- **Field API Name:** `PrimaryHealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** The primary healthcare provider associated with the account of the managed event participant.

### RegistrationDateTime

- **Field API Name:** `RegistrationDateTime__c`
- **Data Type:** DATETIME
- **Description:** Timestamp of record creation, whether Registered or Waitlisted. Immutable after creation.

### RegistrationStatus

- **Field API Name:** `RegistrationStatus__c`
- **Data Type:** TEXT
- **Description:** Full lifecycle status of the event registration.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the record in the external system.

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the external system that generated the record.

### WaitlistAdjustmentDateTime

- **Field API Name:** `WaitlistAdjustmentDateTime__c`
- **Data Type:** DATETIME
- **Description:** Timestamp when platform moved this participant from Waitlisted to Registered. Null if registered directly.

### WaitlistPositionNumber

- **Field API Name:** `WaitlistPositionNumber__c`
- **Data Type:** DOUBLE
- **Description:** Queue position when RegistrationStatus is Waitlisted. Null otherwise.
