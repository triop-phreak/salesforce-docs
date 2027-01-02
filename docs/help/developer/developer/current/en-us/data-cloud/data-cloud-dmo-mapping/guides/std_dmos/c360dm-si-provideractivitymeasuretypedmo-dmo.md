---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a1f2b545cb3f7760aa7bded5dda49aa6e47361426de80167b6abc872b7f7f89
title: Provider Activity Measure Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-provideractivitymeasuretypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-provideractivitymeasuretypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47be83a61a99bae4c616a93e1aef75d360229b11a5c442ef54bf6ba7f75edbb2
products:
  - Data 360
---
# Provider Activity Measure Type DMO

## Object Properties

**Object API Name:** `ssot__ProviderActivityMeasureType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ActivityAccountFieldText](#activityaccountfieldtext)
- [ActivityObject](#activityobject)
- [ActivityParentObject](#activityparentobject)
- [ActivityParentObjRelaFieldText](#activityparentobjrelafieldtext)
- [ActivityProductFieldText](#activityproductfieldtext)
- [ActivityTerritoryFieldText](#activityterritoryfieldtext)
- [ActivityTypeDtTmFieldText](#activitytypedttmfieldtext)
- [ActivityTypeExclusionFieldText](#activitytypeexclusionfieldtext)
- [ActivityTypeFieldText](#activitytypefieldtext)
- [ActivityTypeFieldValueText](#activitytypefieldvaluetext)
- [ActivityTypeStatusFieldText](#activitytypestatusfieldtext)
- [ActivityTypeStatusListText](#activitytypestatuslisttext)
- [ActivityTypSchdStatusListText](#activitytypschdstatuslisttext)
- [AggregatedActivityActualFldText](#aggregatedactivityactualfldtext)
- [AggregatedActivitySchdFieldText](#aggregatedactivityschdfieldtext)
- [AggregatedGoalFieldText](#aggregatedgoalfieldtext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisplayOrderNumber](#displayordernumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [Level1RelatedAccountObjectText](#level1relatedaccountobjecttext)
- [Level2RelatedAccountObjectText](#level2relatedaccountobjecttext)
- [Lvl1RelatedAccountObjFieldText](#lvl1relatedaccountobjfieldtext)
- [Lvl2RelatedAccountObjFieldText](#lvl2relatedaccountobjfieldtext)
- [Name](#name)

### ActivityAccountFieldText

- **Field API Name:** `ssot__ActivityAccountFieldText__c`
- **Data Type:** TEXT
- **Description:** The field that contains the API name of the account associated with the activity.

### ActivityObject

- **Field API Name:** `ssot__ActivityObject__c`
- **Data Type:** TEXT
- **Description:** The field that contains the API name of the activity to be measured for the account.

### ActivityParentObject

- **Field API Name:** `ssot__ActivityParentObject__c`
- **Data Type:** TEXT
- **Description:** The field that contains the API name of the parent object of the activity.

### ActivityParentObjRelaFieldText

- **Field API Name:** `ssot__ActivityParentObjRelaFieldText__c`
- **Data Type:** TEXT
- **Description:** The field that contains the API name of the parent lookup relationship of the activity.

### ActivityProductFieldText

- **Field API Name:** `ssot__ActivityProductFieldText__c`
- **Data Type:** TEXT
- **Description:** The field that contains the API name of the product associated with the activity.

### ActivityTerritoryFieldText

- **Field API Name:** `ssot__ActivityTerritoryFieldText__c`
- **Data Type:** TEXT
- **Description:** The field that contains the API name of the  territory associated with the activity.

### ActivityTypeDtTmFieldText

- **Field API Name:** `ssot__ActivityTypeDtTmFieldText__c`
- **Data Type:** TEXT
- **Description:** The field that contains the API name of the date and time associated with the activity.

### ActivityTypeExclusionFieldText

- **Field API Name:** `ssot__ActivityTypeExclusionFieldText__c`
- **Data Type:** TEXT
- **Description:** The field that contains the API name of the activity type that's  excluded from the activity plan.

### ActivityTypeFieldText

- **Field API Name:** `ssot__ActivityTypeFieldText__c`
- **Data Type:** TEXT
- **Description:** The field that contains the API name of the type of activity associated with the account.

### ActivityTypeFieldValueText

- **Field API Name:** `ssot__ActivityTypeFieldValueText__c`
- **Data Type:** TEXT
- **Description:** Stores the criteria to identify a specific activity type.

### ActivityTypeStatusFieldText

- **Field API Name:** `ssot__ActivityTypeStatusFieldText__c`
- **Data Type:** TEXT
- **Description:** The field that contains the API name of the  status of the activity.

### ActivityTypeStatusListText

- **Field API Name:** `ssot__ActivityTypeStatusListText__c`
- **Data Type:** TEXT
- **Description:** The list of statuses associated with the activity.

### ActivityTypSchdStatusListText

- **Field API Name:** `ssot__ActivityTypSchdStatusListText__c`
- **Data Type:** TEXT
- **Description:** The status list of the scheduled activity type.

### AggregatedActivityActualFldText

- **Field API Name:** `ssot__AggregatedActivityActualFldText__c`
- **Data Type:** TEXT
- **Description:** The API name of the field to which the actual activity count is copied.

### AggregatedActivitySchdFieldText

- **Field API Name:** `ssot__AggregatedActivitySchdFieldText__c`
- **Data Type:** TEXT
- **Description:** The API name of the field to which the scheduled activity goal count is copied.

### AggregatedGoalFieldText

- **Field API Name:** `ssot__AggregatedGoalFieldText__c`
- **Data Type:** TEXT
- **Description:** The API name of the field to which the activity goal count is copied.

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

### DisplayOrderNumber

- **Field API Name:** `ssot__DisplayOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** The ranks used to order the activity plan gauges on Account or Homepage.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProviderActivityMeasureType record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Whether the activity is active (True) or not (False).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Level1RelatedAccountObjectText

- **Field API Name:** `ssot__Level1RelatedAccountObjectText__c`
- **Data Type:** TEXT
- **Description:** The field that contains the API name of the Account object associated with the activity.

### Level2RelatedAccountObjectText

- **Field API Name:** `ssot__Level2RelatedAccountObjectText__c`
- **Data Type:** TEXT
- **Description:** The field that contains the API name of the field that has a direct or indirect relationship to the Account object.

### Lvl1RelatedAccountObjFieldText

- **Field API Name:** `ssot__Lvl1RelatedAccountObjFieldText__c`
- **Data Type:** TEXT
- **Description:** The field that contains the API name of the Account object associated with the activity measure.

### Lvl2RelatedAccountObjFieldText

- **Field API Name:** `ssot__Lvl2RelatedAccountObjFieldText__c`
- **Data Type:** TEXT
- **Description:** The field that contains the API name of the field that has a direct or indirect relationship to the activity.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the measure type record.
