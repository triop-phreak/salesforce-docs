---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41dc139dafc5a884a5de7afdaeb3a09bcb35c1e9bf166eb8acf4e0614c798acd
title: Authentication, Security, and Identity in Mobile Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/intro-oauth.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/intro-oauth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 664e71a6fec8de7eb09bdc123db8786ccb702aaca4e822f8d630a69c24ba8559
products:
  - Mobile App
---
# Authentication, Security, and Identity in Mobile Apps

Secure authentication is essential for enterprise applications running on mobile devices. OAuth 2.0, the industry-standard protocol, enables secure authorization for access to a customer’s data, without handing out the username and password. It is often described as the valet key of software access. A valet key restricts access to certain features of your car. For example, a parking attendant can’t open the trunk or glove compartment using a valet key.

Mobile app developers can quickly and easily embed the Salesforce OAuth 2.0 implementation. The implementation uses an HTML view to collect the username and password, which are then sent to the server. The server returns a session token and a persistent refresh token that are stored on the device for future interactions. Starting in Mobile SDK 14.0, apps can obtain DPoP-bound tokens that can't be replayed without a key held on the device. See [OAuth 2.0 Demonstrating Proof of Possession (DPoP)](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-dpop.md).

A Salesforce external client app or connected app is the primary means by which a mobile app connects to Salesforce. An external client app or connected app gives both the developer and the administrator control over how the app connects and who has access. For example, an external client app or connected app can restrict access to a set of customers, set or relax an IP range, and so on.
