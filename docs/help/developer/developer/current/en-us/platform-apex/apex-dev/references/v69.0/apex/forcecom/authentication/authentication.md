---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9da08e07d066675eacd8f0f594d80d964582a44fd4e1c57c4b262a7ad4e16fd
title: Authentication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/authentication/authentication.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/authentication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09e31d8b67b4b3caca316f5daa16ae82ec816c2ba4e4f8f18c6ad42b43d49123
products:
  - Salesforce Platform
---

# Authentication

Salesforce provides various ways to authenticate users. Build a combination of authentication methods to fit the needs of your org and your users’ use patterns.

- **[Create a Custom Authentication Provider Plug-in](https://developer.salesforce.com/docs/platform/apex-dev/references/authentication/authproviderplugin.md)**


    You can use Apex to create a custom OAuth-based authentication provider plug-in for single sign-on (SSO) to Salesforce.

- **[OAuth 2.0 Token Exchange Handler Examples](https://developer.salesforce.com/docs/platform/apex-dev/references/authentication/token-exchange-handler.md)**


    Sometimes you want to integrate Salesforce into a complex system where you have a primary app, a central identity provider, and multiple other apps and microservices. In this model, users log in to the primary app via the identity provider and access data provided by the other apps and microservices. To fit Salesforce into this model as one of the apps providing data, use the OAuth 2.0 token exchange flow, which implements an Apex token exchange handler.
