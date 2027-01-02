---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e79368bb1b923bdd3064dba9df18e786c5fbc312d341f2519b0c4abd29805940
title: AdvancedGapMatrix Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/advancedgapmatrix/apex-class-fsl-advancedgapmatrix.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-advancedgapmatrix.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdca4c426eb59dee23010dba0978b6b6cf223c6623ee394d988d18a20f44ecc1
products:
  - Field Service
---

# AdvancedGapMatrix Class

Represents a matrix of service resource IDs and graded time slots. An instance of this class is used only within the context of the results returned by the `GradeSlotsService` class.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## Example

For an example of how to parse the class results, see [GradeSlotsService Class](https://developer.salesforce.com/docs/service/field-service-dev/gradeslotsservice/apex-class-fsl-gradeslotsservice.md#gradeslotsservice-class).

## AdvancedGapMatrix Properties

`AdvancedGapMatrix` contains the following properties.

### FSLOperationId

This field only applies to scheduling service appointments that don’t use Enhanced Scheduling and Optimization (ESO). Populated when scheduling a chain of two service appointments with scheduling dependencies, also known as complex work. An asynchronous call is made to schedule both service appointments in the chain. This property contains the `FSL__FSL_Operation__c` ID.

#### Signature

`public Id FSLOperationId {get; set;}`



#### Property Value

Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

#### Usage

To learn more about the complex work feature, see [Create Scheduling Dependencies Between Service Appointments](https://help.salesforce.com/articleView?id=pfs_complex_work.htm).

### partialResults

Relevant only when Limit Apex Operations is enabled in the Field Service Admin app. If the processing time of the `ScheduleService` is about to exceed the maximum CPU limits, it returns the results that were already calculated and halts the process. This list contains the details of the partial, processed results. All other parameters are the same.

#### Signature

`public List<FSL.PartialResultsInfo> partialResults {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<FSL.PartialResultsInfo>

### resourceIDToScheduleData

A map that returns service resource IDs and their corresponding available slots stored in the `ResourceScheduleData` class.

#### Signature

`public Map<Id, FSL.ResourceScheduleData> resourceIDToScheduleData {get; set;}`



#### Property Value

Type: [Map](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_map.htm#apex_methods_system_map)\<Id, FSL.[ResourceScheduleData](https://developer.salesforce.com/docs/service/field-service-dev/resourcescheduledata/apex-class-fsl-resourcescheduledata.md#resourcescheduledata-class)>

### Service

The service appointment for which the `AdvancedGapMatrix` was run.

#### Signature

`public Service {get; set;}`



#### Property Value

Type: ServiceAppointment

