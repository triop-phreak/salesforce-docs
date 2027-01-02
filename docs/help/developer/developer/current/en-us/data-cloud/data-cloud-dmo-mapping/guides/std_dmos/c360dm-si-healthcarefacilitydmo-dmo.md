---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eeedee8ba87d3e0c1f9ba580047c66f4cd6f7b42f3ba98e3a2813c7b9864f31e
title: Healthcare Facility DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcarefacilitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e55fb6a622560d98b97a0a00a26a0c162f2aff035a1da6fcc69026ecea39db4
products:
  - Data 360
---
# Healthcare Facility DMO

## Object Properties

**Object API Name:** `ssot__HealthcareFacility__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **HealthcareFacilityTypeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **UnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **HealthcareProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **ParentHealthcareFacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AreResearchStudiesConducted](#areresearchstudiesconducted)
- [AvailabilityExceptionsText](#availabilityexceptionstext)
- [AverageActualPtcpEnrlDrtnNumber](#averageactualptcpenrldrtnnumber)
- [AverageClinicalTrialAgreementDrtnNumber](#averageclinicaltrialagreementdrtnnumber)
- [AverageOpdPatientCount](#averageopdpatientcount)
- [AvgActualParticipantEnrollmentRate](#avgactualparticipantenrollmentrate)
- [AvgActualPtcpEnrlCount](#avgactualptcpenrlcount)
- [AvgInvtglProductReleaseDrtnNumber](#avginvtglproductreleasedrtnnumber)
- [AvgProjectedPtcpEnrlCount](#avgprojectedptcpenrlcount)
- [AvgProjectedPtcpEnrlDrtnNumber](#avgprojectedptcpenrldrtnnumber)
- [AvgQualVstToInitVstDrtnNumber](#avgqualvsttoinitvstdrtnnumber)
- [AvgRegltyDocTrnarndDrtnNumber](#avgregltydoctrnarnddrtnnumber)
- [AvgRsrchEthicalReviewDrtnNumber](#avgrsrchethicalreviewdrtnnumber)
- [AvgSiteActvToFstPtcpDrtnNumber](#avgsiteactvtofstptcpdrtnnumber)
- [AvgSiteActvToLastPtcpDrtnNumber](#avgsiteactvtolastptcpdrtnnumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalTrialAgreementType](#clinicaltrialagreementtype)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveStartDate](#effectivestartdate)
- [HealthcareFacilityCategory](#healthcarefacilitycategory)
- [HealthcareFacilityClassification](#healthcarefacilityclassification)
- [HealthcareFacilityStatusName](#healthcarefacilitystatusname)
- [HealthcareFacilityTypeId](#healthcarefacilitytypeid)
- [HealthcareProviderId](#healthcareproviderid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvestigationalProdtDisposalCpbl](#investigationalprodtdisposalcpbl)
- [InvestigationalProdtPreparationCpbl](#investigationalprodtpreparationcpbl)
- [InvestigationalProdtStorageCapability](#investigationalprodtstoragecapability)
- [InvestigationalProductType](#investigationalproducttype)
- [IsAfflWithSiteMgmtOrg](#isafflwithsitemgmtorg)
- [IsAlwaysOpen](#isalwaysopen)
- [IsDedicatedResearchStudyRoomAvailable](#isdedicatedresearchstudyroomavailable)
- [IsDedicatedRsrchStdyMonitorRoomAvailable](#isdedicatedrsrchstdymonitorroomavailable)
- [IsGoodClnclPracTrnPrvd](#isgoodclnclpractrnprvd)
- [IsHandicapAccessible](#ishandicapaccessible)
- [IsPharmacogenomicSpecimenCollectionAvl](#ispharmacogenomicspecimencollectionavl)
- [IsPkpdSpecimenCollectionStorageAvailable](#ispkpdspecimencollectionstorageavailable)
- [IsPrimaryLocation](#isprimarylocation)
- [IsRearsrchStudyMaterialStoreAvailable](#isrearsrchstudymaterialstoreavailable)
- [IsReasearchEthicalReviewSbmsSupp](#isreasearchethicalreviewsbmssupp)
- [IsSatelliteSite](#issatellitesite)
- [IsTrainingProvided](#istrainingprovided)
- [IsUrgentCare](#isurgentcare)
- [IsWalkInAllowed](#iswalkinallowed)
- [KQ_AccountId](#kq_accountid)
- [KQ_HealthcareFacilityTypeId](#kq_healthcarefacilitytypeid)
- [KQ_HealthcareProviderId](#kq_healthcareproviderid)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [KQ_ParentHealthcareFacilityId](#kq_parenthealthcarefacilityid)
- [KQ_UnitOfMeasureId](#kq_unitofmeasureid)
- [LicensedBedCount](#licensedbedcount)
- [LocationId](#locationid)
- [Name](#name)
- [OperationalStatusName](#operationalstatusname)
- [ParentHealthcareFacilityId](#parenthealthcarefacilityid)
- [PatientAgeRange](#patientagerange)
- [RegulatoryViolationCount](#regulatoryviolationcount)
- [ResearchEthicalReviewCommitteeType](#researchethicalreviewcommitteetype)
- [ResearchStudyMethod](#researchstudymethod)
- [ResearchStudyStartYear](#researchstudystartyear)
- [ServiceTypeName](#servicetypename)
- [SupportedResearchStudyPhase](#supportedresearchstudyphase)
- [SupportedResearchStudyType](#supportedresearchstudytype)
- [UnitOfMeasureId](#unitofmeasureid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Account that's  the Provider organization.

### AreResearchStudiesConducted

- **Field API Name:** `ssot__AreResearchStudiesConducted__c`
- **Data Type:** BOOLEAN
- **Description:** Whether research studies are conducted in the healthcare facility (true) or not (false).

### AvailabilityExceptionsText

- **Field API Name:** `ssot__AvailabilityExceptionsText__c`
- **Data Type:** TEXT
- **Description:** The times when the facility is not available. Only non-standard time-offs are recorded in this field.

### AverageActualPtcpEnrlDrtnNumber

- **Field API Name:** `ssot__AverageActualPtcpEnrlDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The average actual number of days spent enrolling participants at the site.

