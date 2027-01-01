---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42b0ed72b2ebe50c431924dd679a5b413a83d57dd40eb2ffb337407153d53b1b
title: Create Auth Providers and Named Credentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/safety_cloud_auth_provider_creds.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.safety_cloud_auth_provider_creds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28977eac984ccbb86e78cd8db7fadc23d0740ccff6d39f5bfedd0d5cea35a437
description: Safety Cloud comes with named credentials and Auth Providers for ixlayer, eMed, Senneca, and RainFocus.
products:
  - Salesforce Platform
release: "264"
---
# Create Auth Providers and Named Credentials

Safety Cloud comes with named credentials and Auth Providers for ixlayer, eMed, Senneca, and RainFocus.

Auth Providers allow third parties to access your organization from external services, typically through API integrations. Named credentials specify the URL of a callout endpoint and its required authentication parameters for third-party integrations in one definition.

For example, Safety Cloud can use [RainFocus](https://rainfocus.com/) to manage the event registration, [Marketing Cloud Engagement](https://www.salesforce.com/marketing/engagement/) to send confirmation and status update emails, and [Senneca](https://www.sennecadx.com/) for COVID-19 testing services.

To set up the service integrations, an admin updates the Auth Provider record with authentication property values from the third party. For example, the admin updates the Auth Provider record with the Auth Provider Id, Consumer Key/Secret, and Endpoint URL from the third party.

If you plan on using third-party services for COVID-19 testing or event registration, you must enter your organization’s credentials to connect to those services.

Complete these steps to create Auth Providers and named credentials.

1. To create Auth Providers:
    1. From Setup, in the Quick Find box, enter Auth. Providers, and then select **Auth. Providers**.
    2. Click **New**, and then select Salesforce for the **Provider Type**.
    3. Click **Save**, and then fill out the form with authentication property values from the third party.
    4. Save your work.
2. To create named credentials:
    1. From Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials**.
    2. Click **New Named Credential**, and then fill out the page with the callout endpoint’s URL and authentication parameters.
    3. Save your work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-vaccine_cloud-264-0-0-production-enus/efba81cf-4df2-478b-9074-4524c9b354ed/images/icon_example.png)

Example

Senneca Username and Password Example

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Label:</td><td class="slds-cell-wrap"><kbd>Senneca API</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Name:</td><td class="slds-cell-wrap"><kbd>Senneca_API</kbd></td></tr><tr class=""><td class="slds-cell-wrap">URL:</td><td class="slds-cell-wrap"><var>[URL for the Senneca External System]</var></td></tr><tr class=""><td class="slds-cell-wrap">Identity Type:</td><td class="slds-cell-wrap"><kbd>Named Principal</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Authentication Protocol:</td><td class="slds-cell-wrap"><kbd>Password Authentication</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Username:</td><td class="slds-cell-wrap"><var>[Your Integration Username]</var></td></tr><tr class=""><td class="slds-cell-wrap">Password:</td><td class="slds-cell-wrap"><var>[Your Integration Password]</var></td></tr><tr class=""><td class="slds-cell-wrap">Generate Authorization Header:</td><td class="slds-cell-wrap"><kbd>No</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Allow Merge Fields in HTTP Header</td><td class="slds-cell-wrap"><kbd>Yes</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Allow Merge Fields in HTTP Body:</td><td class="slds-cell-wrap"><kbd>Yes</kbd></td></tr></tbody></table>

RainFocus Username and Password Example

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Label:</td><td class="slds-cell-wrap"><kbd>Rainfocus API</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Name:</td><td class="slds-cell-wrap"><kbd>Rainfocus_API</kbd></td></tr><tr class=""><td class="slds-cell-wrap">URL:</td><td class="slds-cell-wrap"><kbd>https://events.rainfocus.com</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Identity Type:</td><td class="slds-cell-wrap"><kbd>Named Principal</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Authentication Protocol:</td><td class="slds-cell-wrap"><kbd>Password Authentication</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Username:</td><td class="slds-cell-wrap"><var>[Your Integration Username]</var></td></tr><tr class=""><td class="slds-cell-wrap">Password:</td><td class="slds-cell-wrap"><var>[Your Integration Password]</var></td></tr><tr class=""><td class="slds-cell-wrap">Generate Authorization Header:</td><td class="slds-cell-wrap"><kbd>Yes</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Allow Merge Fields in HTTP Header</td><td class="slds-cell-wrap"><kbd>Yes</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Allow Merge Fields in HTTP Body:</td><td class="slds-cell-wrap"><kbd>Yes</kbd></td></tr></tbody></table>

Cvent OAuth 2.0 Example

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Label:</td><td class="slds-cell-wrap"><kbd>Cvent API</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Name:</td><td class="slds-cell-wrap"><kbd>Cvent_API</kbd></td></tr><tr class=""><td class="slds-cell-wrap">URL:</td><td class="slds-cell-wrap"><kbd>https://api-platform-sandbox.cvent.com/ea</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Identity Type:</td><td class="slds-cell-wrap"><kbd>Named Principal</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Authentication Protocol:</td><td class="slds-cell-wrap"><kbd>OAuth 2.0</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Username:</td><td class="slds-cell-wrap"><var>[Lookup to Auth. Provider]</var></td></tr><tr class=""><td class="slds-cell-wrap">Password:</td><td class="slds-cell-wrap"><kbd>[Access Level for Third-Party]</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Generate Authorization Header:</td><td class="slds-cell-wrap"><kbd>Yes</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Allow Merge Fields in HTTP Header</td><td class="slds-cell-wrap"><kbd>Yes</kbd></td></tr><tr class=""><td class="slds-cell-wrap">Allow Merge Fields in HTTP Body:</td><td class="slds-cell-wrap"><kbd>Yes</kbd></td></tr></tbody></table>