---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3f84d2243e57def73a41b282b119ce0efadbf9287556e5efa4b997158d19dd0
title: Health Cloud Developer Guide
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/object-ref-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/object-ref-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf897fa72034bd9e1094f4b718ab4c07f9ddb4300c59449dbebf3e7756f7a900
products:
  - Health
---

# Health Cloud Developer Guide

This guide provides information on the custom objects used by Health Cloud and their fields. Some fields may not be listed for some objects.

|Required Editions|
|-----------------|
|Available in: Lightning Experience<br/> Available in: **Enterprise** and **Unlimited** Editions with Health Cloud|

-   **[Health Cloud Data Model](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects.md)**  


    Salesforce Health Cloud provides a rich set of objects to store and access specialized health information.

-   **[Health Cloud Fields on Standard Objects](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/health-custom-fields.md)**  


    Health Cloud adds standard and custom fields to some standard Salesforce objects to represent information about individuals. These fields are available only in orgs where Health Cloud is enabled.

-   **[Health Cloud Platform Events](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/health-platform-events-parent.md)**  


    Use the ApplnFormAppealStsChgEvnt platform event to notify subscribers when the status of the Financial Assistance Program’s appeal changes. Use the CareBnftVrfyRqstStsChgEvent platform event to notify subscribers when the status of care benefit verify request changes.

-   **[Working With Electronic Health Records](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hl7.md)**  


    HL7 (Health Level Seven) is a standard for exchanging electronic health records (EHR). You can parse EHR data transmitted via HL7 data messages and store it in Salesforce.

-   **[Emergency Response Management](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/erm-hc-dev-guide-overview.md)**  


    Use the objects, fields, and metadata that extend Salesforce for Emergency Response Management.

-   **[Apex Reference](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-apex-reference.md)**  


    This Apex reference goes into detail about the built-in Apex classes, interfaces, methods, or enums for Health Cloud.

-   **[Health Cloud Business APIs](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-business-apis.md)**  


    Use the Health Cloud Business APIs for building integrations with Health Cloud or for creating custom UI components. The APIs wrap complex business logic by executing multiple tasks within a single API call. They aim to fulfill business use cases specific to the healthcare industry, such as enrolling patients into a care program or creating requests for prior authorizations. To use these APIs, you are not required to understand the underlying healthcare data model. Most of the APIs are RESTful APIs, but a few are also available through Apex classes and methods.

-   **[Health Cloud Tooling API Objects](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-tooling-api-parent.md)**  


    Tooling API exposes metadata used in developer tooling that you can access through REST or SOAP. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata. For more information about Tooling API objects and to find a complete reference of all the supported objects, see **[Introducing Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm)**.

-   **[Health Cloud Standard Invocable Actions](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-parent.md)**  


    Manage healthcare facilities using invocable actions. For more information on standard invocable actions, see **[REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_actions_invocable_standard.htm)** and **[Actions Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_intro.htm)**.

-   **[Metadata Types](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-metadata-types.md)**  

-   **[Health Cloud FHIR APIs](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-fhir-apis-overview.md)**  


    Use Salesforce Healthcare API to securely connect and interact with a system that uses Fast Health Interoperability Resources (FHIR) APIs.

-   **[MuleSoft Direct Integrations](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-mulesoft-direct-integrations.md)**  


    Use the Salesforce integration apps that are out-of-the-box integration templates with pre-built transformations that can be used to integrate Health Cloud with external systems. These integration apps are available in MuleSoft Exchange.

-   **[API End-of-Life Policy](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-api-rest-eol.md)**  

-   **[Health Cloud Managed Package](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-managed-package.md)**  


    Health Cloud originally started out as a managed package that was installed on the core Salesforce platform. Over the years, Health Cloud has gradually moved away from distributing new features through the managed packaged, and instead has built its features directly on the core Salesforce platform.


