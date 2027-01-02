---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa93d7092f541d75a44f95a8f94a79660ff71de931833becaf51c1cb1ee99f9b
title: API Access in Group and Professional Editions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/dev-packages-api-access.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/dev-packages-api-access.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89ebb7096bcdd5c313837643176e62fd7164265a197d95932d075e87f90aa2e7
products:
  - AppExchange
---

# API Access in Group and Professional Editions

API access isn't normally supported in Group and Professional Edition orgs. However, after your app passes the security review, you’re eligible to use some APIs for building composite applications.

-   Currently, the standard Data SOAP and REST APIs are supported for Group and Professional Edition apps. Metadata API is supported in Professional Edition apps. To request API access, follow the instructions in [Request an API Token for Your Solution](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-request-api-token.md). You can also contact Salesforce to allowlist a connected app to use REST API in Group and Professional Edition orgs.
-   Other APIs, such as the Bulk API 2.0 and Apex methods exposed as SOAP web services, remain unavailable.
-   You can enable REST-based web services by using connected app consumer allowlisting.
-   You can enable SOAP-based web services, including Metadata API, by using an API token called a client ID. Append the client ID to your SOAP headers in integration calls. With this special key, your app can make calls to Group and Professional Edition orgs for Data API and Professional Edition orgs for Metadata API, even if the customer doesn't have API access.

The client ID has these properties.

-   You can't use the client ID with the AJAX Toolkit in custom JavaScript, S-controls, or anywhere in your app where its value is exposed to the end customer.
-   For development purposes, GE and PE orgs created via the Environment Hub already have Metadata API and SOAP API (Data API) enabled. You can then develop and test your app before the security review. After your app passes security review and you obtain an API token, test your app again to make sure that it’s working correctly.
-   The client ID grants Group and Professional Edition access to SOAP API, and Professional Edition access to Metadata API. With Metadata API, you can dynamically create various components that you typically create in Setup. For instance, you can create a custom field dynamically in a Professional Edition org with the API token.

This table shows which APIs are accessible when using Group Edition (GE) and Professional Edition (PE) with specific methods of access.

|API|Access to GE and PE|
|---|-------------------|
|Web Services (SOAP)|Yes, with token|
|Apex methods exposed as web services (SOAP)|No|
|Web services (REST)|Yes, with connected app consumer allowlisting|
|Apex methods exposed as web services (REST)|Yes, with connected app consumer allowlisting|
|Connect REST API|Yes|
|Metadata API|Yes, with token|
|Bulk API 2.0|No|
|Data Loader tool (uses SOAP web services)|No, can’t set the token|

