---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3339a8ac398f228a9831e79b4bd5d8f6bfe37b95f2378928838fc26f2ff28a81
title: BlockingRule Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/blockingrule/apex-class-fsl-blockingrule.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-blockingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 180594729ffb85db74a6fc6e6e6b78c71ac22c9589cb15f5b11a2835d006a202
products:
  - Field Service
---

# BlockingRule Class

Represents a global class that holds an array of blocking rules. . `BlockingRule` is a required parameter for [`AppointmentInsightsResult`](https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-appointmentinsightsresult.html), which is the response class for the [`getAppointmentInsights`](https://developer.salesforce.com/docs/service/field-service-dev/scheduleservice/apex-class-fsl-scheduleservice.md#getappointmentinsights) method of [`ScheduleService`](https://developer.salesforce.com/docs/service/field-service-dev/scheduleservice/apex-class-fsl-scheduleservice.md#scheduleservice-class).

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## Usage

`BlockingRule` is the Apex class type for `blockingRules`, a required parameter for [`FSL.AppointmentInsightsResult`](https://developer.salesforce.com/docs/service/field-service-dev/schedulejobsapi/apex-class-fsl-schedulejobsapi.md#setterritory).

- **[BlockingRule Properties](https://developer.salesforce.com/docs/service/field-service-dev/blockingrule/apex-fsl-blockingrule-properties.md)**
