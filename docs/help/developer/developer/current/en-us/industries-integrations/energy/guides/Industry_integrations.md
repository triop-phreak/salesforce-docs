---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccd97f0fad6ae934f2bbaf7fca5e78e559818eed36008d386bd866c1f6a36851
title: Get Started with MuleSoft Direct for Energy Cloud
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/energy/guides/Industry_integrations.md
canonical_url: https://developer.salesforce.com/docs/industries/energy/guide/Industry_integrations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39e45d9b76c7008c338c9d16156cb67c3b788013cfeeb8b2c62a0cb95382ee58
products:
  - Energy and Utilities
---
# Get Started with MuleSoft Direct for Energy Cloud

The integration assets are out-of-the-box templates with pre-built transformations that can be used to integrate with external systems.

The Energy and Utilities Cloud integration asset supports these flows:

- Create customers, accounts, contracts, premises, service points, and account hold requests.
- Request previous meter readings and add meter readings.
- Request rebill and billing adjustments.
- Request customer's financial adjustments, transactions, payments, account balance, bills, and bill line items.

To view the Energy and Utilities Cloud integration asset and its details, see [MuleSoft Exchange](https://anypoint.mulesoft.com/exchange/org.mule.examples/energy-powercloud-impl/minor/1.0/).

## Prerequisites

To access MuleSoft Direct integrations, you must have a MuleSoft instance. The pre-built integrations are deployed in your MuleSoft instance to enable extensibility.

If you're using CME managed package, complete these prerequisites.

- Install the Energy and Utilities data pack which is a collection of Integration Procedures, which enables the functionality required for integration.

  - Before you begin, find out which flavor of OmniStudio your org uses. See [What OmniStudio Flavor Does My Org Use](https://help.salesforce.com/s/articleView?id=ind.energy_What_OmniStudio_Flavor_Does_My_Org_Use.htm). To know more about the versions of OmniStudio, see [Considerations for Using OmniStudio](https://help.salesforce.com/s/articleView?id=ind.energy_Considerations_for_Using_OmniStudio.htm).
  - For orgs using OmniStudio for Vlocity, install the [API_Suite_Datapack_OS_OFF.json](https://github.com/Salesforce-Industries-Process-Library/Energy-Utilities-Cloud-Integration-API-Suite/blob/main/API_Suite_Datapack_OS_OFF.json) datapack.
  - For orgs using OmniStudio Standard, install the [API_Suite_Datapack_OS_ON.json](https://github.com/Salesforce-Industries-Process-Library/Energy-Utilities-Cloud-Integration-API-Suite/blob/main/API_Suite_Datapack_OS_ON.json) datapack.

- Assign the EnergyAndUtilitiesCloud org permission.
- Assign the EAndUCloudMuleSoftIntegrationPsl permission set license and the EAndUCloudMuleSoftIntegration permission set.

## Use MuleSoft Direct Integrations

Use MuleSoft Direct in your Salesforce org to connect your Salesforce and MuleSoft instances and to automate the deployment of the integration apps. After deploying the app in your MuleSoft instance, you can extend the app in MuleSoft AnyPoint Platform to complete your business needs.

Watch this video to understand how you can connect Salesforce and MuleSoft instance and turn on the integrations.


### 1. Accept the Terms and Conditions

Before you use the MuleSoft Direct integrations, you must read and accept the terms and conditions of usage and enable access to them. See [Enable Access to MuleSoft Direct Integrations](https://help.salesforce.com/s/articleView?id=sf.access_integrations.htm&type=5).

### 2. Connect Your Salesforce and MuleSoft Instances

Securely connect your Salesforce and MuleSoft instance by logging in to your MuleSoft Anypoint Platform account or by using the credentials from a connected app in your MuleSoft instance. See [Connect Your Salesforce and MuleSoft Instances](https://help.salesforce.com/s/articleView?id=sf.connect_to_mulesoft_instance.htm&type=5).

### 3. Discover Available Assets

Explore the different [Energy and Utilities Cloud Integration APIs](https://anypoint.mulesoft.com/exchange/org.mule.examples/energy-powercloud-impl/minor/1.0/).

### 4. Enable Integrations

Turn on an integration to configure and deploy an instance of the integration and its dependent apps in your MuleSoft instance. Enable an integration multiple times to create multiple instances of the same integration. See [Enable Integrations](https://help.salesforce.com/s/articleView?id=sf.enable_integration_assets.htm&type=5).

### 5. Extend Your Integration App

After you deploy an integration app in your MuleSoft instance, you can extend the app in Anypoint Studio to meet your business needs. See [Extend your Integration App](https://help.salesforce.com/s/articleView?id=sf.extend_your_application.htm&type=5).

After the integration asset is deployed, Salesforce creates a named credential for the integration instance. The named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. See [Named Credentials](https://help.salesforce.com/s/articleView?id=sf.named_credentials_about.htm&type=5) in _Salesforce Help_.
