---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5c3789837ae857d14d026c478cd6fb9ce2b2077f741024dd82f6183d7f59dfc
title: Life Science Drug Prescription Data DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-lifesciencedrugprescriptiondatadmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencedrugprescriptiondatadmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4c2559245a74bbfe1a3b8db8b151237bfe7843aba42beaf839391d8d7d7b71c
products:
  - Data 360
---
# Life Science Drug Prescription Data DMO

## Object Properties

**Object API Name:** `ssot__LifeScienceDrugPrescriptionData__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TerritoryId** has a FOREIGNKEY relationship with the [Sales Territory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesterritorydmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.
- **MarketId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.
- **BrandId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [BrandId](#brandid)
- [BrickName](#brickname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelType](#channeltype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Filter01Text](#filter01text)
- [Filter02Text](#filter02text)
- [Filter03Text](#filter03text)
- [Filter04Text](#filter04text)
- [Filter05Text](#filter05text)
- [Filter06Text](#filter06text)
- [Filter07Text](#filter07text)
- [Filter08Text](#filter08text)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_BrandId](#kq_brandid)
- [KQ_Id](#kq_id)
- [KQ_MarketId](#kq_marketid)
- [KQ_ProductId](#kq_productid)
- [KQ_TerritoryId](#kq_territoryid)
- [MarketId](#marketid)
- [Measure01Period01Number](#measure01period01number)
- [Measure01Period02Number](#measure01period02number)
- [Measure01Period03Number](#measure01period03number)
- [Measure01Period04Number](#measure01period04number)
- [Measure01Period05Number](#measure01period05number)
- [Measure01Period06Number](#measure01period06number)
- [Measure01Period07Number](#measure01period07number)
- [Measure01Period08Number](#measure01period08number)
- [Measure01Period09Number](#measure01period09number)
- [Measure01Period10Number](#measure01period10number)
- [Measure01Period11Number](#measure01period11number)
- [Measure01Period12Number](#measure01period12number)
- [Measure01Period13Number](#measure01period13number)
- [Measure01Period14Number](#measure01period14number)
- [Measure01Period15Number](#measure01period15number)
- [Measure01Period16Number](#measure01period16number)
- [Measure01Period17Number](#measure01period17number)
- [Measure01Period18Number](#measure01period18number)
- [Measure01Period19Number](#measure01period19number)
- [Measure01Period20Number](#measure01period20number)
- [Measure01Period21Number](#measure01period21number)
- [Measure01Period22Number](#measure01period22number)
- [Measure01Period23Number](#measure01period23number)
- [Measure01Period24Number](#measure01period24number)
- [Measure01Period25Number](#measure01period25number)
- [Measure01Period26Number](#measure01period26number)
- [Measure01TotalNumber](#measure01totalnumber)
- [Measure02Period01Number](#measure02period01number)
- [Measure02Period02Number](#measure02period02number)
- [Measure02Period03Number](#measure02period03number)
- [Measure02Period04Number](#measure02period04number)
- [Measure02Period05Number](#measure02period05number)
- [Measure02Period06Number](#measure02period06number)
- [Measure02Period07Number](#measure02period07number)
- [Measure02Period08Number](#measure02period08number)
- [Measure02Period09Number](#measure02period09number)
- [Measure02Period10Number](#measure02period10number)
- [Measure02Period11Number](#measure02period11number)
- [Measure02Period12Number](#measure02period12number)
- [Measure02Period13Number](#measure02period13number)
- [Measure02Period14Number](#measure02period14number)
- [Measure02Period15Number](#measure02period15number)
- [Measure02Period16Number](#measure02period16number)
- [Measure02Period17Number](#measure02period17number)
- [Measure02Period18Number](#measure02period18number)
- [Measure02Period19Number](#measure02period19number)
- [Measure02Period20Number](#measure02period20number)
- [Measure02Period21Number](#measure02period21number)
- [Measure02Period22Number](#measure02period22number)
- [Measure02Period23Number](#measure02period23number)
- [Measure02Period24Number](#measure02period24number)
- [Measure02Period25Number](#measure02period25number)
- [Measure02Period26Number](#measure02period26number)
- [Measure02TotalNumber](#measure02totalnumber)
- [Measure03Period01Number](#measure03period01number)
- [Measure03Period02Number](#measure03period02number)
- [Measure03Period03Number](#measure03period03number)
- [Measure03Period04Number](#measure03period04number)
- [Measure03Period05Number](#measure03period05number)
- [Measure03Period06Number](#measure03period06number)
- [Measure03Period07Number](#measure03period07number)
- [Measure03Period08Number](#measure03period08number)
- [Measure03Period09Number](#measure03period09number)
- [Measure03Period10Number](#measure03period10number)
- [Measure03Period11Number](#measure03period11number)
- [Measure03Period12Number](#measure03period12number)
- [Measure03Period13Number](#measure03period13number)
- [Measure03Period14Number](#measure03period14number)
- [Measure03Period15Number](#measure03period15number)
- [Measure03Period16Number](#measure03period16number)
- [Measure03Period17Number](#measure03period17number)
- [Measure03Period18Number](#measure03period18number)
- [Measure03Period19Number](#measure03period19number)
- [Measure03Period20Number](#measure03period20number)
- [Measure03Period21Number](#measure03period21number)
- [Measure03Period22Number](#measure03period22number)
- [Measure03Period23Number](#measure03period23number)
- [Measure03Period24Number](#measure03period24number)
- [Measure03Period25Number](#measure03period25number)
- [Measure03Period26Number](#measure03period26number)
- [Measure03TotalNumber](#measure03totalnumber)
- [Measure04Period01Number](#measure04period01number)
- [Measure04Period02Number](#measure04period02number)
- [Measure04Period03Number](#measure04period03number)
- [Measure04Period04Number](#measure04period04number)
- [Measure04Period05Number](#measure04period05number)
- [Measure04Period06Number](#measure04period06number)
- [Measure04Period07Number](#measure04period07number)
- [Measure04Period08Number](#measure04period08number)
- [Measure04Period09Number](#measure04period09number)
- [Measure04Period10Number](#measure04period10number)
- [Measure04Period11Number](#measure04period11number)
- [Measure04Period12Number](#measure04period12number)
- [Measure04Period13Number](#measure04period13number)
- [Measure04Period14Number](#measure04period14number)
- [Measure04Period15Number](#measure04period15number)
- [Measure04Period16Number](#measure04period16number)
- [Measure04Period17Number](#measure04period17number)
- [Measure04Period18Number](#measure04period18number)
- [Measure04Period19Number](#measure04period19number)
- [Measure04Period20Number](#measure04period20number)
- [Measure04Period21Number](#measure04period21number)
- [Measure04Period22Number](#measure04period22number)
- [Measure04Period23Number](#measure04period23number)
- [Measure04Period24Number](#measure04period24number)
- [Measure04Period25Number](#measure04period25number)
- [Measure04Period26Number](#measure04period26number)
- [Measure04TotalNumber](#measure04totalnumber)
- [Measure05Period01Number](#measure05period01number)
- [Measure05Period02Number](#measure05period02number)
- [Measure05Period03Number](#measure05period03number)
- [Measure05Period04Number](#measure05period04number)
- [Measure05Period05Number](#measure05period05number)
- [Measure05Period06Number](#measure05period06number)
- [Measure05Period07Number](#measure05period07number)
- [Measure05Period08Number](#measure05period08number)
- [Measure05Period09Number](#measure05period09number)
- [Measure05Period10Number](#measure05period10number)
- [Measure05Period11Number](#measure05period11number)
- [Measure05Period12Number](#measure05period12number)
- [Measure05Period13Number](#measure05period13number)
- [Measure05Period14Number](#measure05period14number)
- [Measure05Period15Number](#measure05period15number)
- [Measure05Period16Number](#measure05period16number)
- [Measure05Period17Number](#measure05period17number)
- [Measure05Period18Number](#measure05period18number)
- [Measure05Period19Number](#measure05period19number)
- [Measure05Period20Number](#measure05period20number)
- [Measure05Period21Number](#measure05period21number)
- [Measure05Period22Number](#measure05period22number)
- [Measure05Period23Number](#measure05period23number)
- [Measure05Period24Number](#measure05period24number)
- [Measure05Period25Number](#measure05period25number)
- [Measure05Period26Number](#measure05period26number)
- [Measure05TotalNumber](#measure05totalnumber)
- [Measure06Period01Number](#measure06period01number)
- [Measure06Period02Number](#measure06period02number)
- [Measure06Period03Number](#measure06period03number)
- [Measure06Period04Number](#measure06period04number)
- [Measure06Period05Number](#measure06period05number)
- [Measure06Period06Number](#measure06period06number)
- [Measure06Period07Number](#measure06period07number)
- [Measure06Period08Number](#measure06period08number)
- [Measure06Period09Number](#measure06period09number)
- [Measure06Period10Number](#measure06period10number)
- [Measure06Period11Number](#measure06period11number)
- [Measure06Period12Number](#measure06period12number)
- [Measure06Period13Number](#measure06period13number)
- [Measure06Period14Number](#measure06period14number)
- [Measure06Period15Number](#measure06period15number)
- [Measure06Period16Number](#measure06period16number)
- [Measure06Period17Number](#measure06period17number)
- [Measure06Period18Number](#measure06period18number)
- [Measure06Period19Number](#measure06period19number)
- [Measure06Period20Number](#measure06period20number)
- [Measure06Period21Number](#measure06period21number)
- [Measure06Period22Number](#measure06period22number)
- [Measure06Period23Number](#measure06period23number)
- [Measure06Period24Number](#measure06period24number)
- [Measure06Period25Number](#measure06period25number)
- [Measure06Period26Number](#measure06period26number)
- [Measure06TotalNumber](#measure06totalnumber)
- [Measure07Period01Number](#measure07period01number)
- [Measure07Period02Number](#measure07period02number)
- [Measure07Period03Number](#measure07period03number)
- [Measure07Period04Number](#measure07period04number)
- [Measure07Period05Number](#measure07period05number)
- [Measure07Period06Number](#measure07period06number)
- [Measure07Period07Number](#measure07period07number)
- [Measure07Period08Number](#measure07period08number)
- [Measure07Period09Number](#measure07period09number)
- [Measure07Period10Number](#measure07period10number)
- [Measure07Period11Number](#measure07period11number)
- [Measure07Period12Number](#measure07period12number)
- [Measure07Period13Number](#measure07period13number)
- [Measure07Period14Number](#measure07period14number)
- [Measure07Period15Number](#measure07period15number)
- [Measure07Period16Number](#measure07period16number)
- [Measure07Period17Number](#measure07period17number)
- [Measure07Period18Number](#measure07period18number)
- [Measure07Period19Number](#measure07period19number)
- [Measure07Period20Number](#measure07period20number)
- [Measure07Period21Number](#measure07period21number)
- [Measure07Period22Number](#measure07period22number)
- [Measure07Period23Number](#measure07period23number)
- [Measure07Period24Number](#measure07period24number)
- [Measure07Period25Number](#measure07period25number)
- [Measure07Period26Number](#measure07period26number)
- [Measure07TotalNumber](#measure07totalnumber)
- [Measure08Period01Number](#measure08period01number)
- [Measure08Period02Number](#measure08period02number)
- [Measure08Period03Number](#measure08period03number)
- [Measure08Period04Number](#measure08period04number)
- [Measure08Period05Number](#measure08period05number)
- [Measure08Period06Number](#measure08period06number)
- [Measure08Period07Number](#measure08period07number)
- [Measure08Period08Number](#measure08period08number)
- [Measure08Period09Number](#measure08period09number)
- [Measure08Period10Number](#measure08period10number)
- [Measure08Period11Number](#measure08period11number)
- [Measure08Period12Number](#measure08period12number)
- [Measure08Period13Number](#measure08period13number)
- [Measure08Period14Number](#measure08period14number)
- [Measure08Period15Number](#measure08period15number)
- [Measure08Period16Number](#measure08period16number)
- [Measure08Period17Number](#measure08period17number)
- [Measure08Period18Number](#measure08period18number)
- [Measure08Period19Number](#measure08period19number)
- [Measure08Period20Number](#measure08period20number)
- [Measure08Period21Number](#measure08period21number)
- [Measure08Period22Number](#measure08period22number)
- [Measure08Period23Number](#measure08period23number)
- [Measure08Period24Number](#measure08period24number)
- [Measure08Period25Number](#measure08period25number)
- [Measure08Period26Number](#measure08period26number)
- [Measure08TotalNumber](#measure08totalnumber)
- [Period01LabelText](#period01labeltext)
- [Period02LabelText](#period02labeltext)
- [Period03LabelText](#period03labeltext)
- [Period04LabelText](#period04labeltext)
- [Period05LabelText](#period05labeltext)
- [Period06LabelText](#period06labeltext)
- [Period07LabelText](#period07labeltext)
- [Period08LabelText](#period08labeltext)
- [Period09LabelText](#period09labeltext)
- [Period10LabelText](#period10labeltext)
- [Period11LabelText](#period11labeltext)
- [Period12LabelText](#period12labeltext)
- [Period13LabelText](#period13labeltext)
- [Period14LabelText](#period14labeltext)
- [Period15LabelText](#period15labeltext)
- [Period16LabelText](#period16labeltext)
- [Period17LabelText](#period17labeltext)
- [Period18LabelText](#period18labeltext)
- [Period19LabelText](#period19labeltext)
- [Period20LabelText](#period20labeltext)
- [Period21LabelText](#period21labeltext)
- [Period22LabelText](#period22labeltext)
- [Period23LabelText](#period23labeltext)
- [Period24LabelText](#period24labeltext)
- [Period25LabelText](#period25labeltext)
- [Period26LabelText](#period26labeltext)
- [PeriodType](#periodtype)
- [ProductId](#productid)
- [SummaryCapturedDate](#summarycaptureddate)
- [TerritoryGeographicAssignmentId](#territorygeographicassignmentid)
- [TerritoryId](#territoryid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The Account for which the sales data is tied. This is used to allow the Rep to identify which Account they are seeing sales data for.

### BrandId

- **Field API Name:** `ssot__BrandId__c`
- **Data Type:** TEXT
- **Description:** The name of the Product Brand that the sales data is associated with. This is used to allow the Rep to see the data in a different way, on a Brand level.

### BrickName

- **Field API Name:** `ssot__BrickName__c`
- **Data Type:** TEXT
- **Description:** The Brick associated with the sales data. This is used instead of Account if Account information is not available.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelType

- **Field API Name:** `ssot__ChannelType__c`
- **Data Type:** TEXT
- **Description:** Describes how the prescription was delivered to the patient. This is used as a metric for sales data analysis.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Filter01Text

- **Field API Name:** `ssot__Filter01Text__c`
- **Data Type:** TEXT
- **Description:** Defines the mechanism within the chart used to filter data (such as Market filter, Product filter, Targets,).

### Filter02Text

- **Field API Name:** `ssot__Filter02Text__c`
- **Data Type:** TEXT
- **Description:** Defines the mechanism within the chart used to filter data (such as Market filter, Product filter, Targets,).

### Filter03Text

- **Field API Name:** `ssot__Filter03Text__c`
- **Data Type:** TEXT
- **Description:** Defines the mechanism within the chart used to filter data (such as Market filter, Product filter, Targets,).

### Filter04Text

- **Field API Name:** `ssot__Filter04Text__c`
- **Data Type:** TEXT
- **Description:** Defines the mechanism within the chart used to filter data (such as Market filter, Product filter, Targets,).

### Filter05Text

- **Field API Name:** `ssot__Filter05Text__c`
- **Data Type:** TEXT
- **Description:** Defines the mechanism within the chart used to filter data (such as Market filter, Product filter, Targets,).

### Filter06Text

- **Field API Name:** `ssot__Filter06Text__c`
- **Data Type:** TEXT
- **Description:** Defines the mechanism within the chart used to filter data (such as Market filter, Product filter, Targets,).

### Filter07Text

- **Field API Name:** `ssot__Filter07Text__c`
- **Data Type:** TEXT
- **Description:** Defines the mechanism within the chart used to filter data (such as Market filter, Product filter, Targets,).

### Filter08Text

- **Field API Name:** `ssot__Filter08Text__c`
- **Data Type:** TEXT
- **Description:** Defines the mechanism within the chart used to filter data (such as Market filter, Product filter, Targets,).

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LifeScienceDrugPrescriptionData record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_BrandId

- **Field API Name:** `KQ_BrandId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BrandId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MarketId

