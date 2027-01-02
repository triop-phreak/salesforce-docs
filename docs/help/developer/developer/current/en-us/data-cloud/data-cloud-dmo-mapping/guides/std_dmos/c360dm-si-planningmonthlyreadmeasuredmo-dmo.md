---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38a7608cad97d2d48e07229e1dc85611dc79965731b7f4c013f13766bb7dcd44
title: Planning Monthly Read Measure DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-planningmonthlyreadmeasuredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningmonthlyreadmeasuredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 959c1dae2a09b5eab990ec582888ebb949a56e9b353d3de44cca987424d7b451
products:
  - Data 360
---
# Planning Monthly Read Measure DMO

Each row stores the monthly values of one measure, such as order quantity, for a combination of up to four planning dimension nodes in one year. A row holds up to 13 monthly values.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PlanningMonthlyReadMeasure_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **Dimension01NodeId** has a FOREIGNKEY relationship with the [Planning Dimension Node DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdimensionnodedmo-dmo.md) `Id` field.
- **Dimension02NodeId** has a FOREIGNKEY relationship with the [Planning Dimension Node DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdimensionnodedmo-dmo.md) `Id` field.
- **Dimension03NodeId** has a FOREIGNKEY relationship with the [Planning Dimension Node DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdimensionnodedmo-dmo.md) `Id` field.
- **Dimension04NodeId** has a FOREIGNKEY relationship with the [Planning Dimension Node DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdimensionnodedmo-dmo.md) `Id` field.
- **YearPeriodId** has a FOREIGNKEY relationship with the [Business Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businessperioddmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Dimension01NodeId](#dimension01nodeid)
- [Dimension01Type](#dimension01type)
- [Dimension02NodeId](#dimension02nodeid)
- [Dimension02Type](#dimension02type)
- [Dimension03NodeId](#dimension03nodeid)
- [Dimension03Type](#dimension03type)
- [Dimension04NodeId](#dimension04nodeid)
- [Dimension04Type](#dimension04type)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Dimension01NodeId](#kq_dimension01nodeid)
- [KQ_Dimension02NodeId](#kq_dimension02nodeid)
- [KQ_Dimension03NodeId](#kq_dimension03nodeid)
- [KQ_Dimension04NodeId](#kq_dimension04nodeid)
- [KQ_Id](#kq_id)
- [KQ_YearPeriodId](#kq_yearperiodid)
- [MeasureCode](#measurecode)
- [MeasureValueType](#measurevaluetype)
- [Month01MeasureValueNbr](#month01measurevaluenbr)
- [Month02MeasureValueNbr](#month02measurevaluenbr)
- [Month03MeasureValueNbr](#month03measurevaluenbr)
- [Month04MeasureValueNbr](#month04measurevaluenbr)
- [Month05MeasureValueNbr](#month05measurevaluenbr)
- [Month06MeasureValueNbr](#month06measurevaluenbr)
- [Month07MeasureValueNbr](#month07measurevaluenbr)
- [Month08MeasureValueNbr](#month08measurevaluenbr)
- [Month09MeasureValueNbr](#month09measurevaluenbr)
- [Month10MeasureValueNbr](#month10measurevaluenbr)
- [Month11MeasureValueNbr](#month11measurevaluenbr)
- [Month12MeasureValueNbr](#month12measurevaluenbr)
- [Month13MeasureValueNbr](#month13measurevaluenbr)
- [YearPeriodId](#yearperiodid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Dimension01NodeId

- **Field API Name:** `Dimension01NodeId__c`
- **Data Type:** TEXT
- **Description:** Identifies the first planning dimension node, such as an account, used to aggregate the measure value.

### Dimension01Type

- **Field API Name:** `Dimension01Type__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the first planning dimension node, such as Account or Product.

### Dimension02NodeId

- **Field API Name:** `Dimension02NodeId__c`
- **Data Type:** TEXT
- **Description:** Identifies the second planning dimension node, such as a product, used to aggregate the measure value.

### Dimension02Type

- **Field API Name:** `Dimension02Type__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the second planning dimension node, such as Account or Product.

### Dimension03NodeId

- **Field API Name:** `Dimension03NodeId__c`
- **Data Type:** TEXT
- **Description:** Identifies the third planning dimension node used to aggregate the measure value.

### Dimension03Type

- **Field API Name:** `Dimension03Type__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the third planning dimension node, such as Account or Product.

### Dimension04NodeId

- **Field API Name:** `Dimension04NodeId__c`
- **Data Type:** TEXT
- **Description:** Identifies the fourth planning dimension node used to aggregate the measure value.

### Dimension04Type

- **Field API Name:** `Dimension04Type__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the fourth planning dimension node, such as Account or Product.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Identifies the monthly read measure record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Dimension01NodeId

- **Field API Name:** `KQ_Dimension01NodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Dimension01NodeId

### KQ_Dimension02NodeId

- **Field API Name:** `KQ_Dimension02NodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Dimension02NodeId

### KQ_Dimension03NodeId

- **Field API Name:** `KQ_Dimension03NodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Dimension03NodeId

### KQ_Dimension04NodeId

- **Field API Name:** `KQ_Dimension04NodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Dimension04NodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_YearPeriodId

- **Field API Name:** `KQ_YearPeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for YearPeriodId

### MeasureCode

- **Field API Name:** `MeasureCode__c`
- **Data Type:** TEXT
- **Description:** Identifies the metric that the measure value represents, such as Order-Quantity or Revenue.

### MeasureValueType

- **Field API Name:** `MeasureValueType__c`
- **Data Type:** TEXT
- **Description:** Specifies the data format and unit of the measure values, such as Quantity.

### Month01MeasureValueNbr

- **Field API Name:** `Month01MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for month 1 of the year.

### Month02MeasureValueNbr

- **Field API Name:** `Month02MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for month 2 of the year.

### Month03MeasureValueNbr

- **Field API Name:** `Month03MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for month 3 of the year.

### Month04MeasureValueNbr

- **Field API Name:** `Month04MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for month 4 of the year.

### Month05MeasureValueNbr

- **Field API Name:** `Month05MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for month 5 of the year.

### Month06MeasureValueNbr

- **Field API Name:** `Month06MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for month 6 of the year.

### Month07MeasureValueNbr

- **Field API Name:** `Month07MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for month 7 of the year.

### Month08MeasureValueNbr

- **Field API Name:** `Month08MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for month 8 of the year.

### Month09MeasureValueNbr

- **Field API Name:** `Month09MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for month 9 of the year.

### Month10MeasureValueNbr

- **Field API Name:** `Month10MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for month 10 of the year.

### Month11MeasureValueNbr

- **Field API Name:** `Month11MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for month 11 of the year.

### Month12MeasureValueNbr

- **Field API Name:** `Month12MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for month 12 of the year.

### Month13MeasureValueNbr

- **Field API Name:** `Month13MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for month 13 of the year.

### YearPeriodId

- **Field API Name:** `YearPeriodId__c`
- **Data Type:** TEXT
- **Description:** Identifies the business period of the year that the monthly measure values cover.
