---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9aa498fafb293e11865452139e4cf464f0439636c2308187bb93c49a943b0831
title: Remote Monitoring and Device Registration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-remote-monitoring-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-remote-monitoring-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4c34b8dec9df4147ba0feddaf57555e69f3a0457409dc0ef47e47662380a47a
products:
  - Health
---

# Remote Monitoring and Device Registration

The remote monitoring and device registration data model provides objects for managing data collected from devices issued to patients or program members, such as smart watches and heart monitors.

The remote monitoring and device registration data model includes standard objects and record types. The health insurance standard objects are visible to users with the Health Cloud and Health Cloud Platform permission set licenses.

![Remote monitoring entity relationship diagram](https://developer.salesforce.com/media/health-cloud-dev-guide/remote_monitoring_erd.png)

-   **[CareMetricTarget](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-caremetrictarget.md)**  


    Represents the expected care metrics at an org level and patient level. This object is available in API version 49.0 and later.

-   **[UnitOfMeasure for Remote Monitoring](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-rm-objects-unitofmeasure.md)**  


    Represents the unit of measures for care metrics and care observations.

-   **[CareObservation](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careobservation.md)**  


    Represents the observed values for care metrics originating from external systems that contain biometric data. This object is available in API version 49.0 and later.


