---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a84ffbf19f2fd4f7f251ebfd7f81bbddad10e142e4191b39b71dbe597e7aebd
title: Configure Callout Settings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/callouts/dynamic-revenue-orchestrator-callout-configuration-steps.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/dynamic-revenue-orchestrator-callout-configuration-steps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 197eca84e38d047123835d988a10b3d2d6deeb33e8a37a796cef837b45e568be
products:
  - Revenue Cloud
---

# Configure Callout Settings

Before you set up a callout provider, configure the callout settings. The settings include the creation of a named credential and an external credential, the creation of an integration definition, and the configuration of a fulfillment step definition.

Meet these prerequisites before you configure the callout settings.

|Required Editions|
|-----------------|
|Available in: **Developer**, **Enterprise**, and **Unlimited** Editions|

|User Permissions Needed| |
|-----------------------|--|
|To create authenticated callouts:|External Credentials Principal Access Permission|

-   Configure named and external credentials to define access to an external system. Specify a named credential as the callout endpoint and an external credential to configure the authentication protocol.

    See [Create Named Credentials and External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_named_creds_and_ext_creds.htm&type=5).

-   Create integration definitions to connect Salesforce with an external system. Integration definitions use APIs to perform operations in both Salesforce and the external system. You can create Apex Defined, External Services Defined, or Standard integration definitions.

    See [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5).

-   Define a fulfillment step with `Callout` as the step type. Additionally, set the integration definition name and integration user.

    See [Callout Fulfillment Step](https://help.salesforce.com/s/articleView?id=ind.dro_callout.htm&type=5).