### AverageClinicalTrialAgreementDrtnNumber

- **Field API Name:** `ssot__AverageClinicalTrialAgreementDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The average time taken to execute the clinical trial agreement.

### AverageOpdPatientCount

- **Field API Name:** `ssot__AverageOpdPatientCount__c`
- **Data Type:** DOUBLE
- **Description:** The average count of the patients that visit the OPD at the healthcare facility.

### AvgActualParticipantEnrollmentRate

- **Field API Name:** `ssot__AvgActualParticipantEnrollmentRate__c`
- **Data Type:** DOUBLE
- **Description:** Average Enrollment Rate across all Studies, Actual Enrollment rate per research study is available at Care Program Site level.

### AvgActualPtcpEnrlCount

- **Field API Name:** `ssot__AvgActualPtcpEnrlCount__c`
- **Data Type:** DOUBLE
- **Description:** The average actual number of participants that are enrolled for the research study at the site.

### AvgInvtglProductReleaseDrtnNumber

- **Field API Name:** `ssot__AvgInvtglProductReleaseDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The average number of days between the start of the site activation process to the release of the investigational product at the site.

### AvgProjectedPtcpEnrlCount

- **Field API Name:** `ssot__AvgProjectedPtcpEnrlCount__c`
- **Data Type:** DOUBLE
- **Description:** The average number of participants that are expected to enroll for the research study at the site.

### AvgProjectedPtcpEnrlDrtnNumber

- **Field API Name:** `ssot__AvgProjectedPtcpEnrlDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The average projected number of days to enroll participants at the site.

### AvgQualVstToInitVstDrtnNumber

- **Field API Name:** `ssot__AvgQualVstToInitVstDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The average number of days between the site qualification visit and site initiation visit.

### AvgRegltyDocTrnarndDrtnNumber

- **Field API Name:** `ssot__AvgRegltyDocTrnarndDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The average turnaround time for the preparation of the regulatory documents for Institutional Review Board (IRB) or the Ethics Committee (EC) submission.

### AvgRsrchEthicalReviewDrtnNumber

- **Field API Name:** `ssot__AvgRsrchEthicalReviewDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The average duration required for an approval for the clinical trial at the heathcare facility from the Institutional Review Board (IRB) or Ethics Committee (EC).

### AvgSiteActvToFstPtcpDrtnNumber

