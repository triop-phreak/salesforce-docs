---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab5589f352a393e97fd6f2e5f8487f4f35473f2ccf509b9cdd8dd028264cee7b
title: CareProgramSite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-careprogramsite.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramsite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa563e62056fe6fe40e2f0387b1f92217da968a83501a33482103e327c463407
products:
  - Life Sciences
---

# CareProgramSite

Represents the details about the care program site. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActlFirstPtcpEnrlDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The actual date when the first participant was enrolled in the study at the site. This field is available in API version 64.0 and later when Site Management is enabled.

### ActlFstPtcpFstVstDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The actual date when the first enrolled participant at the site had their initial study visit, as specified in the study protocol. This field is available in API version 64.0 and later when Site Management is enabled.

### ActlFstPtcpLastVstDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The actual date when the first enrolled participant at the site completed their final scheduled study visit, as outlined in the study protocol. This field is available in API version 64.0 and later when Site Management is enabled.

### ActlLastPtcpEnrlDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The actual date when the last participant was enrolled in the study at the site. This field is available in API version 64.0 and later when Site Management is enabled.

### ActualPtcpEnrollmentCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The actual number of participants that are enrolled for the research study at the site. This field is available in API version 62.0 and later when Site Management is enabled.

### ActualPtcpEnrollmentDrtn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The actual number of days spent enrolling participants at the site. This field is available in API version 62.0 and later when Site Management is enabled.

### ActualPtcpEnrollmentRate

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The actual rate of participant enrollment at the site. This field is available in API version 64.0 and later when Site Management is enabled.

### ActlLastPtcpFstVstDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The actual date when the last enrolled participant at the site had their initial study visit, as defined by the study protocol. This field is available in API version 64.0 and later when Site Management is enabled.

### ActlLastPtcpLastVstDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The actual date when the last enrolled participant at the site completed their final scheduled study visit, as outlined in the study protocol. This field is available in API version 64.0 and later when Site Management is enabled.

### CareProgramId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The care program associated with the research study that's conducted at the specified site.

  This field is a relationship field.

- **Relationship Name**: CareProgram
- **Refers To**: CareProgram

### ClnclTrialAgreeSignedDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the clinical trial agreement for the site was signed. This field is available in API version 64.0 and later when Site Management is enabled.

### ClnclTrialAgreeTrnarndDrtn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The time taken to execute the clinical trial agreement. This field is available in API version 62.0 and later when Site Management is enabled.

### ForcstFirstPtcpEnrlDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The projected date when the first participant enrolls in the study at the site. This field is available in API version 64.0 and later when Site Management is enabled.

### ForcstFstPtcpFstVstDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The projected date when the first enrolled participant at the site has their initial study visit, such as a screening or a baseline visit. This field is available in API version 64.0 and later when Site Management is enabled.

### ForcstFstPtcpLastVstDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The initially projected date when the first enrolled participant at the site completes their final scheduled study visit, as defined in the study protocol. This field is available in API version 64.0 and later when Site Management is enabled.

### ForcstLastPtcpEnrlDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The projected date when the final participant enrolls in the study at the site. This field is available in API version 64.0 and later when Site Management is enabled.

### ForcstLastPtcpFstVstDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The projected date when the last enrolled participant at the site has their initial study visit, as defined by the study protocol. This field is available in API version 64.0 and later when Site Management is enabled.

### ForcstLastPtcpLastVstDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The initially projected date when the last enrolled participant at the site completes their final scheduled study visit, as outlined in the study protocol. This field is available in API version 64.0 and later when Site Management is enabled.

### HealthCareFacilityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The health care facility associated with the care program site.

  This field is a relationship field.

- **Relationship Name**: HealthCareFacility
- **Refers To**: HealthcareFacility

### InvestigatorId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The investigator who is responsible for conducting the research study at the healthcare facility. This field is available in API version 63.0 and later when Site Management is enabled.

  This field is a relationship field.

