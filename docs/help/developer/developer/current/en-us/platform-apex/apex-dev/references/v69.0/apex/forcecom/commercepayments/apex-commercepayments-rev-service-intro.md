---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6278648c53b3b7e40899910b3f165d74c9a663b084f0b65f3464fda6b5c851f4
title: Payment Authorization Reversal Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/commercepayments/apex-commercepayments-rev-service-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-commercepayments-rev-service-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2028eebd65123b01a35fbbb2a81ee2a824e24ac7d91acf82c5ffbd94e5cc141
products:
  - Salesforce Platform
---

# Payment Authorization Reversal Service

An authorization reversal is a transaction that negates an authorization by releasing the hold on funds in a customer’s payment method.

- **[Authorization Reversal Apex Class Implementation](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-rev-service-apex-imp.md)**


    The Authorization Reversal Service uses the `AuthorizationReversalRequest` and `AuthorizationReversalResponse` classes to manage the creation and storage of authorization reversal information. Implement these classes in your payment gateway adapter.

- **[Payment Authorization Reversal Service API](https://developer.salesforce.com/docs/platform/apex-dev/references/commercepayments/apex-commercepayments-rev-service-api.md)**


    An authorization reversal is a transaction that negates an authorization by releasing the hold on funds in a customer’s payment method. Use the authorization reversal service to provide users with the ability to reverse an outstanding payment authorization.
