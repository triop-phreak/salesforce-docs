---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d2cb64e1788e99eebf500a3944022e0a49064f12dc87fb1459b79e1e5cbd260
title: Picking a Path Based on Which API You Use
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-developer-environment-tipsheet/guides/tip-sheets/salesforce-developer-environment-tipsheet/salesforce-developer-environment-roadmap.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-developer-environment-tipsheet/guide/salesforce-developer-environment-roadmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f7b3873c2acd13cc4c386cb9d5bb472c594d16cc3e2cb2dfe715f0de632e7bd
products:
  - Salesforce Platform
---

# Picking a Path Based on Which API You Use

The next steps for setting up your development environment depend on which Salesforce API you want to use.

To use SOAP API or CRUD-based Metadata API, or any other WSDL-based Salesforce API, complete the steps in the following tasks.

-   [Install the Web Services Connector (WSDL-Based APIs)](https://developer.salesforce.com/docs/platform/salesforce-developer-environment-tipsheet/guide/salesforce-developer-environment-wsc.md)
-   [Download Developer WSDL Files (WSDL-Based APIs)](https://developer.salesforce.com/salesforce-developer-environment-dotnet-tipsheet/guides/tip-sheets/salesforce-developer-environment-tipsheet/salesforce-developer-environment-download-wsdl.md)
-   [Generating Java Stub Files (WSDL-Based APIs)](https://developer.salesforce.com/docs/platform/salesforce-developer-environment-tipsheet/guide/salesforce-developer-environment-java-stubs.md)
-   [Verify the WSDL Environment (WSDL-Based APIs)](https://developer.salesforce.com/docs/platform/salesforce-developer-environment-tipsheet/guide/salesforce-developer-environment-verify-wsdl.md)

To use REST API, Bulk API, Connect REST API, or any other REST-based Salesforce API, complete the steps in the following tasks.

-   [Installing HttpClient and JSON Frameworks (REST-Based APIs)](https://developer.salesforce.com/docs/platform/salesforce-developer-environment-tipsheet/guide/salesforce-developer-environment-httpclient.md)
-   [Setting Up External Client App Access (REST-Based APIs)](https://developer.salesforce.com/salesforce-developer-environment-dotnet-tipsheet/guides/tip-sheets/salesforce-developer-environment-tipsheet/salesforce-developer-environment-remoteaccess.md)
-   [Verify the REST Environment (REST-Based APIs)](https://developer.salesforce.com/docs/platform/salesforce-developer-environment-tipsheet/guide/salesforce-developer-environment-verify-rest.md)

Tooling API provides both SOAP and REST-based interfaces, so depending on your needs, you can set up your environment by using one of the paths above.

Streaming API requires installing additional Java frameworks for supporting push technology. See [Example: Subscribe to and Replay Events Using a Java Client (EMP Connector)](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/code_sample_java_client_intro.htm) in the *Force.com Streaming API Developer’s Guide*.