- **Field API Name:** `ssot__AvgSiteActvToFstPtcpDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The average number of days between the site activation and the first participant visit to the site.

### AvgSiteActvToLastPtcpDrtnNumber

- **Field API Name:** `ssot__AvgSiteActvToLastPtcpDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The average number of days between the site activation and the last participant visit to the site.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalTrialAgreementType

- **Field API Name:** `ssot__ClinicalTrialAgreementType__c`
- **Data Type:** TEXT
- **Description:** The type of clinical trial agreement that can be done with the healthcare facility.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** System from which the record was sourced.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Healthcare Facility.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Start of the of Location.

### HealthcareFacilityCategory

- **Field API Name:** `ssot__HealthcareFacilityCategory__c`
- **Data Type:** TEXT
- **Description:** The type of the facility in terms of its physical structure. Possible values are: Building Facility House ICU Ward.

### HealthcareFacilityClassification

- **Field API Name:** `ssot__HealthcareFacilityClassification__c`
- **Data Type:** TEXT
- **Description:** The classification of the healthcare facility, such as Previous Partner, Key Opinion Leader, and Novice Member.

### HealthcareFacilityStatusName

- **Field API Name:** `ssot__HealthcareFacilityStatusName__c`
- **Data Type:** TEXT
- **Description:** Status of the Healthcare location. For example, active | suspended | inactive.

### HealthcareFacilityTypeId

- **Field API Name:** `ssot__HealthcareFacilityTypeId__c`
- **Data Type:** TEXT
- **Description:** Reference to of Healthcare location Type  that contains types such as Emergercy, Urgent Care, Out patient.

### HealthcareProviderId

- **Field API Name:** `ssot__HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** The healthcare provider associated with the facility.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HealthcareFacility record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvestigationalProdtDisposalCpbl

- **Field API Name:** `ssot__InvestigationalProdtDisposalCpbl__c`
- **Data Type:** TEXT
- **Description:** The type of Investigational Product disposal capability.

### InvestigationalProdtPreparationCpbl

- **Field API Name:** `ssot__InvestigationalProdtPreparationCpbl__c`
- **Data Type:** TEXT
- **Description:** The list of  handling equipment available at the facility for the investigational product.

### InvestigationalProdtStorageCapability

- **Field API Name:** `ssot__InvestigationalProdtStorageCapability__c`
- **Data Type:** TEXT
- **Description:** The features of the investigational product store available at the healthcare facility.

### InvestigationalProductType

- **Field API Name:** `ssot__InvestigationalProductType__c`
- **Data Type:** TEXT
- **Description:** The type of investigational product available at the healthcare facility.

### IsAfflWithSiteMgmtOrg

- **Field API Name:** `ssot__IsAfflWithSiteMgmtOrg__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the healthcare facility is affiliated to the site management organization.

### IsAlwaysOpen

- **Field API Name:** `ssot__IsAlwaysOpen__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the facility is open during all hours.

### IsDedicatedResearchStudyRoomAvailable

- **Field API Name:** `ssot__IsDedicatedResearchStudyRoomAvailable__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a dedicated room is available at the healthcare facility to conduct the research study.

### IsDedicatedRsrchStdyMonitorRoomAvailable

- **Field API Name:** `ssot__IsDedicatedRsrchStdyMonitorRoomAvailable__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a dedicated room is available at the healthcare facility to monitor the research study.

### IsGoodClnclPracTrnPrvd

- **Field API Name:** `ssot__IsGoodClnclPracTrnPrvd__c`
- **Data Type:** BOOLEAN
- **Description:** Whether good clinical practice training is provided at the healthcare facility.

### IsHandicapAccessible

- **Field API Name:** `ssot__IsHandicapAccessible__c`
- **Data Type:** BOOLEAN
- **Description:** If the Healthcare Location accessible for handicap.

### IsPharmacogenomicSpecimenCollectionAvl

- **Field API Name:** `ssot__IsPharmacogenomicSpecimenCollectionAvl__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the pharmacogenoic specimen collection is available at the healthcare facility.

### IsPkpdSpecimenCollectionStorageAvailable

- **Field API Name:** `ssot__IsPkpdSpecimenCollectionStorageAvailable__c`
- **Data Type:** BOOLEAN
- **Description:** Whether PKPD specimen collection and storage is available at the healthcare facility.

