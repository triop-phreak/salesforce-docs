---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f658c552d24f12279336ef2aedaee69e955be1e36757e5f01d2cc1003682e545
title: Security
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-community-manager/security.md
canonical_url: https://docs.mulesoft.com/api-community-manager/security
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 879d4e91fb9e3cd6fab78f26da9000a5814a826d6ab40a4ef9894ae4079bd2fe
description: MuleSoft Documentation Site
products:
  - API Community Manager
latest: true
---
---
product: API Community Manager
---

# Security

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint API Community Manager uses the same secure hardware, backup, disaster recovery, and
business continuity systems as Salesforce and Anypoint Platform.

API Community Manager is part of Anypoint Platform and each member user of the API Community Manager
portal has an identity in Anypoint Platform. This identity is also used as their API Community
Manager account.

All connections between API Community Manager and related systems, such as Salesforce and Anypoint
Exchange, are encrypted with Transport Layer Security (TLS).

During initial configuration, you can set API Community Manager to use a third party single sign-on
(SSO) provider, such as Okta, for member connections to both Anypoint Platform and Salesforce
systems.

Anypoint Access Management configures [Identity Management](https://docs.mulesoft.com/access-management/external-identity)
for single sign-on (SSO) in MuleSoft, and supports
[LDAP](https://docs.mulesoft.com/access-management/ldap-configuration-index) and other standards.

Anypoint API Manager applies [policies](https://docs.mulesoft.com/mule-gateway/policies-included-overview) to APIs for
security, and supports [OAuth 2.0](https://docs.mulesoft.com/api-manager/latest/mule-oauth-provider-landing-page) and other
standards.

If you discover a security vulnerability, follow the steps in
[How to Report Vulnerabilities or Security Issues on MuleSoft Products](https://help.salesforce.com/s/articleView?id=001115824&type=1)
to send a report to [Salesforce Security](https://security.salesforce.com/contact) with detailed
steps to reproduce the vulnerability.

## See Also

- [Salesforce Security](https://security.salesforce.com/)