- **Field API Name:** `KQ_MarketId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_TerritoryId

- **Field API Name:** `KQ_TerritoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TerritoryId

### MarketId

- **Field API Name:** `ssot__MarketId__c`
- **Data Type:** TEXT
- **Description:** The name of the Market that the sales data is associated with. This is used to allow the Rep to see the data in a different way, on a Market level.

### Measure01Period01Number

- **Field API Name:** `ssot__Measure01Period01Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 01.

### Measure01Period02Number

- **Field API Name:** `ssot__Measure01Period02Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 02.

### Measure01Period03Number

- **Field API Name:** `ssot__Measure01Period03Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 03.

### Measure01Period04Number

- **Field API Name:** `ssot__Measure01Period04Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 04.

### Measure01Period05Number

- **Field API Name:** `ssot__Measure01Period05Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 05.

### Measure01Period06Number

- **Field API Name:** `ssot__Measure01Period06Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 06.

### Measure01Period07Number

- **Field API Name:** `ssot__Measure01Period07Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 07.

### Measure01Period08Number

- **Field API Name:** `ssot__Measure01Period08Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 08.

### Measure01Period09Number

- **Field API Name:** `ssot__Measure01Period09Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 09.

### Measure01Period10Number

- **Field API Name:** `ssot__Measure01Period10Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 10.

### Measure01Period11Number

