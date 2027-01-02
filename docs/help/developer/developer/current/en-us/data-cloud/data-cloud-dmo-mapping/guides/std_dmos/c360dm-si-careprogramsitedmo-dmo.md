---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75a524f5559fda20f48ea0d0bdebc4ae330ab3b378c85367bc83e7e00d7a2d3f
title: Care Program Site DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careprogramsitedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramsitedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0822818a850202ecc8192b55542a5c983bcc819db62cab0dbfb1434631c9f3f
products:
  - Data 360
---
# Care Program Site DMO

## Object Properties

**Object API Name:** `ssot__CareProgramSite__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CareProgramId** has a FOREIGNKEY relationship with the [Care Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramdmo-dmo.md) `Id` field.
- **SiteId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **SiteId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **InvestigatorId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **UnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **SponsorRepresentativeId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **TeamId** has a FOREIGNKEY relationship with the [Team DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-teamdmo-dmo.md) `Id` field.


## Fields

- [ActualFirstPtcpEnrollmentDate](#actualfirstptcpenrollmentdate)
- [ActualFirstPtcpFirstVisitDate](#actualfirstptcpfirstvisitdate)
- [ActualFirstPtcpLastVisitDate](#actualfirstptcplastvisitdate)
- [ActualLastPtcpEnrollmentDate](#actuallastptcpenrollmentdate)
- [ActualLastPtcpFirstVisitDate](#actuallastptcpfirstvisitdate)
- [ActualLastPtcpLastVisitDate](#actuallastptcplastvisitdate)
- [ActualPtcpEnrollmentCount](#actualptcpenrollmentcount)
- [ActualPtcpEnrollmentDrtnNumber](#actualptcpenrollmentdrtnnumber)
- [ActualPtcpEnrollmentRate](#actualptcpenrollmentrate)
- [CareProgramId](#careprogramid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ForecastedFirstPtcpEnrollmentDate](#forecastedfirstptcpenrollmentdate)
- [ForecastedFirstPtcpFirstVisitDate](#forecastedfirstptcpfirstvisitdate)
- [ForecastedFirstPtcpLastVisitDate](#forecastedfirstptcplastvisitdate)
- [ForecastedLastPtcpEnrollmentDate](#forecastedlastptcpenrollmentdate)
- [ForecastedLastPtcpFirstVisitDate](#forecastedlastptcpfirstvisitdate)
- [ForecastedLastPtcpLastVisitDate](#forecastedlastptcplastvisitdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvestigatorId](#investigatorid)
- [InvtglProductReleaseDrtnNumber](#invtglproductreleasedrtnnumber)
- [KQ_CareProgramId](#kq_careprogramid)
- [KQ_Id](#kq_id)
- [KQ_InvestigatorId](#kq_investigatorid)
- [KQ_SiteId](#kq_siteid)
- [KQ_SponsorRepresentativeId](#kq_sponsorrepresentativeid)
- [KQ_TeamId](#kq_teamid)
- [KQ_UnitOfMeasureId](#kq_unitofmeasureid)
- [PlannedPtcpEnrollmentRate](#plannedptcpenrollmentrate)
- [PredictedPtcpEnrollmentRate](#predictedptcpenrollmentrate)
- [ProjectedPtcpEnrlCount](#projectedptcpenrlcount)
- [ProjectedPtcpEnrlDrtnNumber](#projectedptcpenrldrtnnumber)
- [ProtocolDeviationCount](#protocoldeviationcount)
- [QualVisitToInitVisitDrtnNumber](#qualvisittoinitvisitdrtnnumber)
- [RandomizedParticipantCount](#randomizedparticipantcount)
- [RegulatoryDocTurnaroundDrtnNumber](#regulatorydocturnarounddrtnnumber)
- [ResearchStudyAgreeSignedDate](#researchstudyagreesigneddate)
- [ResearchStudyAgreeTrnarndDrtnNumber](#researchstudyagreetrnarnddrtnnumber)
- [RsrchStudyCmplPtcpCount](#rsrchstudycmplptcpcount)
- [ScreenedParticipantCount](#screenedparticipantcount)
- [SeriousAdverseEventCount](#seriousadverseeventcount)
- [SiteActivationDate](#siteactivationdate)
- [SiteActvToFirstPtcpDrtnNumber](#siteactvtofirstptcpdrtnnumber)
- [SiteActvToLastPtcpDrtnNumber](#siteactvtolastptcpdrtnnumber)
- [SiteCloseOutDate](#sitecloseoutdate)
- [SiteId](#siteid)
- [SiteIdentifiedDate](#siteidentifieddate)
- [SiteObject](#siteobject)
- [SponsorRepresentativeId](#sponsorrepresentativeid)
- [Status](#status)
- [TeamId](#teamid)
- [UnitOfMeasureId](#unitofmeasureid)

### ActualFirstPtcpEnrollmentDate

- **Field API Name:** `ssot__ActualFirstPtcpEnrollmentDate__c`
- **Data Type:** DATEONLY
- **Description:** The actual date on which the first participant enrolled at clinical trial site.

### ActualFirstPtcpFirstVisitDate

- **Field API Name:** `ssot__ActualFirstPtcpFirstVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The actual date when the first participant visits the site for the first time.

