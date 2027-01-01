---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bf495d4abbebfbf22ce1c4923baca2ebfad298f67892adae6c4feeba25e1696
title: Secure Identity for the Internet of Things
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/remoteaccess_identity_iot.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.remoteaccess_identity_iot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28ca93ba3465e8775315cce472de2574e88d38e614fa4b8cb562ae179c7e7f0c
description: Asset tokens are an open-standards-based JWT authentication token for verifying and securing requests from connected devices. They identify the device to a backend service that processes the stream of data and events from the device. They allow registration of device data with the Salesforce platform and linking it to Salesforce CRM data about the customer, account, or contact, helping you to act on behalf of the customer. You can even support custom business processes using asset token events. Asset tokens enable more proactive support and more predictive engagement with your customers, on an unprecedented scale.
products:
  - Salesforce Platform
release: "264"
---
# Secure Identity for the Internet of Things

Asset tokens are an open-standards-based JWT authentication token for verifying and securing requests from connected devices. They identify the device to a backend service that processes the stream of data and events from the device. They allow registration of device data with the Salesforce platform and linking it to Salesforce CRM data about the customer, account, or contact, helping you to act on behalf of the customer. You can even support custom business processes using asset token events. Asset tokens enable more proactive support and more predictive engagement with your customers, on an unprecedented scale.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;type=5&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

For example, let’s say that your customer purchases a connected device and registers an account with your support community. Your company offers an app, such as a mobile app or a provisioning gateway, that acts as an agent for device registration. The app allows the user to connect to the device, log in to your support community, and register the device. Your community issues an asset token that identifies the device to your backend cloud service.

After registration, the device can operate independently of the app, routinely sending data about its state and operations to your backend service. If the backend proactively detects an abnormal behavior or state, indicating an issue or potential issue, it automatically creates a case. The case is associated with the asset, which is tied directly to the customer’s contact record and your company’s support process. The device can also signal that resources such as ink toner are running low, predicting potential new opportunities to market and sell.

This diagram shows how asset tokens are issued, verified, and used to secure calls to backend services for a connected device. Detailed steps follow.

![Asset token issuance, verification, and usage for a connected device](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/remoteaccess_oauth_asset_token_overview.png)

## Requesting and Issuing Asset Tokens

- (1) The app that interacts with your device requests an access token for API access. The app can be any application, such as a mobile app or a provisioning gateway, that serves as a bridge between the device and Salesforce.
- (2) Salesforce returns the access token.
- (3) The app communicates with your device to request metadata, which can include a name, device ID, serial number, public key, or custom attributes.
- (4) The device returns the requested metadata.
- (5) The app sends its access token and device metadata to Salesforce, requesting an asset token.
- (6) Salesforce verifies the authenticity of the request and the authorization of the app and user.
- (7) Salesforce publishes an asset token event record and attempts to associate the device with an existing or new asset in the Service Cloud. If you’ve subscribed to receive platform events in Apex triggers to support custom business processes, they execute.
- (8) Salesforce returns the asset token to the app.
- (9) The app has now registered the asset and provides the asset token to the device, which can now operate independently from the app.

## Authorizing Device Access with Asset Tokens

- (1) The device presents its data or event to your backend service along with the asset token. The backend service provides device functionality such as gathering telemetry data, monitoring device performance, and acting on behalf of the user.
- (2) Your backend service requests the public key from Salesforce.
- (3) Salesforce returns the device-specific public key.
- (4) Your backend service validates the asset token and determines whether the device is authorized for the requested operation.
- (5) Optionally, your backend service can use the asset token to identify the Salesforce account or contact who owns the device.

- **[Prerequisites for Implementing Asset Tokens](https://help.salesforce.com/s/articleView?id=platform.remoteaccess_asset_token_prerequisites.htm&release=264.0.0&type=5)**  
    Complete the required and recommended prerequisites for asset tokens.
- **[Using and Validating Asset Tokens](https://help.salesforce.com/s/articleView?id=platform.remoteaccess_asset_token_using_validating.htm&release=264.0.0&type=5)**  
    After Salesforce issues an asset token, the device presents its data or event to your backend service along with the asset token. Your backend service validates the asset token and determines whether the device is authorized for the requested operation. Common methods for securing communications between the device and your backend service are the bearer token sequence and the JWT bearer token exchange sequence. Use standard open-source libraries to validate asset token JWTs.
- **[Proof-of-Possession for Asset Tokens](https://help.salesforce.com/s/articleView?id=platform.remoteaccess_asset_token_pop.htm&release=264.0.0&type=5)**  
    If you construct an actor token holding the public key of your asset and sign it with your asset’s private key, Salesforce binds that public key into your asset token. This pattern allows for what’s known as Proof-of-Possession or Holder of Key. The asset can prove that it holds the private key corresponding to the public key that Salesforce binds into the `cnf` claim during issuance. Proof-of-Possession helps provide greater assurance that the token is being presented by the actual asset it was issued to.