- **Field API Name:** `ssot__Measure01Period11Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 11.

### Measure01Period12Number

- **Field API Name:** `ssot__Measure01Period12Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 12.

### Measure01Period13Number

- **Field API Name:** `ssot__Measure01Period13Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 13.

### Measure01Period14Number

- **Field API Name:** `ssot__Measure01Period14Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 14.

### Measure01Period15Number

- **Field API Name:** `ssot__Measure01Period15Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 15.

### Measure01Period16Number

- **Field API Name:** `ssot__Measure01Period16Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 16.

### Measure01Period17Number

- **Field API Name:** `ssot__Measure01Period17Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 17.

### Measure01Period18Number

- **Field API Name:** `ssot__Measure01Period18Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 18.

### Measure01Period19Number

- **Field API Name:** `ssot__Measure01Period19Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 19.

### Measure01Period20Number

- **Field API Name:** `ssot__Measure01Period20Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 20.

### Measure01Period21Number

- **Field API Name:** `ssot__Measure01Period21Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 21.

### Measure01Period22Number

- **Field API Name:** `ssot__Measure01Period22Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 22.

### Measure01Period23Number

- **Field API Name:** `ssot__Measure01Period23Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 23.

### Measure01Period24Number

- **Field API Name:** `ssot__Measure01Period24Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 24.

### Measure01Period25Number

