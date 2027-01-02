---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55e6f3af875fe4391f8f21860f28bf0132ce8a3a55f4fd095bbbfe66c21791d0
title: CareSiteIstgrSearchableFld
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-caresiteistgrsearchablefld.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-caresiteistgrsearchablefld.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 599192228bfeffdccb170ae19c5bf27fe50488bb9523cb76f4fa8d7669bb091d
products:
  - Life Sciences
---

# CareSiteIstgrSearchableFld

Represents information about the clinical trial investigator associated with a site. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActiveStudyCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The count of active research studies performed by the investigator for a specialty.

### AverageActualPtcpEnrlDrtn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The average actual number of days for enrollment of participants at the site.

### AverageOpdPatientCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The average count of the patients who visit the OPD at the healthcare facility.

### AvgActualPtcpEnrlCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The average number of participants who enrolled for the research study at the site.

### AvgClnclTrialAgreeDrtn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The average time taken to execute the clinical trial agreement.

### AvgInvtglProductReleaseDrtn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The average number of days between the start of the site activation process to the release of the investigational product at the site.

### AvgQualVstToInitVstDrtn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The average number of days between the site qualification visit and site initiation visit.

### AvgRgltyDocTrnarndDrtn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The average turnaround time for the preparation of the regulatory documents for Institutional Review Board (IRB) or the Ethics Committee (EC) submission.

### AvgSiteActvToFstPtcpDrtn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The average number of days between the site activation and the first participant visit to the site.

### AvgSiteActvToLastPtcpDrtn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The average number of days between the site activation and the last participant visit to the site.

### CompletedStudyCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The count of research studies completed by the investigator for a specialty.

### HealthcareFacilityCity

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The city where the healthcare facility is located.

### HealthcareFacilityClsfn

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The classification of the healthcare facility, such as Previous Partner, Key opinion Leader, and New Member.

### HealthcareFacilityCountry

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The country where the healthcare facility is located.

### HealthcareFacilityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The healthcare facility associated with the site investigator.

  This field is a relationship field.

- **Relationship Name**: HealthcareFacility
- **Refers To**: HealthcareFacility

### HealthcareFacilityName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the healthcare facility associated with the site investigator.

### HealthcareFacilitySpecialty

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The healthcare specialty associated with the healthcare facility.

### HealthcareFacilityState

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The state where the healthcare facility is located.

### HealthcareFacilityType

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of the healthcare facility associated with the site investigator, such as Government.

### HlthcrFacilRsrchStudyExprc

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The total years of experience of the healthcare facility in conducting research studies.

### InvestigatorClassification

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The classification of the investigator, such as Previous Partner, Key Opinion Leader, and New Member.

### InvestigatorId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The investigator who conducts the research study at the healthcare facility.

  This field is a relationship field.

- **Relationship Name**: Investigator
- **Refers To**: HealthcareProvider

### InvestigatorName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the investigator who conducts the research study at the healthcare facility.

### InvestigatorTherapeuticArea

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The therapeutic areas that an investigator specializes in, for example, Oncology and Cardiology.

### InvestigatorType

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of the investigator who conducts the research study at the healthcare facility, such as Investigator or Sub investigator.

### InvtglProdtDestructionCpbl

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The type of investigational product disposal capability.

### InvtglProdtPreparationCpbl

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Specifies the list of handling equipment available at the facility for the investigational product.

### InvtglProductStorageCpbl

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The features of the investigational product storage available at the healthcare facility.

### IsAfflWithSiteMgmtOrg

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the healthcare facility is affiliated to a site management organization (`true`) or not (`false`).
- **Default value**: `false`

### IsHealthcareFacilAcrdtAvl

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the healthcare facility is accredited to a healthcare accreditation body (`true`) or not (`false`).
- **Default value**: `false`

### IsIstgrLicenseAvailable

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the investigator has a license to conduct clinical trials (`true`) or not (`false`).
- **Default value**: `false`

### IsIstgrPublicationAvailable

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the investigator has published articles related to the research study (`true`) or not (`false`).
- **Default value**: `false`

### IsSatelliteSiteAssociated

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether satellite sites are associated with the healthcare facility (`true`) or not (`false`).
- **Default value**: `false`

### LaboratoryCapability

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The imaging and the non-imaging laboratory capabilities in the healthcare facility, such as X-ray and blood tests.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the care site investigator searchable field.

### OverallFacilityScore

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The overall score for the healthcare facility based on criteria such as facility experience and licenses.

### OverallInvestigatorScore

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The overall score of the investigator based on criteria, such as experience and licenses.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The owner of the care site investigator searchable field record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### PatientAgeRange

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The age range of the patients at the healthcare facility.

### SuppInvtglProductType

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The type of investigational product supported at the healthcare facility.

### SupportedStudyPhase

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The phases of the research study that are supported at the healthcare facility.

### SupportedStudyType

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The type of research study supported at the healthcare facility.

