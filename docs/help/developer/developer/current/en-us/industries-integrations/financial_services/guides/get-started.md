---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afa1d1791c886f2f22bcdb55ce58c9fa59972435c652d5c533aa7aa42f3c0fb7
title: Get Started with Agentforce Financial Services Integrations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/financial_services/guides/get-started.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc/guide/get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d88c8b4168d67b6239281c00461fda46835dc3b9b1f3b3bb8b81c7bb4205fbad
products:
  - Financial Services
---
# Get Started with Agentforce Financial Services Integrations

**Note:** Financial Services Cloud is now Agentforce Financial Services. You may see references to Financial Services Cloud in Salesforce applications and documentation.

Salesforce provides integration apps for integrating Agentforce Financial Services (formerly Financial Services Cloud) with external banking systems. The integration apps are templates with prebuilt transformations that are deployed on MuleSoft.

Agentforce Financial Service integration apps follow the BIAN canonical model. BIAN designs are canonical, meaning they can be consistently interpreted by any bank in many different implementation situations. To learn more about BIAN, see [Introduction to BIAN](https://bian.org/).

Watch this video to understand how you can connect Salesforce and MuleSoft instance and turn on the integrations.


### Prerequisite

To access the integration apps, you must have a MuleSoft subscription.

## 1. Accept the Terms and Conditions

Before you use MuleSoft Direct Integrations, you must read and accept the terms and conditions of usage and enable access to them. See [Enable Access to MuleSoft Direct Integrations](https://help.salesforce.com/s/articleView?id=sf.access_integrations.htm&type=5).

## 2. Connect Your Salesforce and MuleSoft Instances

Securely connect your Salesforce and MuleSoft instance by logging in to your MuleSoft Anypoint Platform account or by using the credentials from a connected app in your MuleSoft instance. See [Connect Your Salesforce and MuleSoft Instances](https://help.salesforce.com/s/articleView?id=sf.connect_to_mulesoft_instance.htm&type=5).

## 3. Discover Available Assets

Learn the different types of [financial service integration apps](https://developer.salesforce.com/docs/industries/fsc/guide/mulesoft-direct-integrations.md) available in MuleSoft Exchange and when to use them.



## 4. Enable Integrations

Turn on an integration to configure and deploy an instance of the integration and its dependent apps in your MuleSoft instance. Enable an integration multiple times to create multiple instances of the same integration. See [Enable Integrations](https://help.salesforce.com/s/articleView?id=sf.enable_integration_assets.htm&type=5).

## 5. Extend Your Integration App

After you deploy an integration app in your MuleSoft instance, you can extend the app in Anypoint Studio to meet your business needs. See [Extend your Integration App](https://help.salesforce.com/s/articleView?id=sf.extend_your_application.htm&type=5).

After the integration asset is deployed, Salesforce creates a named credential for the integration instance. The named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. See [Named Credentials](https://help.salesforce.com/s/articleView?id=sf.named_credentials_about.htm&type=5) in _Salesforce Help_.
