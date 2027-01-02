---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4c94613fe3f086b4ff249fcdceedaf83885678917f6bea829018e2d8f4843c3
title: EhrObservation__c to CareObservation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-ehrobservation__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrobservation__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5cd7fd95b593a6fc89d4369178a57b9b7b24af5f20883f3a5a08c976dacdee89
products:
  - Health
---

# EhrObservation__c to CareObservation

Fields in EhrObservation__c map to CareObservation in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Field|Notes|
|-----|-------|-------------------------|-----|
|`Account​__c`|The person account that represents the patient in Lightning Platform.|`Care​Observation​.​Observed​Subject​Id`|N/A|
|`Applies​Date​Time​__c`|The time or time period when the observed value is asserted as being true, usually the time of a procedure or specimen collection. Often the source of the date or time isn’t known. Unless this observation is a historical report, a date is required.|`Care​Observation​.Effective​Date​Time`|N/A|
|`Applies​Period​EndDate​__c`|The last day when the observed value is asserted as being true.|`Care​Observation​.​End​Date​Time`|N/A|
|`Applies​Period​Start​Date​__c`|The first day when the observed value is asserted as being true.|`Care​Observation​.Effective​Date​Time`|N/A|
|`BodySite​Code​__c`|The system-defined code that represents the site on the patient’s body where the observation was made (also called the target site).|`Care​Observation​.Body​SiteId`|This code value is specified as a reference to a code set bundle record.|
|`BodySite​Label​__c`|The human-readable label that represents the site on the patient’s body where the observation was made (also called the target site).|`Care​Observation​.Body​SiteId`|This code value is specified as a reference to a code set bundle record.|
|`BodySite​System​__c`|The system that defines the site on the patient’s body where the observation was made (also called the target site).|`Care​Observation​.Body​SiteId`|This code value is specified as a reference to a code set bundle record.|
|`Comments​__c`|Statements about significant, unexpected, or unreliable values—or information about the source of the observed value—that can be relevant to the interpretation of the result.|`Author​Note`|`Author​Note` records reference `Care​Observation` records to add notes to the observation.|
|`Device​__c`|The device that’s used to generate the observation data. Lookup to EhrDevice​\_\_c.|`Care​Observation​.DeviceId`|N/A|
|`Interpretation​Code​__c`|The system-defined code that represents the assessment that’s made based on the observation results. For some results, especially numeric results, an interpretation is necessary to fully understand the significance of a result.|`Care​Observation​.​Value​Interpretation`|The Clinical data model implementation is a picklist.|
|`Interpretation​Label​__c`|The human-readable label that represents the assessment that’s made based on the result of the observation. For some results, especially numeric results, an interpretation is necessary to fully understand the significance of a result.|`Care​Observation​.​Value​Interpretation`|The Clinical data model implementation is a picklist.|
|`Interpretation​System​__c`|The system that defines the assessment that’s made based on the result of the observation. For some results, especially numeric results, an interpretation is necessary to fully understand the significance of a result.|`Care​Observation​.​Value​Interpretation`|The Clinical data model implementation is a picklist.|
|`IsRestricted​__c`|Indicates whether or not this field has restricted visibility based on sharing rules.|Not supported|N/A|
|`Issued​Date​__c`|The date and time when the observation was made available. Updated when the result is updated.|`Care​Observation​.Issued​Date​Time`|N/A|
|`IsVisible​OnPatient​Card​__c`|Indicates whether or not this field appears on the patient card.|Not supported|N/A|
|`Method​Code​__c`|The system-defined code that represents the mechanism that’s used to perform the observation. In some cases, method can impact results and is therefore used to determine whether results can be compared or to determine the significance of results.|`Care​Observation​.MethodId`|N/A|
|`Method​Label​__c`|The human-readable label that represents the mechanism that’s used to perform the observation. In some cases, method can impact results and is therefore used to determine whether results can be compared or to determine the significance of results.|`Care​Observation​.MethodId`|N/A|
|`Method​System​__c`|The system that defines the mechanism that’s used to perform the observation. In some cases, method can impact results and is therefore used to determine whether results can be compared or to determine the significance of results.|`Care​Observation​.MethodId`|N/A|
|`Name`|The EHR observation ID. Limit: 255 characters.|`Identifier`|The identifier information for an observation is represented as `Identifier` records that reference the observation record using their `Identifier​.Parent​RecordId` field​.|
|`Name​Code​__c`|The system-defined code that represents the name of the observation.|`Care​Observation​.CodeId`, `Care​Observation​.AdditionalCode1Id`, and `Care​Observation​.AdditionalCode2Id`|The clinical data model supports specifying up to three code sets.|
|`Name​Label​__c`|The human-readable label that represents the name of the observation.|`Care​Observation​.CodeId`, `Care​Observation​.AdditionalCode1Id`, and `Care​Observation​.AdditionalCode2Id`|The clinical data model supports specifying up to three code sets.|
|`Name​System​__c`|The system that defines the name of the observation.|`Care​Observation​.CodeId`, `Care​Observation​.AdditionalCode1Id`, and `Care​Observation​.AdditionalCode2Id`|The clinical data model supports specifying up to three code sets.|
|`Patient​__c`|The patient’s name. Lookup to Ehr_Patient​\_\_c.|`Care​Observation​.​Observed​Subject​Id`|N/A|
|`Practitioner​__c`|A person with a formal responsibility in the providing of healthcare services. Lookup to EhrPractitioner​\_\_c.|`Care​Observation​.​ObserverId`|N/A|
|`Reference​Range​Age​High​__c`|The age at the high end of the applicable reference range. Can be a neonatal age (for example, number of weeks at term). If this element is omitted, the high value of the reference range is assumed to be meaningless (for example, the reference range is > 5). If the low comparator is missing , it’s assumed to be “\<”.|`Care​Observation​.Upper​Baseline​Value​`|N/A|
|`Reference​Range​Age​Low​__c`|The age at the low end of the applicable reference range. Can be a neonatal age (for example, number of weeks at term). If this element is omitted, the low value of the reference range is assumed to be meaningless (for example, the reference range is \< 2). If the high comparator is missing, it’s assumed to be “>”.|`Care​Observation​.Lower​Baseline​Value​`|N/A|
|`Reference​Range​High​Unit​__c`|The unit of measurement in the applicable reference range.|`Care​Observation​.​Baseline​UnitId`|N/A|
|`Reference​Range​High​Value​__c`|The value at the high end of the applicable reference range. If this element is omitted, the high value of the reference range is assumed to be meaningless. (for example, the reference range is > 5). If the low comparator is missing, it’s assumed to be “\<”.|`Care​Observation​.Upper​Baseline​Value​`|N/A|
|`Reference​Range​Low​Unit​__c`|The unit of measurement in the applicable reference range.|`Care​Observation​.​Baseline​UnitId`|N/A|
|`Reference​Range​Low​Value​__c`|The value at the low end of the applicable reference range. If this element is omitted, the low value of the reference range is assumed to be meaningless. (for example, the reference range is \< 2). If the high comparator is missing, it’s assumed to be “>”.|`Care​Observation​.Lower​Baseline​Value​`|N/A|
|`Reference​Meaning​Label​__c`|The human-readable label that represents the meaning of the applicable reference range, which provides guidance on how to interpret the observed value by comparison to a normal or recommended range. Specify what kind of reference range it is (for example, normal, recommended, or therapeutic), or what state this reference range applies to (for example, age or hormonal cycles).|`Care​Observation​.​Base​line​Value​Text​`|The Clinical data model implementation is a text field.|
|`Reference​Range​Meaning​Code​__c`|The system-defined code that represents the meaning of the applicable reference range. Specify what kind of reference range it is (for example, normal, recommended, or therapeutic), or what state this reference range applies to (for example, age or hormonal cycles).|`Care​Observation​.​Base​line​Value​Text​`|The Clinical data model implementation is a text field.|
|`Reference​Range​Meaning​System​__c`|The system that defines the meaning of the applicable reference range.|`Care​Observation​.​Base​line​Value​Text​`|The Clinical data model implementation is a text field.|
|`Reference​Range​Unit​__c`|A unit of measurement within the applicable reference range.|`Care​Observation​.​Baseline​UnitId`|N/A|
|`Reliability​__c`|An estimate of the degree to which quality issues have impacted the reported value. Picklist values: calibrating, early, error, ok, ongoing, and questionable.|Not supported|N/A|
|`Reliability​Code​__c`|The system-defined code that represents the estimate of the degree to which quality issues have impacted the reported value.|Not supported|N/A|
|`Sampled​Data​__c`|Data that comes from a series of measurements that were taken by a device, with upper and lower limits. Can include multiple dimensions.|Not supported|N/A|
|`Source​System​__c`|The external system of record.|`​Care​Observation​.​Source​System`|N/A|
|`Source​SystemId​__c`|The ID of the record in the source system.|`​Care​Observation​.​Source​System​Identifier`|N/A|
|`Source​System​Modified​__c`|The date and time when the record was last modified in the source system.|`​Care​Observation​.​Source​System​Modified`|N/A|
|`Status​__c`|The status of the observation’s result value. Picklist values: amended, final, preliminary, and registered.|`Care​Observation​.​Observation​Status`|The Clinical data model implementation of Status is a picklist.|
|`Status​Code​__c`|The system-defined code that represents the status of the observation’s result value.|`Care​Observation​.​Observation​Status`|The Clinical data model implementation of Status is a picklist.|
|`Value​Attachment​__c`|An attachment related to the observed value. Attachments include additional data content defined in other formats such as PDF, typically images or reports.|Not supported|N/A|
|`Value​Code​__c`|The system-defined code that represents the information determined by making the observation, if the information has a simple value.|`Care​Observation​.​Observed​Value​CodeId`, `Care​Observation​Component​.​Observed​Value​CodeId`|N/A|
|`Value​Label​__c`|The human-readable label that represents the information determined by making the observation, if the information has a simple value.|`Care​Observation​.​Observed​Value​CodeId`, `Care​Observation​Component​.​Observed​Value​CodeId`|N/A|
|`Value​System​__c`|The system that defines the information determined by making the observation, if the information has a simple value.|`Care​Observation​.​Observed​Value​CodeId`, `Care​Observation​Component​.​Observed​Value​CodeId`|N/A|
|`Value​Period​__c`|The period during which the observed value is valid.|`Care​Observation​​.​Observation​Start​Time`, `Care​Observation​​.​Observation​End​Time`|Supported using the combination of start time and end time fields.|
|`Value​Period​End​Date​__c`|The last date when the observed value is valid.|`Care​Observation​​.​Observation​End​Time`, `Care​Observation​Component​.​Observation​End​Time`|N/A|
|`Value​Period​Start​Date​__c`|The first date when the observed value is valid.|`Care​Observation​​.​Observation​Start​Time`, `Care​Observation​Component​.​Observation​Start​Time`|N/A|
|`Value​Quantity​__c`|A measured or potentially measurable amount related to the observed value.|`Care​Observation​​.​Numeric​Value​`, `Care​Observation​Component​.​​Numeric​Value​`|N/A|
|`Value​Quantity​Unit​__c`|A unit of measurement related to the observed value.|`Care​Observation​​.​Observed​Value​​UnitId`, `Care​Observation​Component​.​Observed​Value​​UnitId`|N/A|
|`Value​Ratio​__c`|A relationship between two quantities, expressed as a numerator and a denominator, related to the observed value.|`Care​Observation​​.​Observed​Value​Numerator`, `Care​Observation​​.Observed​Value​Denominator`|Supported using the combination of numerator and denominator fields.|
|`Value​Ratio​Denominator​__c`|The denominator in the relationship between two quantities related to the observed value.|`Care​Observation​​.Observed​Value​Denominator`, `Care​Observation​Component​.​Observed​Value​Denominator`|N/A|
|`Value​Ratio​Numerator​__c`|The numerator in the relationship between two quantities related to the observed value.|`Care​Observation​​.​Observed​Value​Numerator`, `Care​Observation​Component​.​Observed​Value​Numerator`|N/A|
|`Value​Sampled​Data​__c`|Data that comes from a series of measurements taken by a device, related to the observed value.|Not supported|N/A|
|`Value​Sampled​Data​Dimensions​__c`|The number of sample points at each time point in the sampled data. If this value is greater than one, all sample points for a point in time are recorded at the same time.|Not supported|N/A|
|`Value​Sampled​Data​Factor​__c`|A correction factor that’s applied to the sampled data points before they’re added to the origin.|Not supported|N/A|
|`Value​Sampled​Data​Lower​Limit​__c`|The lower limit of detection of the measured points in the sampled data. Required if any data points have the value L (lower than detection limit).|Not supported|N/A|
|`Value​Sampled​Data​Origin​__c`|The base quantity that a measured value of zero represents in the sampled data. This value provides the units of the entire measurement series.|Not supported|N/A|
|`Value​Sampled​Data​Origin​Code​__c`|The system-defined code that represents the base quantity that a measured value of zero represents in the sampled data.|Not supported|N/A|
|`Value​Sampled​Data​Origin​Code​Label​__c`|The human-readable label that represents the base quantity that a measured value of zero represents in the sampled data.|Not supported|N/A|
|`Value​Sampled​Data​Origin​Code​System​__c`|The system that defines the base quantity that a measured value of zero represents in the sampled data.|Not supported|N/A|
|`Value​Sampled​Data​Origin​Comparator​__c`|A comparator used with the base quantity that a measured value of zero represents in the sampled data.|Not supported|N/A|
|`Value​Sampled​Data​Origin​System​__c`|The system that defines the base quantity that a measured value of zero represents in the sampled data.|Not supported|N/A|
|`Value​Sampled​Data​Origin​Units​__c`|Units of measurement in the base quantity that a measured value of zero represents in the sampled data.|Not supported|N/A|
|`Value​Sampled​Data​Origin​Value​__c`|The human-readable value used in the base quantity that a measured value of zero represents in the sampled data.|Not supported|N/A|
|`Value​Sampled​Data​Period​Mili​__c`|A time period defined by a start and end date and optionally time, related to the sampled data.|Not supported|N/A|
|`Value​Sampled​Data​Upper​Limit​__c`|The upper limit in data that comes from a series of measurements taken by a device.|Not supported|N/A|

