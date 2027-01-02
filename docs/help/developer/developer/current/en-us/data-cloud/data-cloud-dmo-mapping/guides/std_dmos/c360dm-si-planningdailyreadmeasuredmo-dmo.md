---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7fc8d946c375b0aa03cd3bec94f3f7d1cc67d015c3f9f8a668099a354531302
title: Planning Daily Read Measure DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-planningdailyreadmeasuredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdailyreadmeasuredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 690b25cc507a3706a2b23bb58b4cf3dcf056f50772e5568ed0cb15a0a6e1c846
products:
  - Data 360
---
# Planning Daily Read Measure DMO

Each row stores the daily values of one measure, such as order quantity, for a combination of up to four planning dimension nodes in one month. A row holds up to 31 values, one for each day of the month.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PlanningDailyReadMeasure_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **Dimension01NodeId** has a FOREIGNKEY relationship with the [Planning Dimension Node DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdimensionnodedmo-dmo.md) `Id` field.
- **Dimension02NodeId** has a FOREIGNKEY relationship with the [Planning Dimension Node DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdimensionnodedmo-dmo.md) `Id` field.
- **Dimension03NodeId** has a FOREIGNKEY relationship with the [Planning Dimension Node DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdimensionnodedmo-dmo.md) `Id` field.
- **Dimension04NodeId** has a FOREIGNKEY relationship with the [Planning Dimension Node DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdimensionnodedmo-dmo.md) `Id` field.
- **MonthPeriodId** has a FOREIGNKEY relationship with the [Business Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businessperioddmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Day01MeasureValueNbr](#day01measurevaluenbr)
- [Day02MeasureValueNbr](#day02measurevaluenbr)
- [Day03MeasureValueNbr](#day03measurevaluenbr)
- [Day04MeasureValueNbr](#day04measurevaluenbr)
- [Day05MeasureValueNbr](#day05measurevaluenbr)
- [Day06MeasureValueNbr](#day06measurevaluenbr)
- [Day07MeasureValueNbr](#day07measurevaluenbr)
- [Day08MeasureValueNbr](#day08measurevaluenbr)
- [Day09MeasureValueNbr](#day09measurevaluenbr)
- [Day10MeasureValueNbr](#day10measurevaluenbr)
- [Day11MeasureValueNbr](#day11measurevaluenbr)
- [Day12MeasureValueNbr](#day12measurevaluenbr)
- [Day13MeasureValueNbr](#day13measurevaluenbr)
- [Day14MeasureValueNbr](#day14measurevaluenbr)
- [Day15MeasureValueNbr](#day15measurevaluenbr)
- [Day16MeasureValueNbr](#day16measurevaluenbr)
- [Day17MeasureValueNbr](#day17measurevaluenbr)
- [Day18MeasureValueNbr](#day18measurevaluenbr)
- [Day19MeasureValueNbr](#day19measurevaluenbr)
- [Day20MeasureValueNbr](#day20measurevaluenbr)
- [Day21MeasureValueNbr](#day21measurevaluenbr)
- [Day22MeasureValueNbr](#day22measurevaluenbr)
- [Day23MeasureValueNbr](#day23measurevaluenbr)
- [Day24MeasureValueNbr](#day24measurevaluenbr)
- [Day25MeasureValueNbr](#day25measurevaluenbr)
- [Day26MeasureValueNbr](#day26measurevaluenbr)
- [Day27MeasureValueNbr](#day27measurevaluenbr)
- [Day28MeasureValueNbr](#day28measurevaluenbr)
- [Day29MeasureValueNbr](#day29measurevaluenbr)
- [Day30MeasureValueNbr](#day30measurevaluenbr)
- [Day31MeasureValueNbr](#day31measurevaluenbr)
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
- [KQ_MonthPeriodId](#kq_monthperiodid)
- [MeasureCode](#measurecode)
- [MeasureValueType](#measurevaluetype)
- [MonthPeriodId](#monthperiodid)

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

### Day01MeasureValueNbr

- **Field API Name:** `Day01MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 1 of the month.

### Day02MeasureValueNbr

- **Field API Name:** `Day02MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 2 of the month.

### Day03MeasureValueNbr

- **Field API Name:** `Day03MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 3 of the month.

### Day04MeasureValueNbr

- **Field API Name:** `Day04MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 4 of the month.

### Day05MeasureValueNbr

- **Field API Name:** `Day05MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 5 of the month.

### Day06MeasureValueNbr

- **Field API Name:** `Day06MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 6 of the month.

### Day07MeasureValueNbr

- **Field API Name:** `Day07MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 7 of the month.

### Day08MeasureValueNbr

- **Field API Name:** `Day08MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 8 of the month.

### Day09MeasureValueNbr

- **Field API Name:** `Day09MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 9 of the month.

### Day10MeasureValueNbr

- **Field API Name:** `Day10MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 10 of the month.

### Day11MeasureValueNbr

- **Field API Name:** `Day11MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 11 of the month.

### Day12MeasureValueNbr

- **Field API Name:** `Day12MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 12 of the month.

### Day13MeasureValueNbr

- **Field API Name:** `Day13MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 13 of the month.

### Day14MeasureValueNbr

- **Field API Name:** `Day14MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 14 of the month.

### Day15MeasureValueNbr

- **Field API Name:** `Day15MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 15 of the month.

### Day16MeasureValueNbr

- **Field API Name:** `Day16MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 16 of the month.

### Day17MeasureValueNbr

- **Field API Name:** `Day17MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 17 of the month.

### Day18MeasureValueNbr

- **Field API Name:** `Day18MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 18 of the month.

### Day19MeasureValueNbr

- **Field API Name:** `Day19MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 19 of the month.

### Day20MeasureValueNbr

- **Field API Name:** `Day20MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 20 of the month.

### Day21MeasureValueNbr

- **Field API Name:** `Day21MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 21 of the month.

### Day22MeasureValueNbr

- **Field API Name:** `Day22MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 22 of the month.

### Day23MeasureValueNbr

- **Field API Name:** `Day23MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 23 of the month.

### Day24MeasureValueNbr

- **Field API Name:** `Day24MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 24 of the month.

### Day25MeasureValueNbr

- **Field API Name:** `Day25MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 25 of the month.

### Day26MeasureValueNbr

- **Field API Name:** `Day26MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 26 of the month.

### Day27MeasureValueNbr

- **Field API Name:** `Day27MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 27 of the month.

### Day28MeasureValueNbr

- **Field API Name:** `Day28MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 28 of the month.

### Day29MeasureValueNbr

- **Field API Name:** `Day29MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 29 of the month.

### Day30MeasureValueNbr

- **Field API Name:** `Day30MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 30 of the month.

### Day31MeasureValueNbr

- **Field API Name:** `Day31MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the measure value recorded for day 31 of the month.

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
- **Description:** Identifies the daily read measure record.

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

### KQ_MonthPeriodId

- **Field API Name:** `KQ_MonthPeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MonthPeriodId

### MeasureCode

- **Field API Name:** `MeasureCode__c`
- **Data Type:** TEXT
- **Description:** Identifies the metric that the measure value represents, such as Order-Quantity or Revenue.

### MeasureValueType

- **Field API Name:** `MeasureValueType__c`
- **Data Type:** TEXT
- **Description:** Specifies the data format and unit of the measure values, such as Quantity.

### MonthPeriodId

- **Field API Name:** `MonthPeriodId__c`
- **Data Type:** TEXT
- **Description:** Identifies the business period of the month that the daily measure values cover.
