---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aead2ea589d704d4d3abfaacf6281fc2e28a1b52ceafbc0ea442676f42bd17aa
title: Model Workplace Reopening with Shift Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wkfsl-shift-management-intro.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkfsl-shift-management-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e715c0536ace3e4b54d1fc112e4359b6fb235e3b98c075795493ac22f6fe43c
products:
  - Work.com
---

# Model Workplace Reopening with Shift Management

Shift Management for Work.com streamlines the process of getting your employees back to work safely. With Shift Management, you can model the capacity of your workplace facilities and resources. Taking into account new requirements and policies, you can specify how many people to allow onsite at a time.

-   **[Shift Management Data Triggers](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkfsl-shift-management-data-triggers.md)**  


    Work.com installs and uses data triggers for Shift Management on Employee, Location, Service Appointment, and Service Territory Member. Adding or modifying records for these objects can trigger changes in related objects. It’s also possible to disable some triggers for data loads.

-   **[Shift Records Sharing Flow](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkfsl-shift-management-shift-records-sharing-flow.md)**  


    The Create Shift Share Records flow checks if the Service Territory is populated when you create a Shift. If it is populated, the flow creates a Shift Share record so that the employee has visibility to their Shift.

-   **[Shift Management for Work.com Object Reference](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkfsl-shift-management-object-reference-intro.md)**  


    The Shift Management package includes several custom objects and fields that are described in this section. Shift Management requires Workplace Command Center and it builds on Field Service objects and capabilities such as service appointments and schedule optimization.


