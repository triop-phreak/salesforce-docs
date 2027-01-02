---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ce8cd3293f4c403aa5508e3a4975e69e5f9259f6373118ce501111e6d562e46
title: TimeInterval Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/timeinterval/apex-class-fsl-timeinterval.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-timeinterval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf991177363902947a06531047c0688fe1a64263da68c158ab4cf1177d032f7a
products:
  - Field Service
---

# TimeInterval Class

Holds an interval’s start and end times. An instance of this class is used when capturing the start and end times of a scheduling horizon, during which a scheduling process runs. It considers scheduled jobs and is also used to represent the start and end times of an appointment slot or window.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## TimeInterval Properties

`TimeInterval` contains the following properties.

### start

The start time of the TimeInterval class.

#### Signature

`public Datetime start {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_datetime.htm#apex_methods_system_datetime)

### finish

The end time of the TimeInterval class.

#### Signature

`public Datetime finish {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_datetime.htm#apex_methods_system_datetime)

## TimeInterval Methods

`TimeInterval` includes the following method.

### toString()

Returns the start and end datetimes as a string.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

