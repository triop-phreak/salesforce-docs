---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09055d46362833a3166a704e54b850b62dbe89debcd2903b4f8cac5edb218ebc
title: SchedulingOption Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/schedulingoption/apex-class-fsl-schedulingoption.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-schedulingoption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74afad5571e99999f32e046d14924c69abdbafb515b87499b3ad871afba0db27
products:
  - Field Service
---

# SchedulingOption Class

Provides the details of an individual slot available for scheduling. Represents a run-time object used within the context of the results returned in the `AdvancedGapMatrix` class.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## SchedulingOption Properties

`SchedulingOption` contains the following properties.

### grade

The grade of the available slot.

#### Signature

`public Decimal grade {get; set;}`



#### Property Value

Type: [Decimal](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_decimal.htm#apex_methods_system_decimal)

### interval

The time frame of the returned slot.

#### Signature

`public FSL.TimeInterval interval {get; set;}`



#### Property Value

Type: [FSL.TimeInterval](https://developer.salesforce.com/docs/service/field-service-dev/timeinterval/apex-class-fsl-timeinterval.md#timeinterval-class)

