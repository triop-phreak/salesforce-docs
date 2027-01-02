---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a9372415e7019a6a39682d326a51bedab3a7c91ff4cf3298423b3b615230d5e
title: Appointment Insights Result Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/appointmentinsightsresult/apex-fsl-appointmentinsightsresult-properties.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-fsl-appointmentinsightsresult-properties.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d6225b3d47e39ce0542fed62f47eea91455ac2e3cede4b72066f25942043f56
products:
  - Field Service
---

# Appointment Insights Result Properties

`AppointmentInsightsResult` contains the following properties.

-   **[blockedSlots](https://developer.salesforce.com/docs/service/field-service-dev/appointmentinsightsresult/apex-fsl-appointmentinsightsresult-blockedslots.md)**  


    The total number of potential blocked slots returned by the `getAppointmentInsights` method.

-   **[blockingRules](https://developer.salesforce.com/docs/service/field-service-dev/appointmentinsightsresult/apex-fsl-appointmentinsightsresult-blockingrules.md)**  


    Array of blocking rules with the rule name and number of slots

-   **[horizonStartDate](https://developer.salesforce.com/docs/service/field-service-dev/appointmentinsightsresult/apex-fsl-appointmentinsightsresult-horizonstartdate.md)**  


    The horizon start date as calculated and used by the operation.

-   **[horizonEndDate](https://developer.salesforce.com/docs/service/field-service-dev/appointmentinsightsresult/apex-fsl-appointmentinsightsresult-horizonenddate.md)**  


    The horizon end date as calculated and used by the operation.

-   **[operationTimeStamp](https://developer.salesforce.com/docs/service/field-service-dev/appointmentinsightsresult/apex-fsl-appointmentinsightsresult-operationtimestamp.md)**  


    The time the operation was executed in Coordinated Universal Time (UTC).

-   **[policyId](https://developer.salesforce.com/docs/service/field-service-dev/appointmentinsightsresult/apex-fsl-appointmentinsightsresult-policyid.md)**  


    The default policy ID or the policy ID provided in the request.

-   **[resourcesEvaluated](https://developer.salesforce.com/docs/service/field-service-dev/appointmentinsightsresult/apex-fsl-appointmentinsightsresult-resourcesevaluated.md)**  


    The total number of service resources loaded by fetch data and evaluated by the `getAppointmentInsights` method.

-   **[serviceAppointmentId](https://developer.salesforce.com/docs/service/field-service-dev/appointmentinsightsresult/apex-fsl-appointmentinsightsresult-serviceappointmentid.md)**  


    The ID of the service appointment used for the request.

-   **[serviceTerritoryId](https://developer.salesforce.com/docs/service/field-service-dev/appointmentinsightsresult/apex-fsl-appointmentinsightsresult-serviceterritoryid.md)**  


    The service territory associated with the service appointment. If there is no territory for the service appointment, keep this field empty. This property is optional.


