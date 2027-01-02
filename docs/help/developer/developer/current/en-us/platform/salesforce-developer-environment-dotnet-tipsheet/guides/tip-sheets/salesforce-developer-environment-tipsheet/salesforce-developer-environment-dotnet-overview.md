---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d5273407d4dda72136b3ef9d9f666b4ccc5826f023f68bd8e6274c058faa642
title: Setting Up Your .NET Developer Environment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-developer-environment-dotnet-tipsheet/guides/tip-sheets/salesforce-developer-environment-tipsheet/salesforce-developer-environment-dotnet-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-developer-environment-dotnet-tipsheet/guide/salesforce-developer-environment-dotnet-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71ba793f22dd660fe216899b18fb2d49047df78cf0123ae139606cb3797d53f1
products:
  - Salesforce Platform
---

# Setting Up Your .NET Developer Environment

This tipsheet describes how to set up your local environment so that you can start using Salesforce APIs, such as SOAP API or REST API.

**note:** If you're setting up a local environment to develop Salesforce applications using Apex and custom Metadata API components, take a look at the [Salesforce Extensions for Visual Studio Code](https://github.com/forcedotcom/salesforcedx-vscode).

This tipsheet focuses on tools and configurations you need to set up your local development system. It assumes you already have a working Salesforce organization with the API Enabled permission. API is enabled by default on Developer Edition, Enterprise Edition, Unlimited Edition, and Performance Edition organizations.

To create a Developer Edition org, go to [developer.salesforce.com/signup](https://developer.salesforce.com/signup) and follow the instructions for signing up for a Developer Edition organization.

If you have a Salesforce organization you can use for development but need to set up a sandbox for development and testing, see [Deploy Enhancements from Sandboxes](https://help.salesforce.com/articleView?id=deploy_sandboxes_parent.htm) in Salesforce Help.

-   **[Installing Microsoft Visual Studio](https://developer.salesforce.com/docs/platform/salesforce-developer-environment-dotnet-tipsheet/guide/salesforce-developer-environment-visualstudio.md)**  


    You’ll need to install Microsoft Visual Studio to use Salesforce APIs. Visual Studio is a development environment that enables you to create robust .NET applications.

-   **[Picking a Path Based on Which API You Use](https://developer.salesforce.com/docs/platform/salesforce-developer-environment-dotnet-tipsheet/guide/salesforce-developer-environment-dotnet-roadmap.md)**  


    The next steps for setting up your development environment depend on which Salesforce API you want to use.

-   **[Download Developer WSDL Files (WSDL-Based APIs)](https://developer.salesforce.com/docs/platform/salesforce-developer-environment-dotnet-tipsheet/guide/salesforce-developer-environment-download-wsdl.md)**  


    Salesforce Web Services Definition Language (WSDL) files provide API details that you use in your developer environment to make API calls.

-   **[Verify the WSDL Environment (WSDL-Based APIs)](https://developer.salesforce.com/docs/platform/salesforce-developer-environment-dotnet-tipsheet/guide/salesforce-developer-environment-verify-dotnet-wsdl.md)**  


    You can verify your developer environment with a simple C\# test application in Visual Studio.

-   **[Setting Up External Client App Access (REST-Based APIs)](https://developer.salesforce.com/docs/platform/salesforce-developer-environment-dotnet-tipsheet/guide/salesforce-developer-environment-remoteaccess.md)**  


    Because Salesforce REST APIs use OAuth authentication, create an external client app to integrate your application with Salesforce.

-   **[Verify the REST Environment (REST-Based APIs)](https://developer.salesforce.com/docs/platform/salesforce-developer-environment-dotnet-tipsheet/guide/salesforce-developer-environment-verify-dotnet-rest.md)**  


    You can verify your developer environment with a simple C\# test application in Visual Studio.


