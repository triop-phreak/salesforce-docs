---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71f7f55c6de04d0d68ce070d639bd39fe745ed75d07c3be7f4c2ab78ab0ba7f3
title: Preferred Alternatives to IP Allowlisting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_ip_allowlisting_alternatives.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_allowlisting_alternatives.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c4d358ec22dfac3edf1546a84c4d5c12df837bb6524c09aef304acbf3b90f32
description: Hyperforce runs on public cloud infrastructure, so IP addresses change often. Mutual TLS, Private Connect, and domain allowlisting stay valid when those addresses change.
products:
  - Cross Cloud
release: "264"
---
# Preferred Alternatives to IP Allowlisting

Hyperforce runs on public cloud infrastructure, so IP addresses change often. Mutual TLS, Private Connect, and domain allowlisting stay valid when those addresses change.

Domain allowlisting works for traffic from your network to Salesforce. Outbound Apex callouts to a system you control often still need an IP allowlist.

**Bi-directional connection protection**

- Implement Mutual TLS (mTLS)
- Use Salesforce Private Connect

**For connections from the customer network to Salesforce**

- Allowlist domains
- Use Service Name Indication (SNI)
- Use an Authentication Provider (optional)
- Use Connected Apps

## Implement Mutual TLS (mTLS)

Transport Layer Security (TLS) is an encryption-based connection protocol that establishes secure links from a client to a server. Mutual TLS (mTLS) goes a step further, and also establishes secure links from the server to the client. By validating the certificates of both entities _before_ establishing a connection, mTLS provides enhanced security. Customers who implement mTLS can be absolutely sure that they are connecting to Salesforce, and vice versa. mTLS can be used as an alternative to, or in combination with, domain- and IP-based allowlisting.

**Resources:**