- **Field API Name:** `ssot__Measure01Period25Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 25.

### Measure01Period26Number

- **Field API Name:** `ssot__Measure01Period26Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure01 (such as NRx, TRx, Adjusted NRx,) value for period 26.

### Measure01TotalNumber

- **Field API Name:** `ssot__Measure01TotalNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sum of actual Measure01 (such as NRx, TRx, Adjusted NRx,) for all 26 periods.

### Measure02Period01Number

- **Field API Name:** `ssot__Measure02Period01Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 01.

### Measure02Period02Number

- **Field API Name:** `ssot__Measure02Period02Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 02.

### Measure02Period03Number

- **Field API Name:** `ssot__Measure02Period03Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 03.

### Measure02Period04Number

- **Field API Name:** `ssot__Measure02Period04Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 04.

### Measure02Period05Number

- **Field API Name:** `ssot__Measure02Period05Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 05.

### Measure02Period06Number

- **Field API Name:** `ssot__Measure02Period06Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 06.

### Measure02Period07Number

- **Field API Name:** `ssot__Measure02Period07Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 07.

### Measure02Period08Number

- **Field API Name:** `ssot__Measure02Period08Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 08.

### Measure02Period09Number

- **Field API Name:** `ssot__Measure02Period09Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 09.

### Measure02Period10Number

- **Field API Name:** `ssot__Measure02Period10Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 10.

### Measure02Period11Number

- **Field API Name:** `ssot__Measure02Period11Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 11.

### Measure02Period12Number

- **Field API Name:** `ssot__Measure02Period12Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 12.

### Measure02Period13Number

- **Field API Name:** `ssot__Measure02Period13Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 13.

### Measure02Period14Number

