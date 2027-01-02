---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10d56bea886377a8eb5d1544602ace469e6dd5d44809e742f86e315e34821505
title: AppointmentInsightsResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/appointmentinsightsresult/apex-class-fsl-appointmentinsightsresult.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-appointmentinsightsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f7216915d20020050fa84fb17756bfe7127c5af50264b3c5ba6bbbaea9bb81c
products:
  - Field Service
---

# AppointmentInsightsResult Class

Represents the response returned by the [`getAppointmentInsights`](https://developer.salesforce.com/docs/service/field-service-dev/scheduleservice/apex-class-fsl-scheduleservice.md#getappointmentinsights) method. AppointmentInsightsResult includes details about why a service appointment can’t be added to the Gantt, including resource availability, blocked slots, and applicable blocking rules.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## Example

This code block represents the output of the `getAppointmentInsights` method from the Appointment Insights API. It provides a detailed result of an appointment insight operation. The result indicates there are no slots blocked.

```apex

AppointmentInsightsResult:[
blockedSlots=0, 
blockingRules=(BlockingRule:[
    ruleName=Due Date, 
    slotsBlockedByMultipleRules=0, 
    slotsBlockedByRule=0
]), 
horizonEndDate=2024-06-06 14:00:00, 
horizonStartDate=2024-05-27 14:00:00, 
operationTimeStamp=2024-06-16 14:00:53, 
policyId=a0c8B00000638CMQAY, 
resourcesEvaluated=0, 
serviceAppointmentId=08p8B000000jCjBQAU, 
serviceTerritoryId=0Hh8B000000HrctSAC
]
```

-   **[Appointment Insights Result Properties](https://developer.salesforce.com/docs/service/field-service-dev/appointmentinsightsresult/apex-fsl-appointmentinsightsresult-properties.md)**  