### IsPrimaryLocation

- **Field API Name:** `ssot__IsPrimaryLocation__c`
- **Data Type:** BOOLEAN
- **Description:** If the Healthcare Location is the primary location of the Helthcare Provider Organization.

### IsRearsrchStudyMaterialStoreAvailable

- **Field API Name:** `ssot__IsRearsrchStudyMaterialStoreAvailable__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a store is available at the healthcare facility to keep the research study materials, such as laboratory kits.

### IsReasearchEthicalReviewSbmsSupp

- **Field API Name:** `ssot__IsReasearchEthicalReviewSbmsSupp__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the facility supports the regulatory document submission to the Institutional Review Board (IRB) or Ethics Committee (EC).

### IsSatelliteSite

- **Field API Name:** `ssot__IsSatelliteSite__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the healthcare facility is a satellite site of another healthcare facility (true) or not (false).

### IsTrainingProvided

- **Field API Name:** `ssot__IsTrainingProvided__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a training is provided to the research staff at the healthcare facility.

### IsUrgentCare

- **Field API Name:** `ssot__IsUrgentCare__c`
- **Data Type:** BOOLEAN
- **Description:** If the Healthcare Location is an Urgent Care facility.

### IsWalkInAllowed

- **Field API Name:** `ssot__IsWalkInAllowed__c`
- **Data Type:** BOOLEAN
- **Description:** If the Healthcare Location has walk in allowed option.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_HealthcareFacilityTypeId

- **Field API Name:** `KQ_HealthcareFacilityTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareFacilityTypeId

### KQ_HealthcareProviderId

- **Field API Name:** `KQ_HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareProviderId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_ParentHealthcareFacilityId

- **Field API Name:** `KQ_ParentHealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentHealthcareFacilityId

### KQ_UnitOfMeasureId

- **Field API Name:** `KQ_UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UnitOfMeasureId

### LicensedBedCount

- **Field API Name:** `ssot__LicensedBedCount__c`
- **Data Type:** DOUBLE
- **Description:** Total number of licensed bed count.

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Location the Healtcare Facility is an extension of. For example, may be at a certain ship, building or areana.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Short name of the healthcare location.

### OperationalStatusName

- **Field API Name:** `ssot__OperationalStatusName__c`
- **Data Type:** TEXT
- **Description:** The operational status of the location (typically only for a bed/room).

### ParentHealthcareFacilityId

- **Field API Name:** `ssot__ParentHealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** The parent facility that the facility is a part of.

### PatientAgeRange

- **Field API Name:** `ssot__PatientAgeRange__c`
- **Data Type:** TEXT
- **Description:** The age range of the patients at the healthcare facility.

### RegulatoryViolationCount

- **Field API Name:** `ssot__RegulatoryViolationCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of regulatory violations reported during the research study at the site.

### ResearchEthicalReviewCommitteeType

- **Field API Name:** `ssot__ResearchEthicalReviewCommitteeType__c`
- **Data Type:** TEXT
- **Description:** The type of the Institutional Review Board (IRB) or Ethics Committee (EC).

### ResearchStudyMethod

- **Field API Name:** `ssot__ResearchStudyMethod__c`
- **Data Type:** TEXT
- **Description:** The method of conducting the study at the healthcare facility.

### ResearchStudyStartYear

- **Field API Name:** `ssot__ResearchStudyStartYear__c`
- **Data Type:** DOUBLE
- **Description:** The start year of the research study at the healthcare facility.

### ServiceTypeName

- **Field API Name:** `ssot__ServiceTypeName__c`
- **Data Type:** TEXT
- **Description:** Service type of a medical facility. For example, Primary, Secondary and Tertiary.

### SupportedResearchStudyPhase

- **Field API Name:** `ssot__SupportedResearchStudyPhase__c`
- **Data Type:** TEXT
- **Description:** Research Study Phases supported by the facility.

### SupportedResearchStudyType

- **Field API Name:** `ssot__SupportedResearchStudyType__c`
- **Data Type:** TEXT
- **Description:** Research Study Types supported by the facility.

### UnitOfMeasureId

- **Field API Name:** `ssot__UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure that's used to calculate the duration of a specific activity at the facility.