- **Field API Name:** `ssot__Measure02Period14Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 14.

### Measure02Period15Number

- **Field API Name:** `ssot__Measure02Period15Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 15.

### Measure02Period16Number

- **Field API Name:** `ssot__Measure02Period16Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 16.

### Measure02Period17Number

- **Field API Name:** `ssot__Measure02Period17Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 17.

### Measure02Period18Number

- **Field API Name:** `ssot__Measure02Period18Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 18.

### Measure02Period19Number

- **Field API Name:** `ssot__Measure02Period19Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 19.

### Measure02Period20Number

- **Field API Name:** `ssot__Measure02Period20Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 20.

### Measure02Period21Number

- **Field API Name:** `ssot__Measure02Period21Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 21.

### Measure02Period22Number

- **Field API Name:** `ssot__Measure02Period22Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 22.

### Measure02Period23Number

- **Field API Name:** `ssot__Measure02Period23Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 23.

### Measure02Period24Number

- **Field API Name:** `ssot__Measure02Period24Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 24.

### Measure02Period25Number

- **Field API Name:** `ssot__Measure02Period25Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 25.

### Measure02Period26Number

- **Field API Name:** `ssot__Measure02Period26Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure02 (such as NRx, TRx, Adjusted NRx,) value for period 26.

### Measure02TotalNumber

- **Field API Name:** `ssot__Measure02TotalNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sum of actual Measure02 (such as NRx, TRx, Adjusted NRx,) for all 26 periods.

### Measure03Period01Number

- **Field API Name:** `ssot__Measure03Period01Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 01.

### Measure03Period02Number

- **Field API Name:** `ssot__Measure03Period02Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 02.

### Measure03Period03Number

- **Field API Name:** `ssot__Measure03Period03Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 03.

### Measure03Period04Number

- **Field API Name:** `ssot__Measure03Period04Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 04.

### Measure03Period05Number

- **Field API Name:** `ssot__Measure03Period05Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 05.

### Measure03Period06Number

- **Field API Name:** `ssot__Measure03Period06Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 06.

### Measure03Period07Number

- **Field API Name:** `ssot__Measure03Period07Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 07.

### Measure03Period08Number

- **Field API Name:** `ssot__Measure03Period08Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 08.

### Measure03Period09Number

- **Field API Name:** `ssot__Measure03Period09Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 09.

### Measure03Period10Number

- **Field API Name:** `ssot__Measure03Period10Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 10.

### Measure03Period11Number

- **Field API Name:** `ssot__Measure03Period11Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 11.

### Measure03Period12Number

- **Field API Name:** `ssot__Measure03Period12Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 12.

### Measure03Period13Number

- **Field API Name:** `ssot__Measure03Period13Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 13.

### Measure03Period14Number

- **Field API Name:** `ssot__Measure03Period14Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 14.

### Measure03Period15Number

- **Field API Name:** `ssot__Measure03Period15Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 15.

### Measure03Period16Number

- **Field API Name:** `ssot__Measure03Period16Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 16.

### Measure03Period17Number

- **Field API Name:** `ssot__Measure03Period17Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 17.

### Measure03Period18Number

- **Field API Name:** `ssot__Measure03Period18Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 18.

### Measure03Period19Number

- **Field API Name:** `ssot__Measure03Period19Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 19.

### Measure03Period20Number

- **Field API Name:** `ssot__Measure03Period20Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 20.

### Measure03Period21Number

- **Field API Name:** `ssot__Measure03Period21Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 21.

### Measure03Period22Number

- **Field API Name:** `ssot__Measure03Period22Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 22.

### Measure03Period23Number

- **Field API Name:** `ssot__Measure03Period23Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 23.

### Measure03Period24Number

- **Field API Name:** `ssot__Measure03Period24Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 24.

### Measure03Period25Number

- **Field API Name:** `ssot__Measure03Period25Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 25.

### Measure03Period26Number

- **Field API Name:** `ssot__Measure03Period26Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure03 (such as NRx, TRx, Adjusted NRx,) value for period 26.

### Measure03TotalNumber

- **Field API Name:** `ssot__Measure03TotalNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sum of actual Measure03 (such as NRx, TRx, Adjusted NRx,) for all 26 periods.

### Measure04Period01Number

- **Field API Name:** `ssot__Measure04Period01Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 01.

### Measure04Period02Number

- **Field API Name:** `ssot__Measure04Period02Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 02.

### Measure04Period03Number

- **Field API Name:** `ssot__Measure04Period03Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 03.

### Measure04Period04Number

- **Field API Name:** `ssot__Measure04Period04Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 04.

### Measure04Period05Number

- **Field API Name:** `ssot__Measure04Period05Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 05.

### Measure04Period06Number

- **Field API Name:** `ssot__Measure04Period06Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 06.

### Measure04Period07Number

- **Field API Name:** `ssot__Measure04Period07Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 07.

### Measure04Period08Number

- **Field API Name:** `ssot__Measure04Period08Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 08.

### Measure04Period09Number

- **Field API Name:** `ssot__Measure04Period09Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 09.

### Measure04Period10Number

- **Field API Name:** `ssot__Measure04Period10Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 10.

### Measure04Period11Number

- **Field API Name:** `ssot__Measure04Period11Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 11.

### Measure04Period12Number

- **Field API Name:** `ssot__Measure04Period12Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 12.

### Measure04Period13Number

- **Field API Name:** `ssot__Measure04Period13Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 13.

### Measure04Period14Number

