---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a62650cb7611c8ac9d3e425ce0bc8c8586546ffec4e3838dc9da1b7b43f387e0
title: Period DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-period_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-period_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c44c3b61949422401d4288cff295dc0a3a53b0dbdbed6931f8743f577df8dfc
products:
  - Data 360
---
# Period DLO Mappings

The Period object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Period](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Period_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the BusinessPeriod DMO Object
The Period DLO is mapped to the [BusinessPeriod DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-businessperioddmo-dmo.md).


![Mapping diagram for Period DLO to BusinessPeriod DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Period_to_BusinessPeriodDmo_def_v3.svg '{"class": "image-lg"}')
* The Period DLO field **FullyQualifiedLabel** maps to the BusinessPeriod DMO Object **FullyQualifiedLabel** field.
* The Period DLO field **Id** maps to the BusinessPeriod DMO Object **Id** field.
* The Period DLO field **Fmla_StartDate_Date** maps to the BusinessPeriod DMO Object **StartDate** field.
* The Period DLO field **Fmla_EndDate_Date** maps to the BusinessPeriod DMO Object **EndDate** field.
* The Period DLO field **DataSource** maps to the BusinessPeriod DMO Object **DataSourceId** field.
* The Period DLO field **DataSourceObject** maps to the BusinessPeriod DMO Object **DataSourceObjectId** field.
* The Period DLO field **Type** maps to the BusinessPeriod DMO Object **BusinessPeriodType** field.
* The Period DLO field **QuarterLabel** maps to the BusinessPeriod DMO Object **QuarterLabel** field.
* The Period DLO field **PeriodLabel** maps to the BusinessPeriod DMO Object **PeriodLabel** field.
* The Period DLO field **Number** maps to the BusinessPeriod DMO Object **PeriodNumber** field.
* The Period DLO field **Fmla_IsForecastPeriod_Boolean** maps to the BusinessPeriod DMO Object **IsForecastPeriod** field.