- **Relationship Name**: Investigator
- **Refers To**: HealthcareProvider

### InvtglProductReleaseDrtn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of days between the start of the site activation process to the release of the investigational product at the site. This field is available in API version 62.0 and later when Site Management is enabled.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### LocationId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The location associated with the care program site.

  This field is a relationship field.

- **Relationship Name**: Location
- **Refers To**: Location

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the care program site.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the object assigned to the territory.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### PlannedPtcpEnrollmentRate

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The planned rate of participant enrollment, based on the estimates by the investigator at the site.

### PredictedPtcpEnrollmentRate

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The predicted rate of participant enrollment at the site.

### ProjectedPtcpEnrlCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of participants that are expected to enroll for the research study at the site. This field is available in API version 62.0 and later when Site Management is enabled.

### ProjectedPtcpEnrlDrtn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The projected number of days to enroll participants at the site. This field is available in API version 62.0 and later when Site Management is enabled.

### ProtocolDeviationCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of protocol deviations reported during the research study at the site. This field is available in API version 62.0 and later when Site Management is enabled.

### QualVstToInitVstDrtn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of days between the site qualification visit and site initiation visit. This field is available in API version 62.0 and later when Site Management is enabled.

### RandomizedParticipantCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of participants randomly assigned to different study groups at the site. This field is available in API version 62.0 and later when Site Management is enabled.

### RegulatoryDocTurnaroundDrtn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The turnaround time for the preparation of the regulatory documents for IRB or the ethics committee submission. This field is available in API version 62.0 and later when Site Management is enabled.

### ResearchStudyId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The research study associated with the care program site.

  This field is a relationship field.

- **Relationship Name**: ResearchStudy
- **Refers To**: ResearchStudy

### RsrchStudyCmplPtcpCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of participants who completed the research study at the site. This field is available in API version 62.0 and later when Site Management is enabled.

### ScreenedParticipantCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of participants screened for the research study at the site. This field is available in API version 62.0 and later when Site Management is enabled.

### SeriousAdverseEventCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of serious adverse events reported during the research study at the site. This field is available in API version 62.0 and later when Site Management is enabled.

### SiteAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account which represents the healthcare facility for the care program site. This field is available in API version 69.0 and later.

  This field is a relationship field.

- **Relationship Name**: SiteAccount
- **Refers To**: Account

### SiteActivatedDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the site was activated for the research study. This field is available in API version 64.0 and later when Site Management is enabled.

### SiteClosedOutDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the site was closed out for the research study. This field is available in API version 64.0 and later when Site Management is enabled.

### SiteIdentifiedDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the site was identified for the feasibility for conducting research study. This field is available in API version 64.0 and later when Site Management is enabled.

### SiteActvToFirstPtcpDrtn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of days between the site activation and the first participant visit to the site. This field is available in API version 62.0 and later when Site Management is enabled.

### SiteActvToLastPtcpDrtn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of days between the site activation and the last participant visit to the site. This field is available in API version 62.0 and later when Site Management is enabled.

### SponsorRepresentativeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The representative of the sponsor for the site during the research study. This field is available in API version 62.0 and later when Site Management is enabled.

  This field is a relationship field.

- **Relationship Name**: SponsorRepresentative
- **Refers To**: Contact

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The status of the care program site.
- **Possible values**:

  - `Inactive`
  - `Recruitment Closed`
  - `Recruitment Ongoing`
  - `Trial Completed`
  - `Trial Ongoing`
  - `Trial Upcoming`

### TeamId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The team associated with the care program site.

  This field is a relationship field.

- **Relationship Name**: Team
- **Refers To**: Team

### UnitOfMeasureId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unit of measure for selected duration. This field is available in API version 62.0 and later when Site Management is enabled.

  This field is a relationship field.

- **Relationship Name**: UnitOfMeasure
- **Refers To**: UnitOfMeasure

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareProgramSiteOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [CareProgramSiteShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