- [Store Authentication Settings for External Systems](https://help.salesforce.com/s/articleView?id=sf.external_authentication.htm&type=5&language=en_US)
- [Two-way SSL Authentication with Certificates](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts_client_certs.htm)
- [Using Salesforce Client Certificate for Outbound Messages](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_om_outboundmessaging_setting_up.htm)

## Use Salesforce Private Connect

Customers who want to avoid using the public internet for communication between Salesforce and their Amazon Web Services (AWS) instance have the option to purchase [Salesforce Private Connect](https://help.salesforce.com/s/articleView?id=xcloud.private_connect_overview.htm&type=5&language=en_US). Salesforce Private Connect is a networking service that provides customers with a fully-managed, bi-directional, private connection between their Salesforce org and their AWS account. Customers can easily connect their Salesforce org to resources in their [Virtual Private Clouds (VPCs)](https://aws.amazon.com/vpc/) running on AWS by using [Amazon’s PrivateLink](https://aws.amazon.com/privatelink/), for more secure API integrations. All traffic is routed over a dedicated connection without any traffic or customer VPCs ever being exposed to the public internet.

Private Connect is more secure than IP allowlisting because it guarantees that only Salesforce is calling into the customer’s endpoint. A common analogy for understanding Private Connect is to consider a telephone vs. a walkie-talkie. Anyone can call a telephone, so preventing spam calls requires constant attention and adjustment to allowed and blocked callers. This strategy is similar to maintaining an IP allowlist. With a walkie-talkie, the 2 handsets have a dedicated connection, so there are no lists to manage. Private Connect is similar to using a walkie-talkie, where only a specific caller, identified by an unchanging AWS ID called an Amazon Resource Name (ARN), is allowed to connect.

Private Connect is available for Sales Cloud, Service Cloud, CRM Analytics, and Data 360.

**Resources:**

- Sales and Service Clouds (Core) and CRM Analytics: [Secure Cross-Cloud Integrations with Private Connect](https://help.salesforce.com/s/articleView?id=xcloud.private_connect_overview.htm&type=5&language=en_US)
- Data 360: [Private Connect for Data 360](https://help.salesforce.com/s/articleView?id=sf.c360_a_private_connect_data_cloud.htm&type=5&language=en_US)

## Allowlist Domains

Domain allowlisting isn’t supported for connections originating from Salesforce and going into the customer’s network.

For connections from the customer's network into Salesforce, instead of allowlisting IPs, customers can allowlist Salesforce domain names such as `*.force.com`. Domain name allowlisting is generally easy to implement, and domain names rarely change.

**Resources:**

- [Allow the Required Domains](https://help.salesforce.com/s/articleView?id=sf.setup_domains.htm&type=5&language=en_US)
- [Domain Name System Security](https://trailhead.salesforce.com/content/learn/modules/domain-name-system-security)

## Use Service Name Indication (SNI)

Service Name Indication extends the Transport Layer Security (TLS) protocol by allowing a client or browser to specify the hostname to which it wants to connect. This is important because a server might present multiple certificates on the same IP address. A common analogy for understanding SNI is sending a package to someone who lives in an apartment building. TLS guarantees that the package is sent to the right address, and SNI guarantees that the package is sent to the right apartment at that address.

In Hyperforce, each [Salesforce domain](https://help.salesforce.com/s/articleView?id=sf.setup_domains.htm&type=5&language=en_US) has a separate HTTPS certificate. In the absence of SNI, Hyperforce returns a default certificate that supports all `*.my.salesforce.com` and `*.sandbox.my.salesforce.com` domains, but to address any other domains, web browsers and API callers must specify the desired domain by including SNI in their ClientHello message. Even when addressing default domains, sending SNI is recommended. (Read more in [Resolve HTTPS/SSL connection errors in Hyperforce with SNI](https://help.salesforce.com/s/articleView?id=000392990&type=1&language=en_US).)

To establish secure connections from the customer’s network into Hyperforce, we recommend that customers investigate whether their network infrastructure supports SNI header inspection. By inspecting the SNI header, the customer can ensure that they direct traffic into their own Salesforce environment.

SNI provides the following benefits:

- **Accuracy:** Guarantees that all traffic is routed to the correct destination
- **Simplicity:** Customers add an extension to a common protocol
- **Scalability:** Expands the number of connections a customer can make, especially if they use IPv4
- **Security:** Connections are based on TLS, which is more secure than IP allowlists

**Resources:**

- [TLS 1.2 and SNI enablement overview](https://help.salesforce.com/s/articleView?id=000386840&type=1&language=en_US)
- [Include the Server Name Indicator (SNI) Extension for Custom Domain Request](http://sfdc.co/SNIForCustomDomains)
- [Resolve HTTPS/SSL connection errors in Hyperforce with SNI](https://help.salesforce.com/s/articleView?id=000392990&type=1&language=en_US)
- [Include SNI Extension for Custom Domains Using Salesforce Cloud Option with Salesforce Edge Network (TLS Handshake Error Fix)](https://help.salesforce.com/s/articleView?id=000389364&type=1&language=en_US)

## Use an Authentication Provider (Optional)

For customers who want to use an authentication provider such as GitHub or Okta to access their Salesforce environment, Salesforce will manage the authentication app for them.

This option provides customers with choice and control over their authentication process, but is not a Salesforce requirement.

**Resources:**

- [Authentication Providers](https://help.salesforce.com/s/articleView?id=sf.sso_authentication_providers.htm&type=5&language=en_US)
- [Configure a Salesforce-Managed Authentication Provider](https://help.salesforce.com/s/articleView?id=sf.sso_provider_global_auth.htm&type=5&language=en_US)
- [Configure a Salesforce Authentication Provider](https://help.salesforce.com/s/articleView?id=sf.sso_authentication_providers.htm&type=5&language=en_US)
- [Set up SSO for your Internal Users](https://trailhead.salesforce.com/content/learn/modules/identity_login/identity_login_sso)

## Use Connected Apps

If you need to access Salesforce from external applications, use Connected Apps. The connected app framework enables external applications to integrate with Salesforce using APIs and standard protocols, such as Security Assertion Markup Language (SAML), OAuth, and OpenID Connect. Connected apps use these protocols to authorize, authenticate, and provide single sign-on (SSO) for external apps. Connected apps can securely access data with API integration, integrate service providers with Salesforce, provide authorization for external API gateways, and manage access to 3rd party apps.

**Resources:**

- [Connected App Use Cases](https://help.salesforce.com/s/articleView?id=sf.connected_app_about.htm&type=5&language=en_US)
- [Create a Connected App](https://help.salesforce.com/s/articleView?id=sf.connected_app_create.htm&type=5&language=en_US)
- [OpenID Connect Dynamic Client Registration for External API Gateways](https://help.salesforce.com/s/articleView?id=sf.remoteaccess_oidc_dynamic_client_reg_flow.htm&type=5&language=en_US)

## See Also

- [Introducing Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_introducing_hyperforce.htm&release=264.0.0&type=5 "Learn what Hyperforce is and how it benefits your org, and get answers to common questions about security and compliance, and resilience.")
- [Retain uninterrupted access to Salesforce services on Hyperforce](https://help.salesforce.com/s/articleView?id=000392992&type=1&language=en_US)