- **Field API Name:** `ssot__Measure04Period14Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 14.

### Measure04Period15Number

- **Field API Name:** `ssot__Measure04Period15Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 15.

### Measure04Period16Number

- **Field API Name:** `ssot__Measure04Period16Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 16.

### Measure04Period17Number

- **Field API Name:** `ssot__Measure04Period17Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 17.

### Measure04Period18Number

- **Field API Name:** `ssot__Measure04Period18Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 18.

### Measure04Period19Number

- **Field API Name:** `ssot__Measure04Period19Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 19.

### Measure04Period20Number

- **Field API Name:** `ssot__Measure04Period20Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 20.

### Measure04Period21Number

- **Field API Name:** `ssot__Measure04Period21Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 21.

### Measure04Period22Number

- **Field API Name:** `ssot__Measure04Period22Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 22.

### Measure04Period23Number

- **Field API Name:** `ssot__Measure04Period23Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 23.

### Measure04Period24Number

- **Field API Name:** `ssot__Measure04Period24Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 24.

### Measure04Period25Number

- **Field API Name:** `ssot__Measure04Period25Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 25.

### Measure04Period26Number

- **Field API Name:** `ssot__Measure04Period26Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure04 (such as NRx, TRx, Adjusted NRx,) value for period 26.

### Measure04TotalNumber

- **Field API Name:** `ssot__Measure04TotalNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sum of actual Measure04 (such as NRx, TRx, Adjusted NRx,) for all 26 periods.

### Measure05Period01Number

- **Field API Name:** `ssot__Measure05Period01Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 01.

### Measure05Period02Number

- **Field API Name:** `ssot__Measure05Period02Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 02.

### Measure05Period03Number

- **Field API Name:** `ssot__Measure05Period03Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 03.

### Measure05Period04Number

- **Field API Name:** `ssot__Measure05Period04Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 04.

### Measure05Period05Number

- **Field API Name:** `ssot__Measure05Period05Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 05.

### Measure05Period06Number

- **Field API Name:** `ssot__Measure05Period06Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 06.

### Measure05Period07Number

- **Field API Name:** `ssot__Measure05Period07Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 07.

### Measure05Period08Number

- **Field API Name:** `ssot__Measure05Period08Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 08.

### Measure05Period09Number

- **Field API Name:** `ssot__Measure05Period09Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 09.

### Measure05Period10Number

- **Field API Name:** `ssot__Measure05Period10Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 10.

### Measure05Period11Number

- **Field API Name:** `ssot__Measure05Period11Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 11.

### Measure05Period12Number

- **Field API Name:** `ssot__Measure05Period12Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 12.

### Measure05Period13Number

- **Field API Name:** `ssot__Measure05Period13Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 13.

### Measure05Period14Number

- **Field API Name:** `ssot__Measure05Period14Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 14.

### Measure05Period15Number

- **Field API Name:** `ssot__Measure05Period15Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 15.

### Measure05Period16Number

- **Field API Name:** `ssot__Measure05Period16Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 16.

### Measure05Period17Number

- **Field API Name:** `ssot__Measure05Period17Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 17.

### Measure05Period18Number

- **Field API Name:** `ssot__Measure05Period18Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 18.

### Measure05Period19Number

- **Field API Name:** `ssot__Measure05Period19Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 19.

### Measure05Period20Number

- **Field API Name:** `ssot__Measure05Period20Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 20.

### Measure05Period21Number

- **Field API Name:** `ssot__Measure05Period21Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 21.

### Measure05Period22Number

- **Field API Name:** `ssot__Measure05Period22Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 22.

### Measure05Period23Number

- **Field API Name:** `ssot__Measure05Period23Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 23.

### Measure05Period24Number

- **Field API Name:** `ssot__Measure05Period24Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 24.

### Measure05Period25Number

- **Field API Name:** `ssot__Measure05Period25Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 25.

### Measure05Period26Number

- **Field API Name:** `ssot__Measure05Period26Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure05 (such as NRx, TRx, Adjusted NRx,) value for period 26.

### Measure05TotalNumber

- **Field API Name:** `ssot__Measure05TotalNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sum of actual Measure05 (such as NRx, TRx, Adjusted NRx,) for all 26 periods.

### Measure06Period01Number

- **Field API Name:** `ssot__Measure06Period01Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 01.

### Measure06Period02Number

- **Field API Name:** `ssot__Measure06Period02Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 02.

### Measure06Period03Number

- **Field API Name:** `ssot__Measure06Period03Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 03.

### Measure06Period04Number

- **Field API Name:** `ssot__Measure06Period04Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 04.

### Measure06Period05Number

- **Field API Name:** `ssot__Measure06Period05Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 05.

### Measure06Period06Number

- **Field API Name:** `ssot__Measure06Period06Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 06.

### Measure06Period07Number

- **Field API Name:** `ssot__Measure06Period07Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 07.

### Measure06Period08Number

- **Field API Name:** `ssot__Measure06Period08Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 08.

### Measure06Period09Number

- **Field API Name:** `ssot__Measure06Period09Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 09.

### Measure06Period10Number

- **Field API Name:** `ssot__Measure06Period10Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 10.

### Measure06Period11Number

- **Field API Name:** `ssot__Measure06Period11Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 11.

### Measure06Period12Number

- **Field API Name:** `ssot__Measure06Period12Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 12.

### Measure06Period13Number

- **Field API Name:** `ssot__Measure06Period13Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 13.

