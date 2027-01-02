---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 06dd2b97a38a92cb201d4f24b5ac70a6618553d5a8ff0e844bd7958320ead19b
title: Security in MuleSoft Government Cloud
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gov-cloud/gov-cloud-security.md
canonical_url: https://docs.mulesoft.com/gov-cloud/gov-cloud-security
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 528589a50a29c4b312f449fe4dc17240ee2b4bb577bd72dd2039c55e3f94f75b
description: MuleSoft Documentation Site
products:
  - MuleSoft Government Cloud
latest: true
---
---
product: MuleSoft Government Cloud
---

# Security in MuleSoft Government Cloud

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MuleSoft Government Cloud meets the security requirements of FedRAMP (Federal Risk and Authorization
Management Program) and other security protocols.

## FedRAMP Compliance

MuleSoft Government Cloud meets all FedRAMP security and compliance standards. FedRAMP provides a
standardized approach to security assessment, authorization, and continuous monitoring for cloud
products and services used by the U.S. government. For additional information, refer to
[MuleSoft Government Cloud FedRAMP Authorization](https://marketplace.fedramp.gov/#/product/mulesoft-government-cloud?sort=productName).

Mule 4 connectors that are verified for FIPS compliance can be found in Anypoint Exchange at
[Assets provided by MuleSoft](https://anypoint.mulesoft.com/exchange/?search=tag:%22fips-140-verified%22&type=connector&type=extension).

The following modules are FIPS compliant:

- [Compression](https://docs.mulesoft.com/compression-module/latest/)

- [Crypto](https://docs.mulesoft.com/cryptography-module/latest/)

- [Java](https://docs.mulesoft.com/java-module/latest/)

- [JSON](https://docs.mulesoft.com/json-module/latest/)

- [OAuth](https://docs.mulesoft.com/oauth-module/latest/oauth-module-reference)

- [OAuth2 Provider](https://docs.mulesoft.com/oauth2-provider-module/latest/oauth2-provider-module-reference)

- [Scripting](https://docs.mulesoft.com/scripting-module/latest/)

- [Spring](https://docs.mulesoft.com/spring-module/latest/)

- [Validation](https://docs.mulesoft.com/validation-connector/latest/)

- [XML](https://docs.mulesoft.com/xml-module/latest/)

See [FIPS 140-2 Compliance Support](https://docs.mulesoft.com/mule-runtime/latest/fips-140-2-compliance-support) for a
partial list of FIPS 140-2 cipher suites. See
[FIPS 140-3 Compliance Support](https://docs.mulesoft.com/gov-cloud/gov-cloud-fips-140-3-support#fips-140-3-compliant-cipher-suites) for
the FIPS 140-3 cipher suites.

A Third-Party Assessment Organization (3PAO) performs the security assessments following guidance in
the National Institute of Standards and Technology (NIST) 800-37 publication. The security
assessment validates management, operational, and technical security controls used to protect the
confidentiality, integrity, and availability of MuleSoft Government Cloud and the data it stores,
transmits, and processes.

MuleSoft obtained the FedRAMP Agency Authority to Operate (ATO) at the **Moderate Impact Risk**
level.

## Security Protocols

In addition to FedRAMP compliance, MuleSoft Government Cloud adheres to these security protocols:

- **Federal Information Processing Standards** (FIPS 140-2 and FIPS 140-3)

  Complies with hardware and software encryption standards for all data at rest (stored data).

  Government Cloud provides FIPS 140-3. To configure Mule runtime engine for FIPS 140-3, see
  [FIPS 140-3 Compliance Support](https://docs.mulesoft.com/gov-cloud/gov-cloud-fips-140-3-support). For FIPS 140-2, see
  [FIPS 140-2 Compliance Support](https://docs.mulesoft.com/mule-runtime/latest/fips-140-2-compliance-support).

- **Transport Layer Security (TLS) encryption**

  Implements TLS 1.2 and TLS 1.3 encryption for external and internal data transmission to block
  man-in-the-middle attacks.

- **NIST 800-53**

  Enhances physical and logical security.

- **CIS benchmarks**

  Hardens instances to address the Center for Internet Security checklists.

## Secure Hosting Platform

MuleSoft Government Cloud is hosted in Amazon Web Services (AWS) High Authorized GovCloud.

AWS GovCloud:

- Supports compliance with United States International Traffic in Arms Regulations (ITAR)

- Has achieved Department of Defense (DoD) Provisional Authorization at IL (Impact Level) 2, 4, and
  5

## Cloud Security and Data

MuleSoft Government Cloud provides a highly secure environment for government entities to perform
sensitive data manipulations.

Mule runtime engine transmits but does not inspect, permanently store, or otherwise interact
directly with government data. Government agencies always maintain control over their data,
configuration, and workers.

## Support and Maintenance

MuleSoft supports MuleSoft Government Cloud with dedicated support personnel located in the United
States. MuleSoft provides continuous monitoring services to protect confidentiality, integrity, and
availability of government data managed in MuleSoft Government Cloud.

The MuleSoft Compliance and Information Security teams:

- Work directly with FedRAMP agencies to address all vulnerabilities as required by FedRAMP ATO
  standards.

- Follow industry best practices for security, including password enforcement, multi-factor
  authentication (MFA), and user education.

- Maintain security policies related to operations, data security, passwords and credentials,
  facilities and network security, and secure connectivity.

- Perform internal security audits to ensure compliance with security policies.

## Allowing Trusted Domains for API Platform Proxies

Every HTTP request you make to an external resource goes through the API Console Proxy.

By default, proxy requests are blocked for external domains on authenticated requests. For security
reasons, you must register the domain as an allowed domain in Anypoint Platform.

To add a new domain:

1.  Log in to Anypoint Platform using an account that has the Organization Administrator permission.

2.  In the navigation bar, click **Access Management**.

3.  Click **Trusted domains**.

4.  Click **Add domain**.

    The domain must not match an existing domain, must not be a domain or subdomain of MuleSoft or
    Anypoint Platform, and must be written in the format `exampledomain.com`.

    > [!NOTE] Regular expressions are not supported.

5.  Type the domain name and click **Add domain**.

    The domain is added to your list of trusted domains. You are redirected to the trusted domains
    page, where you can edit or delete your domains. If you register a domain on a parent
    organization, the domain is allowlisted for all of your business groups.

## See Also

- [Features Included in MuleSoft Government Cloud](https://docs.mulesoft.com/gov-cloud/#features-included-in-government-cloud)

- [AWS GovCloud](https://aws.amazon.com/govcloud-us/)

- [FedRAMP](https://www.fedramp.gov/)
