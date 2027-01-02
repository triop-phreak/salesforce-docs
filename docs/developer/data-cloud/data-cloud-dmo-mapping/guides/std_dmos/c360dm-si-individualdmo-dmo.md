---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4185d06ac04dddff99f2381b6b7db730b9595dcfdde9001099693c3663327d9c
title: Individual DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-individualdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b751d76d76e364f0d25e75002f2242e258bed61dce2ad6907b65554efc4558c6
products:
  - Data 360
---
# Individual DMO

Represents a person.

## Object Properties

**Object API Name:** `ssot__Individual__dlm`  
**Category:** Profile  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PrimaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.


## Fields

- [AdvancementGraduationDate](#advancementgraduationdate)
- [AffiliationsText](#affiliationstext)
- [Age](#age)
- [AverageOrderAmount](#averageorderamount)
- [BirthDate](#birthdate)
- [BirthDateDay](#birthdateday)
- [BirthDateMonth](#birthdatemonth)
- [BirthDateYear](#birthdateyear)
- [BirthDt](#birthdt)
- [BirthPlace](#birthplace)
- [CanStorePIIElsewhere](#canstorepiielsewhere)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChildrenCount](#childrencount)
- [ConsumerCreditScore](#consumercreditscore)
- [ConsumerCreditScoreProviderName](#consumercreditscoreprovidername)
- [ConvictionsCount](#convictionscount)
- [CreatedDate](#createddate)
- [CreationEventId](#creationeventid)
- [CreationEventObject](#creationeventobject)
- [CurrentEmployerName](#currentemployername)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeathDate](#deathdate)
- [DeathPlace](#deathplace)
- [DependentCount](#dependentcount)
- [DoesPreferSustainableProduct](#doesprefersustainableproduct)
- [DoExtractMyDataUpdateDate](#doextractmydataupdatedate)
- [DoForgetMeFromUpdateDate](#doforgetmefromupdatedate)
- [DoNotMarketFromUpdateDate](#donotmarketfromupdatedate)
- [DoNotProcessFromUpdateDate](#donotprocessfromupdatedate)
- [DoNotProcessReasonId](#donotprocessreasonid)
- [DoNotProfileFromUpdateDate](#donotprofilefromupdatedate)
- [DoNotTrackLocationUpdateDate](#donottracklocationupdatedate)
- [DoNotTrackUpdateDate](#donottrackupdatedate)
- [EducationalAdvancementType](#educationaladvancementtype)
- [EmployedSinceDate](#employedsincedate)
- [EthnicityId](#ethnicityid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FirstName](#firstname)
- [GenderId](#genderid)
- [GenderIdentity](#genderidentity)
- [GenerationalCohort](#generationalcohort)
- [GlobalPartyId](#globalpartyid)
- [GraduationAchievement](#graduationachievement)
- [GraduationCohort](#graduationcohort)
- [HasAlcoholAbuseHistory](#hasalcoholabusehistory)
- [HasDrugAbuseHistory](#hasdrugabusehistory)
- [HasFerpaParentalDisclosure](#hasferpaparentaldisclosure)
- [HasFerpaThrdPtyDisclosure](#hasferpathrdptydisclosure)
- [HasOptedOutGeoTracking](#hasoptedoutgeotracking)
- [HasOptedOutProcessing](#hasoptedoutprocessing)
- [HasOptedOutProfiling](#hasoptedoutprofiling)
- [HasOptedOutSolicit](#hasoptedoutsolicit)
- [HasOptedOutTracking](#hasoptedouttracking)
- [HighestEducationLevelId](#highesteducationlevelid)
- [HospitalizationsLast5YearsCount](#hospitalizationslast5yearscount)
- [Id](#id)
- [InfluencerRating](#influencerrating)
- [InternalOrganizationId](#internalorganizationid)
- [IsAlcoholConsumer](#isalcoholconsumer)
- [IsAnonymous](#isanonymous)
- [IsDeceased](#isdeceased)
- [IsDrugConsumer](#isdrugconsumer)
- [IsFirstGenerationStudent](#isfirstgenerationstudent)
- [IsGoodDriver](#isgooddriver)
- [IsGoodStudent](#isgoodstudent)
- [IsHighRiskHobby](#ishighriskhobby)
- [IsHighRiskOccupation](#ishighriskoccupation)
- [IsHomeOwner](#ishomeowner)
- [IsTobaccoConsume](#istobaccoconsume)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [KQ_PrimaryAccountId](#kq_primaryaccountid)
- [LastModifiedDate](#lastmodifieddate)
- [LastName](#lastname)
- [LocationText](#locationtext)
- [MailingName](#mailingname)
- [MainDietaryHabitTypeId](#maindietaryhabittypeid)
- [MainDisabilityTypeId](#maindisabilitytypeid)
- [MainLifeAttitudeTypeId](#mainlifeattitudetypeid)
- [MainLifeStyleTypeId](#mainlifestyletypeid)
- [MainPersonalityTypeId](#mainpersonalitytypeid)
- [MainPersonalValueTypeId](#mainpersonalvaluetypeid)
- [MajorCitationCount](#majorcitationcount)
- [MaritalStatusId](#maritalstatusid)
- [MiddleName](#middlename)
- [MilitaryBranch](#militarybranch)
- [MilitaryServiceId](#militaryserviceid)
- [MilitaryStatusId](#militarystatusid)
- [MinorCitationCount](#minorcitationcount)
- [MothersMaidenName](#mothersmaidenname)
- [NameSuffix](#namesuffix)
- [NetWorth](#networth)
- [NoMergeReasonId](#nomergereasonid)
- [Occupation](#occupation)
- [OccupationTypeId](#occupationtypeid)
- [OfficialName](#officialname)
- [OpenRsrchrCtrbIdentifier](#openrsrchrctrbidentifier)
- [OrderingName](#orderingname)
- [OriginCountryId](#origincountryid)
- [OverAgeNumber](#overagenumber)
- [PartyAdditionalNames](#partyadditionalnames)
- [PartyId](#partyid)
- [PartyRoles](#partyroles)
- [PartyTypeId](#partytypeid)
- [PartyWebAddresses](#partywebaddresses)
- [PersonEducations](#personeducations)
- [PersonEmployments](#personemployments)
- [PersonHeight](#personheight)
- [PersonHeightUnitofMeasureId](#personheightunitofmeasureid)
- [PersonLanguages](#personlanguages)
- [PersonLifeEvents](#personlifeevents)
- [PersonLifeStage](#personlifestage)
- [PersonLifeStageId](#personlifestageid)
- [PersonName](#personname)
- [PersonPrimaryTimezone](#personprimarytimezone)
- [PersonWeight](#personweight)
- [PersonWeightUnitofMeasureId](#personweightunitofmeasureid)
- [PhotoURL](#photourl)
- [PreferredName](#preferredname)
- [PrimaryAccountId](#primaryaccountid)
- [PrimaryAddressId](#primaryaddressid)
- [PrimaryCitizenshipCountryId](#primarycitizenshipcountryid)
- [PrimaryCitizenshipType](#primarycitizenshiptype)
- [PrimaryHobbyId](#primaryhobbyid)
- [PrimaryHouseholdId](#primaryhouseholdid)
- [PrimaryLanguageId](#primarylanguageid)
- [Pronoun](#pronoun)
- [Race](#race)
- [ReligionId](#religionid)
- [ResidenceCaptureMethodId](#residencecapturemethodid)
- [ResidenceCountryId](#residencecountryid)
- [ResidenceCountryName](#residencecountryname)
- [Salutation](#salutation)
- [SecondaryCitizenshipCountryId](#secondarycitizenshipcountryid)
- [SecondaryCitizenshipType](#secondarycitizenshiptype)
- [SecondLastName](#secondlastname)
- [SendIndividualData](#sendindividualdata)
- [ShouldForget](#shouldforget)
- [SurgeriesLast5YearsCount](#surgerieslast5yearscount)
- [TaxBracketRange](#taxbracketrange)
- [TitleName](#titlename)
- [WebSiteURL](#websiteurl)
- [WeddingAnniversaryDate](#weddinganniversarydate)
- [YearlyIncome](#yearlyincome)
- [YearlyIncomeCurrencyId](#yearlyincomecurrencyid)
- [YearlyIncomeRangeId](#yearlyincomerangeid)

### AdvancementGraduationDate

- **Field API Name:** `ssot__AdvancementGraduationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date of the person's first graduation from your institution.

### AffiliationsText

- **Field API Name:** `ssot__AffiliationsText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the affiliations text.

### Age

- **Field API Name:** `ssot__Age__c`
- **Data Type:** DOUBLE
- **Description:** The Age of consumer.

### AverageOrderAmount

- **Field API Name:** `ssot__AverageOrderAmount__c`
- **Data Type:** DOUBLE
- **Description:** Represents Average monetary value of the orders/ tickets related to this consumer.

### BirthDate

- **Field API Name:** `ssot__BirthDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the birth date.

### BirthDateDay

- **Field API Name:** `ssot__BirthDateDay__c`
- **Data Type:** DOUBLE
- **Description:** A component of the complete Birth Date, the day (as a number, 1-31) within a calendar month on which the Individual was born.

### BirthDateMonth

- **Field API Name:** `ssot__BirthDateMonth__c`
- **Data Type:** DOUBLE
- **Description:** A component of the complete Birth Date, the Month (as a number, 1-12) within a calendar year on which the Individual was born.

### BirthDateYear

- **Field API Name:** `ssot__BirthDateYear__c`
- **Data Type:** DOUBLE
- **Description:** A component of the complete Birth Date, the year (as a 4-digit integer) on which the Individual was born.

### BirthDt

- **Field API Name:** `ssot__BirthDt__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the birth dt in the YYYY-MM-DD format.

### BirthPlace

- **Field API Name:** `ssot__BirthPlace__c`
- **Data Type:** TEXT
- **Description:** Place person is born. For example, a city name.

### CanStorePIIElsewhere

- **Field API Name:** `ssot__CanStorePIIElsewhere__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the can store piielsewhere.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChildrenCount

- **Field API Name:** `ssot__ChildrenCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of children the customer has.

### ConsumerCreditScore

- **Field API Name:** `ssot__ConsumerCreditScore__c`
- **Data Type:** DOUBLE
- **Description:** The person's credit score (for example, 740).

### ConsumerCreditScoreProviderName

- **Field API Name:** `ssot__ConsumerCreditScoreProviderName__c`
- **Data Type:** TEXT
- **Description:** The name of the company that provided the credit score.

### ConvictionsCount

- **Field API Name:** `ssot__ConvictionsCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of convictions for the customer.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### CreationEventId

- **Field API Name:** `ssot__CreationEventId__c`
- **Data Type:** TEXT
- **Description:** An engagement or other event where a user chose to add a new address to their profile.

### CreationEventObject

- **Field API Name:** `ssot__CreationEventObject__c`
- **Data Type:** TEXT
- **Description:** The name of the object for which the CreationEventObjectId identifies one instance.

### CurrentEmployerName

- **Field API Name:** `ssot__CurrentEmployerName__c`
- **Data Type:** TEXT
- **Description:** Name of current employer.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeathDate

- **Field API Name:** `ssot__DeathDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the death date.

### DeathPlace

- **Field API Name:** `ssot__DeathPlace__c`
- **Data Type:** TEXT
- **Description:** Place person passed away at.

### DependentCount

- **Field API Name:** `ssot__DependentCount__c`
- **Data Type:** DOUBLE
- **Description:** How may dependents. For example, children or grown ups does the person claim to have.

### DoesPreferSustainableProduct

- **Field API Name:** `ssot__DoesPreferSustainableProduct__c`
- **Data Type:** TEXT
- **Description:** Represent whether individual prefer to purchase products that are sustainable.

### DoExtractMyDataUpdateDate

- **Field API Name:** `ssot__DoExtractMyDataUpdateDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the do extract my data update date.

### DoForgetMeFromUpdateDate

- **Field API Name:** `ssot__DoForgetMeFromUpdateDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the do forget me from update date.

### DoNotMarketFromUpdateDate

- **Field API Name:** `ssot__DoNotMarketFromUpdateDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the do not market from update date.

### DoNotProcessFromUpdateDate

- **Field API Name:** `ssot__DoNotProcessFromUpdateDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the do not process from update date.

### DoNotProcessReasonId

- **Field API Name:** `ssot__DoNotProcessReasonId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DoNotProfileFromUpdateDate

- **Field API Name:** `ssot__DoNotProfileFromUpdateDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the do not profile from update date.

### DoNotTrackLocationUpdateDate

- **Field API Name:** `ssot__DoNotTrackLocationUpdateDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the do not track location update date.

### DoNotTrackUpdateDate

- **Field API Name:** `ssot__DoNotTrackUpdateDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the do not track update date.

### EducationalAdvancementType

- **Field API Name:** `ssot__EducationalAdvancementType__c`
- **Data Type:** TEXT
- **Description:** The type of advancement that matches the person's role or relationship with the institution. Example values include Alumni, Student, Parent.

### EmployedSinceDate

- **Field API Name:** `ssot__EmployedSinceDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the employed since date.

### EthnicityId

- **Field API Name:** `ssot__EthnicityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** Primary key unique identification value.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FirstName

- **Field API Name:** `ssot__FirstName__c`
- **Data Type:** TEXT
- **Description:** The customer’s first name. Maximum size is 40 characters.

### GenderId

- **Field API Name:** `ssot__GenderId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GenderIdentity

- **Field API Name:** `ssot__GenderIdentity__c`
- **Data Type:** TEXT
- **Description:** The contact’s internal experience of their gender, which may or may not correspond to their designated sex at birth.

### GenerationalCohort

- **Field API Name:** `ssot__GenerationalCohort__c`
- **Data Type:** TEXT
- **Description:** The person's generational cohort, or age group, based on their birth date. Example values include Silent Generation (1928-1945), Baby Boomers (1946-1964), Generation X (1965-1980).

### GlobalPartyId

- **Field API Name:** `ssot__GlobalPartyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GraduationAchievement

- **Field API Name:** `ssot__GraduationAchievement__c`
- **Data Type:** TEXT
- **Description:** Select the achievement that represents the graduation status of the alumni user. Example values include Secondary Diploma, Associate Degree, Undergraduate Degree.

### GraduationCohort

- **Field API Name:** `ssot__GraduationCohort__c`
- **Data Type:** TEXT
- **Description:** The cohort a person belongs to based on their advancement graduation date. Example values include 0-5 Years Since Graduation, 6-10 Years Since Graduation, 11-20 Years Since Graduation.

### HasAlcoholAbuseHistory

- **Field API Name:** `ssot__HasAlcoholAbuseHistory__c`
- **Data Type:** TEXT
- **Description:** Indicator whether individual have a history of Alchol abuse.

### HasDrugAbuseHistory

- **Field API Name:** `ssot__HasDrugAbuseHistory__c`
- **Data Type:** TEXT
- **Description:** Indicator whether individual had a history of drug abuse.

### HasFerpaParentalDisclosure

- **Field API Name:** `ssot__HasFerpaParentalDisclosure__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates permission to make FERPA Parental Disclosure (true) or not (false).

### HasFerpaThrdPtyDisclosure

- **Field API Name:** `ssot__HasFerpaThrdPtyDisclosure__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates permission to make FERPA Third-Party Disclosure (true) or not (false).

### HasOptedOutGeoTracking

- **Field API Name:** `ssot__HasOptedOutGeoTracking__c`
- **Data Type:** TEXT
- **Description:** the Preference to not track geolocation on mobile devices.

### HasOptedOutProcessing

- **Field API Name:** `ssot__HasOptedOutProcessing__c`
- **Data Type:** TEXT
- **Description:** The Preference to not process personal data, which can include collecting, storing, and sharing personal data.

### HasOptedOutProfiling

- **Field API Name:** `ssot__HasOptedOutProfiling__c`
- **Data Type:** TEXT
- **Description:** The Preference to not process data for predicting personal attributes, such as interests, behavior, and location.

### HasOptedOutSolicit

- **Field API Name:** `ssot__HasOptedOutSolicit__c`
- **Data Type:** TEXT
- **Description:** The Preference to not solicit products and services.

### HasOptedOutTracking

- **Field API Name:** `ssot__HasOptedOutTracking__c`
- **Data Type:** TEXT
- **Description:** The Preference to not track customer web activity and whether the customer opens an email sent through Salesforce.

### HighestEducationLevelId

- **Field API Name:** `ssot__HighestEducationLevelId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HospitalizationsLast5YearsCount

- **Field API Name:** `ssot__HospitalizationsLast5YearsCount__c`
- **Data Type:** DOUBLE
- **Description:** How many times the individual been hospitalized last 5 years.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Primary key unique identification value.

### InfluencerRating

- **Field API Name:** `ssot__InfluencerRating__c`
- **Data Type:** DOUBLE
- **Description:** A measure of the person's influence, irrespective of how we do business with them.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAlcoholConsumer

- **Field API Name:** `ssot__IsAlcoholConsumer__c`
- **Data Type:** TEXT
- **Description:** Indicator whether individual currently consume alcohol.

### IsAnonymous

- **Field API Name:** `ssot__IsAnonymous__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is anonymous.

### IsDeceased

- **Field API Name:** `ssot__IsDeceased__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the contact is deceased.

### IsDrugConsumer

- **Field API Name:** `ssot__IsDrugConsumer__c`
- **Data Type:** TEXT
- **Description:** Indicator whether individual currently consume any drug other than alcohol.

### IsFirstGenerationStudent

- **Field API Name:** `ssot__IsFirstGenerationStudent__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the individual is the first generation to enroll in education beyond high school.

### IsGoodDriver

- **Field API Name:** `ssot__IsGoodDriver__c`
- **Data Type:** TEXT
- **Description:** Is the individual currently regarded to be a good automobile driver.

### IsGoodStudent

- **Field API Name:** `ssot__IsGoodStudent__c`
- **Data Type:** TEXT
- **Description:** Is the individual currently regarded to be a good school student.

### IsHighRiskHobby

- **Field API Name:** `ssot__IsHighRiskHobby__c`
- **Data Type:** TEXT
- **Description:** Is the hobby incurring extra risk of harm. For example, yes for shark swimming, mountaineering.

### IsHighRiskOccupation

- **Field API Name:** `ssot__IsHighRiskOccupation__c`
- **Data Type:** TEXT
- **Description:** Is the job incurring extra risk of harm. For example, yes for law enforcement.

### IsHomeOwner

- **Field API Name:** `ssot__IsHomeOwner__c`
- **Data Type:** TEXT
- **Description:** Whether the customer owns a home.

### IsTobaccoConsume

- **Field API Name:** `ssot__IsTobaccoConsume__c`
- **Data Type:** TEXT
- **Description:** Indicator whether individual had a history of drug abuse.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### KQ_PrimaryAccountId

- **Field API Name:** `KQ_PrimaryAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryAccountId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LastName

- **Field API Name:** `ssot__LastName__c`
- **Data Type:** TEXT
- **Description:** Required. The customer’s last name. Maximum size is 80 characters.

### LocationText

- **Field API Name:** `ssot__LocationText__c`
- **Data Type:** TEXT
- **Description:** The location where the contact currently resides.

### MailingName

- **Field API Name:** `ssot__MailingName__c`
- **Data Type:** TEXT
- **Description:** The proper combination of name elements to use for the contact via mail. For example, Jane Doe.

### MainDietaryHabitTypeId

- **Field API Name:** `ssot__MainDietaryHabitTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MainDisabilityTypeId

- **Field API Name:** `ssot__MainDisabilityTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MainLifeAttitudeTypeId

- **Field API Name:** `ssot__MainLifeAttitudeTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MainLifeStyleTypeId

- **Field API Name:** `ssot__MainLifeStyleTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MainPersonalityTypeId

- **Field API Name:** `ssot__MainPersonalityTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MainPersonalValueTypeId

- **Field API Name:** `ssot__MainPersonalValueTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MajorCitationCount

- **Field API Name:** `ssot__MajorCitationCount__c`
- **Data Type:** DOUBLE
- **Description:** Major citations individual currently have on record. For example, wreckless driving.

### MaritalStatusId

- **Field API Name:** `ssot__MaritalStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MiddleName

- **Field API Name:** `ssot__MiddleName__c`
- **Data Type:** TEXT
- **Description:** Middle name of person. For example, Mary-Ann.

### MilitaryBranch

- **Field API Name:** `ssot__MilitaryBranch__c`
- **Data Type:** TEXT
- **Description:** The military branch if the individual has ever enlisted in the military.

### MilitaryServiceId

- **Field API Name:** `ssot__MilitaryServiceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MilitaryStatusId

- **Field API Name:** `ssot__MilitaryStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MinorCitationCount

- **Field API Name:** `ssot__MinorCitationCount__c`
- **Data Type:** DOUBLE
- **Description:** Minor citations individual currently have on record. For example, driving with broken tail light or no number plate.

### MothersMaidenName

- **Field API Name:** `ssot__MothersMaidenName__c`
- **Data Type:** TEXT
- **Description:** Mothers last name as unmarried.

### NameSuffix

- **Field API Name:** `ssot__NameSuffix__c`
- **Data Type:** TEXT
- **Description:** Suffix of a name. For example, Jr, Sr, III.

### NetWorth

- **Field API Name:** `ssot__NetWorth__c`
- **Data Type:** DOUBLE
- **Description:** How much money does the person have in total if all assets counted.

### NoMergeReasonId

- **Field API Name:** `ssot__NoMergeReasonId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Occupation

- **Field API Name:** `ssot__Occupation__c`
- **Data Type:** TEXT
- **Description:** The customer’s occupation. Maximum size is 150 characters.

### OccupationTypeId

- **Field API Name:** `ssot__OccupationTypeId__c`
- **Data Type:** TEXT
- **Description:** Professional, manager, tradesman, technical, military, unskilled, student, home maker, other.

### OfficialName

- **Field API Name:** `ssot__OfficialName__c`
- **Data Type:** TEXT
- **Description:** The official name used for legal communication. For example, Janet Mary-Ann Doe III.

### OpenRsrchrCtrbIdentifier

- **Field API Name:** `OpenRsrchrCtrbIdentifier__c`
- **Data Type:** TEXT
- **Description:** The persistent and unique identifier that's assigned to the researcher and used across publications, institutions, and research systems.

### OrderingName

- **Field API Name:** `ssot__OrderingName__c`
- **Data Type:** TEXT
- **Description:** The name used to sort people in a list. For example, Doe, J.

### OriginCountryId

- **Field API Name:** `ssot__OriginCountryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### OverAgeNumber

- **Field API Name:** `ssot__OverAgeNumber__c`
- **Data Type:** DOUBLE
- **Description:** Is person over a certain age. For example, 13 or 16, used for compliance reasons.

### PartyAdditionalNames

- **Field API Name:** `ssot__PartyAdditionalNames__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the party additional names.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** A unified, in a system, definition of who you are dealing with. For example, John Doe, Northern Trail Outfitters and can be of different types. For example, individual, business or unknown (uncategorized).

### PartyRoles

- **Field API Name:** `ssot__PartyRoles__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the party roles.

### PartyTypeId

- **Field API Name:** `ssot__PartyTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PartyWebAddresses

- **Field API Name:** `ssot__PartyWebAddresses__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the party web addresses.

### PersonEducations

- **Field API Name:** `ssot__PersonEducations__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the person educations.

### PersonEmployments

- **Field API Name:** `ssot__PersonEmployments__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the person employments.

### PersonHeight

- **Field API Name:** `ssot__PersonHeight__c`
- **Data Type:** DOUBLE
- **Description:** How tall is the person.

### PersonHeightUnitofMeasureId

- **Field API Name:** `ssot__PersonHeightUnitofMeasureId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PersonLanguages

- **Field API Name:** `ssot__PersonLanguages__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the person languages.

### PersonLifeEvents

- **Field API Name:** `ssot__PersonLifeEvents__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the person life events.

### PersonLifeStage

- **Field API Name:** `ssot__PersonLifeStage__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the person life stage.

### PersonLifeStageId

- **Field API Name:** `ssot__PersonLifeStageId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PersonName

- **Field API Name:** `ssot__PersonName__c`
- **Data Type:** TEXT
- **Description:** Required. Concatenation of FirstName, MiddleName, LastName, and Suffix up to 203 characters, including whitespaces. Maximum size is 255 characters.

### PersonPrimaryTimezone

- **Field API Name:** `ssot__PersonPrimaryTimezone__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the person primary timezone.

### PersonWeight

- **Field API Name:** `ssot__PersonWeight__c`
- **Data Type:** DOUBLE
- **Description:** How heavy is the person.

### PersonWeightUnitofMeasureId

- **Field API Name:** `ssot__PersonWeightUnitofMeasureId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PhotoURL

- **Field API Name:** `ssot__PhotoURL__c`
- **Data Type:** TEXT
- **Description:** Path to be combined with the URL of a Salesforce instance, for example, https://yourInstance.salesforce.com/ to generate a URL to request the social network profile image associated with the lead. Generated URL returns an HTTP redirect (code 302) to the social network profile image for the lead.

### PreferredName

- **Field API Name:** `ssot__PreferredName__c`
- **Data Type:** TEXT
- **Description:** The name used to address a person in an informal setting. For example, J D.

### PrimaryAccountId

- **Field API Name:** `ssot__PrimaryAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PrimaryAddressId

- **Field API Name:** `ssot__PrimaryAddressId__c`
- **Data Type:** TEXT
- **Description:** The primary address of an Individual.

### PrimaryCitizenshipCountryId

- **Field API Name:** `ssot__PrimaryCitizenshipCountryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PrimaryCitizenshipType

- **Field API Name:** `ssot__PrimaryCitizenshipType__c`
- **Data Type:** TEXT
- **Description:** The type of primary citizenship held by the individual.

### PrimaryHobbyId

- **Field API Name:** `ssot__PrimaryHobbyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PrimaryHouseholdId

- **Field API Name:** `ssot__PrimaryHouseholdId__c`
- **Data Type:** TEXT
- **Description:** Which household is the person mainly part of (to avoid double counting in reports).

### PrimaryLanguageId

- **Field API Name:** `ssot__PrimaryLanguageId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Pronoun

- **Field API Name:** `ssot__Pronoun__c`
- **Data Type:** TEXT
- **Description:** The contact’s personal pronouns, reflecting their gender identity. Others can use these pronouns to refer to the contact in the third person. The entry is selected from a picklist of available values, which the administrator sets. Possible values are: - He/Him - He/They - Not Listed - She/Her - She/They - They/Them Maximum size is 40 characters.

### Race

- **Field API Name:** `ssot__Race__c`
- **Data Type:** TEXT
- **Description:** The Race of consumer.

### ReligionId

- **Field API Name:** `ssot__ReligionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ResidenceCaptureMethodId

- **Field API Name:** `ssot__ResidenceCaptureMethodId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ResidenceCountryId

- **Field API Name:** `ssot__ResidenceCountryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ResidenceCountryName

- **Field API Name:** `ssot__ResidenceCountryName__c`
- **Data Type:** TEXT
- **Description:** Country the person mainly reside in and important to decide if subject to. For example, GDPR.

### Salutation

- **Field API Name:** `ssot__Salutation__c`
- **Data Type:** TEXT
- **Description:** The title for addressing the customer, such as Dr. or Mrs.

### SecondaryCitizenshipCountryId

- **Field API Name:** `ssot__SecondaryCitizenshipCountryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SecondaryCitizenshipType

- **Field API Name:** `ssot__SecondaryCitizenshipType__c`
- **Data Type:** TEXT
- **Description:** The type of secondary citizenship held by the individual.

### SecondLastName

- **Field API Name:** `ssot__SecondLastName__c`
- **Data Type:** TEXT
- **Description:** Second last name. For example, in hispanic may be mothers last name. For example, Roe.

### SendIndividualData

- **Field API Name:** `ssot__SendIndividualData__c`
- **Data Type:** TEXT
- **Description:** Preference to export personal data for delivery to the customer.

### ShouldForget

- **Field API Name:** `ssot__ShouldForget__c`
- **Data Type:** TEXT
- **Description:** Preference to delete records and personal data related to this customer.

### SurgeriesLast5YearsCount

- **Field API Name:** `ssot__SurgeriesLast5YearsCount__c`
- **Data Type:** DOUBLE
- **Description:** How many times the individual had any type of surgery in last 5 years.

### TaxBracketRange

- **Field API Name:** `ssot__TaxBracketRange__c`
- **Data Type:** TEXT
- **Description:** In what income tax bracket does the person fall into. For example, 10000 to 20000, 20001-30000.

### TitleName

- **Field API Name:** `ssot__TitleName__c`
- **Data Type:** TEXT
- **Description:** Title of the contact, such as CEO or Vice President. Maximum size is 50 characters.

### WebSiteURL

- **Field API Name:** `ssot__WebSiteURL__c`
- **Data Type:** TEXT
- **Description:** The URL for web site url.

### WeddingAnniversaryDate

- **Field API Name:** `ssot__WeddingAnniversaryDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the wedding anniversary date.

### YearlyIncome

- **Field API Name:** `ssot__YearlyIncome__c`
- **Data Type:** DOUBLE
- **Description:** What is the more specific income the person have.

### YearlyIncomeCurrencyId

- **Field API Name:** `ssot__YearlyIncomeCurrencyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### YearlyIncomeRangeId

- **Field API Name:** `ssot__YearlyIncomeRangeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