### Measure06Period14Number

- **Field API Name:** `ssot__Measure06Period14Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 14.

### Measure06Period15Number

- **Field API Name:** `ssot__Measure06Period15Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 15.

### Measure06Period16Number

- **Field API Name:** `ssot__Measure06Period16Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 16.

### Measure06Period17Number

- **Field API Name:** `ssot__Measure06Period17Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 17.

### Measure06Period18Number

- **Field API Name:** `ssot__Measure06Period18Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 18.

### Measure06Period19Number

- **Field API Name:** `ssot__Measure06Period19Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 19.

### Measure06Period20Number

- **Field API Name:** `ssot__Measure06Period20Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 20.

### Measure06Period21Number

- **Field API Name:** `ssot__Measure06Period21Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 21.

### Measure06Period22Number

- **Field API Name:** `ssot__Measure06Period22Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 22.

### Measure06Period23Number

- **Field API Name:** `ssot__Measure06Period23Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 23.

### Measure06Period24Number

- **Field API Name:** `ssot__Measure06Period24Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 24.

### Measure06Period25Number

- **Field API Name:** `ssot__Measure06Period25Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 25.

### Measure06Period26Number

- **Field API Name:** `ssot__Measure06Period26Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure06 (such as NRx, TRx, Adjusted NRx,) value for period 26.

### Measure06TotalNumber

- **Field API Name:** `ssot__Measure06TotalNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sum of actual Measure06 (such as NRx, TRx, Adjusted NRx,) for all 26 periods.

### Measure07Period01Number

- **Field API Name:** `ssot__Measure07Period01Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 01.

### Measure07Period02Number

- **Field API Name:** `ssot__Measure07Period02Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 02.

### Measure07Period03Number

- **Field API Name:** `ssot__Measure07Period03Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 03.

### Measure07Period04Number

- **Field API Name:** `ssot__Measure07Period04Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 04.

### Measure07Period05Number

- **Field API Name:** `ssot__Measure07Period05Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 05.

### Measure07Period06Number

- **Field API Name:** `ssot__Measure07Period06Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 06.

### Measure07Period07Number

- **Field API Name:** `ssot__Measure07Period07Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 07.

### Measure07Period08Number

- **Field API Name:** `ssot__Measure07Period08Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 08.

### Measure07Period09Number

- **Field API Name:** `ssot__Measure07Period09Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 09.

### Measure07Period10Number

- **Field API Name:** `ssot__Measure07Period10Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 10.

### Measure07Period11Number

- **Field API Name:** `ssot__Measure07Period11Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 11.

### Measure07Period12Number

- **Field API Name:** `ssot__Measure07Period12Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 12.

### Measure07Period13Number

- **Field API Name:** `ssot__Measure07Period13Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 13.

### Measure07Period14Number

- **Field API Name:** `ssot__Measure07Period14Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 14.

### Measure07Period15Number

- **Field API Name:** `ssot__Measure07Period15Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 15.

### Measure07Period16Number

- **Field API Name:** `ssot__Measure07Period16Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 16.

### Measure07Period17Number

- **Field API Name:** `ssot__Measure07Period17Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 17.

### Measure07Period18Number

- **Field API Name:** `ssot__Measure07Period18Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 18.

### Measure07Period19Number

- **Field API Name:** `ssot__Measure07Period19Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 19.

### Measure07Period20Number

- **Field API Name:** `ssot__Measure07Period20Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 20.

### Measure07Period21Number

- **Field API Name:** `ssot__Measure07Period21Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 21.

### Measure07Period22Number

- **Field API Name:** `ssot__Measure07Period22Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 22.

### Measure07Period23Number

- **Field API Name:** `ssot__Measure07Period23Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 23.

### Measure07Period24Number

- **Field API Name:** `ssot__Measure07Period24Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 24.

### Measure07Period25Number

- **Field API Name:** `ssot__Measure07Period25Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 25.

### Measure07Period26Number

- **Field API Name:** `ssot__Measure07Period26Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure07 (such as NRx, TRx, Adjusted NRx,) value for period 26.

### Measure07TotalNumber

- **Field API Name:** `ssot__Measure07TotalNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sum of actual Measure07 (such as NRx, TRx, Adjusted NRx,) for all 26 periods.

### Measure08Period01Number

- **Field API Name:** `ssot__Measure08Period01Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 01.

### Measure08Period02Number

- **Field API Name:** `ssot__Measure08Period02Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 02.

### Measure08Period03Number

- **Field API Name:** `ssot__Measure08Period03Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 03.

### Measure08Period04Number

- **Field API Name:** `ssot__Measure08Period04Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 04.

### Measure08Period05Number

- **Field API Name:** `ssot__Measure08Period05Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 05.

### Measure08Period06Number

- **Field API Name:** `ssot__Measure08Period06Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 06.

### Measure08Period07Number

- **Field API Name:** `ssot__Measure08Period07Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 07.

### Measure08Period08Number

- **Field API Name:** `ssot__Measure08Period08Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 08.

### Measure08Period09Number

- **Field API Name:** `ssot__Measure08Period09Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 09.

### Measure08Period10Number

- **Field API Name:** `ssot__Measure08Period10Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 10.

### Measure08Period11Number

- **Field API Name:** `ssot__Measure08Period11Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 11.

### Measure08Period12Number

- **Field API Name:** `ssot__Measure08Period12Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 12.

### Measure08Period13Number

- **Field API Name:** `ssot__Measure08Period13Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 13.

