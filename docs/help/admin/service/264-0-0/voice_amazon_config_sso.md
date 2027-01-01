---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d1f83e38125cd303dd2a537fd3b58685507b89767fd064ee0fba8f3ec237911
title: Configuring Single Sign-On (SSO) with Amazon Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_amazon_config_sso.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_amazon_config_sso.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b32ee32b631674b89f8a16fe8deb180bad8bfa3d8483c2b9b9589f3648cf957
description: Set up single sign-on between Salesforce and Amazon to allow users to log in to Salesforce once and then be automatically logged in to Amazon using the same credentials.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configuring Single Sign-On (SSO) with Amazon Connect

Set up single sign-on between Salesforce and Amazon to allow users to log in to Salesforce once and then be automatically logged in to Amazon using the same credentials.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

For Salesforce Voice with Amazon Connect or Salesforce Voice with Partner Telephony from Amazon Connect each Salesforce Voice contact center comes with these default behaviors:

- One Amazon Connect user is created for each Salesforce user (rep or supervisor) that you add to the Salesforce Voice contact center.
- Salesforce Voice manages users in Salesforce orgs only. Salesforce doesn’t manage users in Amazon Connect. For example, deactivating a user in Salesforce doesn’t deactivate them from Amazon Connect.

For each contact center you create, Salesforce creates an Amazon Connect instance with the following default SSO configuration:

- Amazon is the service provider.
- Salesforce is the identity provider (IdP). As the IdP, Salesforce authenticates users and provides credentials to Amazon, the requesting service provider. Salesforce Voice references Salesforce users as the source of truth for identities.
- Salesforce Voice and Amazon Connect support SAML 2.0-based authentication.
- Salesforce automatically adds the Salesforce Single Sign-On external client app to the Salesforce Voice permission set. Salesforce assigns the permission set to all users selected as contact center admins when the center is created. Any logged in Salesforce user with the Salesforce Voice permission set is automatically logged into the contact center’s associated Amazon Connect instance.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important For contact centers created before the Summer '26 release, Salesforce uses connected apps for single sign-on (SSO). For these older contact centers, two Salesforce connected apps were automatically created when you created the contact center in Voice. The Single Sign-On Connected App and REST API OAuth Connected App were created and assigned a connected app permission set to your contact center admins.

## Use Cases

This section lists some possible SSO integrations for Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect.

Use only Salesforce as the identity provider for Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Use Case</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Supported?</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sign in to Salesforce and then use Salesforce Voice with the Omni-Channel softphone.</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sign in to Salesforce and then use the Amazon Connect CCP softphone.</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes with some additional configuration. Contact Salesforce Customer Support.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Use the Omni-Channel or Amazon Connect CCP softphone without signing in to Salesforce first.</td><td class="slds-cell-wrap" style="vertical-align:top;">No.</td></tr></tbody></table>

Use Salesforce plus a third party as identity providers for Amazon Connect

The user directory is maintained through the third party identity provider.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Use Case</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Supported?</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sign in to Salesforce and then use Salesforce Voice with the Omni-Channel softphone.</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sign in to Salesforce and then use the Amazon Connect CCP softphone.</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sign in via the third-party IdP and then use the Amazon Connect CCP softphone.</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes with some additional configuration. Contact Salesforce Customer Support.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sign in via the third-party IdP and then use Salesforce Voice with the Omni-Channel softphone.</td><td class="slds-cell-wrap" style="vertical-align:top;">No.</td></tr></tbody></table>

Use a third-party identity provider for Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Use Case</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Supported?</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sign in to Salesforce and then use Salesforce Voice with the Omni-Channel softphone.</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes with some additional configuration. Contact Salesforce Customer Support.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sign in to Salesforce and then use the Amazon Connect CCP softphone.</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes with some additional configuration. Contact Salesforce Customer Support.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sign in via the third-party IdP and then use the Amazon Connect CCP softphone.</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes with some additional configuration. Contact Salesforce Customer Support.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sign in via the third-party IdP and then use Salesforce Voice with the Omni-Channel softphone.</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes with some additional configuration. Contact Salesforce Customer Support.</td></tr></tbody></table>

- **[Maintain Your Managed External Client App](https://help.salesforce.com/s/articleView?id=service.voice_managed_eca.htm&release=264.0.0&type=5)**  
    When you create a contact center, Salesforce automatically generates a managed external client app (ECA) to handle your SAML single sign-on (SSO) authentication. Because Salesforce manages this external client app as part of your contact center provisioning, you can’t access or edit it from the External Client App Manager in Setup. Instead, manage all settings and policies for this app from your contact center settings.