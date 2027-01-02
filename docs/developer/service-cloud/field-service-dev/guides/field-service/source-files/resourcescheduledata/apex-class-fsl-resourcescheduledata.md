---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2de593ec2ca97d9376a721d142a5fe8f623b9125a8510a49ac4b36be12a603dd
title: ResourceScheduleData Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/resourcescheduledata/apex-class-fsl-resourcescheduledata.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-resourcescheduledata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da27175bdd8b7b6521dd63b4b50cb91206540a5a42e5cc5c4784f0dfd95ab410
products:
  - Field Service
---

# ResourceScheduleData Class

Contains all the details of a service resource’s available slots for a given service appointment. An instance of this class is used only within the context of the results returned by the `AdvancedGapMatrix` class.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## Usage

For more information, see [`AdvancedGapMatrix`](https://developer.salesforce.com/docs/service/field-service-dev/advancedgapmatrix/apex-class-fsl-advancedgapmatrix.md#advancedgapmatrix-class).

## ResourceScheduleData Properties

`ResourceScheduleData` contains the following properties.

### currentSlotsIndexInAB

Index of the slot.

#### Signature

`public Integer currentSlotsIndexInAB {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_integer.htm#apex_methods_system_integer)

### resource

Not currently in use.

#### Signature

`public FSL.EncapsulatedResource resource {get; set;}`



#### Property Value

Type: FSL.EncapsulatedResource

### schedulingOptions

A list of all possible scheduling options for the service resource.

#### Signature

`public List<FSL.SchedulingOption> schedulingOptions {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[FSL.SchedulingOption](https://developer.salesforce.com/docs/service/field-service-dev/schedulingoption/apex-class-fsl-schedulingoption.md#schedulingoption-class)>