### Measure08Period14Number

- **Field API Name:** `ssot__Measure08Period14Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 14.

### Measure08Period15Number

- **Field API Name:** `ssot__Measure08Period15Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 15.

### Measure08Period16Number

- **Field API Name:** `ssot__Measure08Period16Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 16.

### Measure08Period17Number

- **Field API Name:** `ssot__Measure08Period17Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 17.

### Measure08Period18Number

- **Field API Name:** `ssot__Measure08Period18Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 18.

### Measure08Period19Number

- **Field API Name:** `ssot__Measure08Period19Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 19.

### Measure08Period20Number

- **Field API Name:** `ssot__Measure08Period20Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 20.

### Measure08Period21Number

- **Field API Name:** `ssot__Measure08Period21Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 21.

### Measure08Period22Number

- **Field API Name:** `ssot__Measure08Period22Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 22.

### Measure08Period23Number

- **Field API Name:** `ssot__Measure08Period23Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 23.

### Measure08Period24Number

- **Field API Name:** `ssot__Measure08Period24Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 24.

### Measure08Period25Number

- **Field API Name:** `ssot__Measure08Period25Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 25.

### Measure08Period26Number

- **Field API Name:** `ssot__Measure08Period26Number__c`
- **Data Type:** DOUBLE
- **Description:** The actual Measure08 (such as NRx, TRx, Adjusted NRx,) value for period 26.

### Measure08TotalNumber

- **Field API Name:** `ssot__Measure08TotalNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sum of actual Measure08 (such as NRx, TRx, Adjusted NRx,) for all 26 periods.

### Period01LabelText

- **Field API Name:** `ssot__Period01LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 01 that's  used in Charts.

### Period02LabelText

- **Field API Name:** `ssot__Period02LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 02 that's  used in Charts.

### Period03LabelText

- **Field API Name:** `ssot__Period03LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 03 that's  used in Charts.

### Period04LabelText

- **Field API Name:** `ssot__Period04LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 04 that's  used in Charts.

### Period05LabelText

- **Field API Name:** `ssot__Period05LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 05 that's  used in Charts.

### Period06LabelText

- **Field API Name:** `ssot__Period06LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 06 that's  used in Charts.

### Period07LabelText

- **Field API Name:** `ssot__Period07LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 07 that's  used in Charts.

### Period08LabelText

- **Field API Name:** `ssot__Period08LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 08 that's  used in Charts.

### Period09LabelText

- **Field API Name:** `ssot__Period09LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 09 that's  used in Charts.

### Period10LabelText

- **Field API Name:** `ssot__Period10LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 10 that's  used in Charts.

### Period11LabelText

- **Field API Name:** `ssot__Period11LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 11 that's  used in Charts.

### Period12LabelText

- **Field API Name:** `ssot__Period12LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 12 that's  used in Charts.

### Period13LabelText

- **Field API Name:** `ssot__Period13LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 13 that's  used in Charts.

### Period14LabelText

- **Field API Name:** `ssot__Period14LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 14 that's  used in Charts.

### Period15LabelText

- **Field API Name:** `ssot__Period15LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 15 that's  used in Charts.

### Period16LabelText

- **Field API Name:** `ssot__Period16LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 16 that's  used in Charts.

### Period17LabelText

- **Field API Name:** `ssot__Period17LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 17 that's  used in Charts.

### Period18LabelText

- **Field API Name:** `ssot__Period18LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 18 that's  used in Charts.

### Period19LabelText

- **Field API Name:** `ssot__Period19LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 19 that's  used in Charts.

### Period20LabelText

- **Field API Name:** `ssot__Period20LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 20 that's  used in Charts.

### Period21LabelText

- **Field API Name:** `ssot__Period21LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 21 that's  used in Charts.

### Period22LabelText

- **Field API Name:** `ssot__Period22LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 22 that's  used in Charts.

### Period23LabelText

- **Field API Name:** `ssot__Period23LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 23 that's  used in Charts.

### Period24LabelText

- **Field API Name:** `ssot__Period24LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 24 that's  used in Charts.

### Period25LabelText

- **Field API Name:** `ssot__Period25LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 25 that's  used in Charts.

### Period26LabelText

- **Field API Name:** `ssot__Period26LabelText__c`
- **Data Type:** TEXT
- **Description:** Determines the label for the data period of the sales data for Period 26 that's  used in Charts.

### PeriodType

- **Field API Name:** `ssot__PeriodType__c`
- **Data Type:** TEXT
- **Description:** The data period (weekly or monthly) the sales data is for. This allows the Rep to determine how long the period is spanning that the sales data is in.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The Product for which the sales data is tied. This is used to allow the Rep to identify which Product they are seeing sales data for.

### SummaryCapturedDate

- **Field API Name:** `ssot__SummaryCapturedDate__c`
- **Data Type:** DATETIME
- **Description:** The date the data is associated with. This is used to identify the time period that this sales data is from.

### TerritoryGeographicAssignmentId

- **Field API Name:** `ssot__TerritoryGeographicAssignmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TerritoryId

- **Field API Name:** `ssot__TerritoryId__c`
- **Data Type:** TEXT
- **Description:** The Territory associated with the sales data. This may be used in place of Account if Account information is not available, but can also be used with Account.