### ActualFirstPtcpLastVisitDate

- **Field API Name:** `ssot__ActualFirstPtcpLastVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The actual date when the first participant visits the site for the last time.

### ActualLastPtcpEnrollmentDate

- **Field API Name:** `ssot__ActualLastPtcpEnrollmentDate__c`
- **Data Type:** DATEONLY
- **Description:** The actual date on which the last participant at the clinical trial site.

### ActualLastPtcpFirstVisitDate

- **Field API Name:** `ssot__ActualLastPtcpFirstVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The actual date when the last participant visits the site for the first time.

### ActualLastPtcpLastVisitDate

- **Field API Name:** `ssot__ActualLastPtcpLastVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The actual date when the first participant visits the site for the last time.

### ActualPtcpEnrollmentCount

- **Field API Name:** `ssot__ActualPtcpEnrollmentCount__c`
- **Data Type:** DOUBLE
- **Description:** The actual number of participants that are enrolled for the research study at the site.

### ActualPtcpEnrollmentDrtnNumber

- **Field API Name:** `ssot__ActualPtcpEnrollmentDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The actual number of days spent enrolling participants at the site.

### ActualPtcpEnrollmentRate

- **Field API Name:** `ssot__ActualPtcpEnrollmentRate__c`
- **Data Type:** DOUBLE
- **Description:** The actual rate of participant enrollment at the site.

### CareProgramId

- **Field API Name:** `ssot__CareProgramId__c`
- **Data Type:** TEXT
- **Description:** The care program associated with the research study that's conducted at the specified site.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ForecastedFirstPtcpEnrollmentDate

- **Field API Name:** `ssot__ForecastedFirstPtcpEnrollmentDate__c`
- **Data Type:** DATEONLY
- **Description:** The forecasted date on which the first participant enrolls at the clinical trial site.

### ForecastedFirstPtcpFirstVisitDate

- **Field API Name:** `ssot__ForecastedFirstPtcpFirstVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The forecasted date on which the first participant visits the site for the first time.

### ForecastedFirstPtcpLastVisitDate

- **Field API Name:** `ssot__ForecastedFirstPtcpLastVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The forecasted date when the first participant visits the site for the last time.

### ForecastedLastPtcpEnrollmentDate

- **Field API Name:** `ssot__ForecastedLastPtcpEnrollmentDate__c`
- **Data Type:** DATEONLY
- **Description:** The forecasted date on which the last participant enrolls at the clinical trial site.

### ForecastedLastPtcpFirstVisitDate

- **Field API Name:** `ssot__ForecastedLastPtcpFirstVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The forecasted date on which the last participant visits the site for the first time.

### ForecastedLastPtcpLastVisitDate

- **Field API Name:** `ssot__ForecastedLastPtcpLastVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The forecasted date on which the last participant visits the site for the last time.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareProgramSite record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvestigatorId

- **Field API Name:** `ssot__InvestigatorId__c`
- **Data Type:** TEXT
- **Description:** The investigator who is responsible for conducting the research study at the healthcare facility.

### InvtglProductReleaseDrtnNumber

- **Field API Name:** `ssot__InvtglProductReleaseDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of days between the start of the site activation process to the release of the investigational product at the site.

### KQ_CareProgramId

- **Field API Name:** `KQ_CareProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InvestigatorId

- **Field API Name:** `KQ_InvestigatorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InvestigatorId

### KQ_SiteId

- **Field API Name:** `KQ_SiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SiteId

### KQ_SponsorRepresentativeId

- **Field API Name:** `KQ_SponsorRepresentativeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SponsorRepresentativeId

### KQ_TeamId

- **Field API Name:** `KQ_TeamId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TeamId

### KQ_UnitOfMeasureId

- **Field API Name:** `KQ_UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UnitOfMeasureId

### PlannedPtcpEnrollmentRate

- **Field API Name:** `ssot__PlannedPtcpEnrollmentRate__c`
- **Data Type:** DOUBLE
- **Description:** The planned rate of participant enrollment, based on the estimates by the investigator at the site.

### PredictedPtcpEnrollmentRate

- **Field API Name:** `ssot__PredictedPtcpEnrollmentRate__c`
- **Data Type:** DOUBLE
- **Description:** The predicted rate of participant enrollment at the site.

### ProjectedPtcpEnrlCount

- **Field API Name:** `ssot__ProjectedPtcpEnrlCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of participants that are expected to enroll for the research study at the site.

### ProjectedPtcpEnrlDrtnNumber

- **Field API Name:** `ssot__ProjectedPtcpEnrlDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The projected number of days to enroll participants at the site.

### ProtocolDeviationCount

- **Field API Name:** `ssot__ProtocolDeviationCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of protocol deviations reported during the research study at the site.

### QualVisitToInitVisitDrtnNumber

- **Field API Name:** `ssot__QualVisitToInitVisitDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of days between the site qualification visit and site initiation visit.

### RandomizedParticipantCount

- **Field API Name:** `ssot__RandomizedParticipantCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of participants randomly assigned to different study groups at the site.

### RegulatoryDocTurnaroundDrtnNumber

- **Field API Name:** `ssot__RegulatoryDocTurnaroundDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The turnaround time for the preparation of the regulatory documents for IRB or the ethics committee submission.

### ResearchStudyAgreeSignedDate

- **Field API Name:** `ssot__ResearchStudyAgreeSignedDate__c`
- **Data Type:** DATEONLY
- **Description:** Date on which Clinical trial agreement for the Clinical trial site was signed.

### ResearchStudyAgreeTrnarndDrtnNumber

- **Field API Name:** `ssot__ResearchStudyAgreeTrnarndDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The time taken to execute the clinical trial agreement.

### RsrchStudyCmplPtcpCount

- **Field API Name:** `ssot__RsrchStudyCmplPtcpCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of participants who completed the research study at the site.

### ScreenedParticipantCount

- **Field API Name:** `ssot__ScreenedParticipantCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of participants screened for the research study at the site.

### SeriousAdverseEventCount

- **Field API Name:** `ssot__SeriousAdverseEventCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of serious adverse events reported during the research study at the site.

### SiteActivationDate

- **Field API Name:** `ssot__SiteActivationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the site was activated for research study.

### SiteActvToFirstPtcpDrtnNumber

- **Field API Name:** `ssot__SiteActvToFirstPtcpDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of days between the site activation and the first participant visit to the site.

### SiteActvToLastPtcpDrtnNumber

- **Field API Name:** `ssot__SiteActvToLastPtcpDrtnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of days between the site activation and the last participant visit to the site.

### SiteCloseOutDate

- **Field API Name:** `ssot__SiteCloseOutDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the site was closed out for the research study.

### SiteId

- **Field API Name:** `ssot__SiteId__c`
- **Data Type:** TEXT
- **Description:** The location where the research study associated with the specified care program is performed.

### SiteIdentifiedDate

- **Field API Name:** `ssot__SiteIdentifiedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the site was identified for the feasibility for conducting research study.

### SiteObject

- **Field API Name:** `ssot__SiteObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Site field record.

### SponsorRepresentativeId

- **Field API Name:** `ssot__SponsorRepresentativeId__c`
- **Data Type:** TEXT
- **Description:** The representative of the sponsor for the site during the research study.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the site.

### TeamId

- **Field API Name:** `ssot__TeamId__c`
- **Data Type:** TEXT
- **Description:** The Team responsible for care program for given site location.

### UnitOfMeasureId

- **Field API Name:** `ssot__UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for selected duration.
