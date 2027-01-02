---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3e0554acb2fbe2051190ef45c9bd22bec8d9aed5096b5446a70806f34c48721
title: Kerberos Requirements
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/kerberos_requ.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/kerberos_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5619594164b2083450e82c36e1666fa3b755f73af538f4c1cf07a0ac8898d30
description: Understand the requirements for configuring Kerberos authentication in Tableau Server.
---
[Skip to main content](#main-content)

# Kerberos Requirements

You can configure Kerberos authentication for Tableau Server running in Active Directory environments.

## General requirements

- External Load Balancer/Proxy Server: If you are going to use Tableau Server with Kerberos in an environment that has external load balancers (ELBs) or proxy server, you need to set these up before you configure Kerberos in the Tableau Server Configuration utility. See [Configuring Proxies and Load Balancers for Tableau Server](https://help.tableau.com/current/server-linux/en-gb/proxy.htm).
- iOS Browser Support: An iOS user can use Kerberos authentication with mobile Safari if a Configuration Profile specifying the user's Kerberos identity is installed. See [Configuring an iOS Device for Kerberos Support](https://help.tableau.com/current/mobile/mobile-admin/en-gb/admin_mobile_sso.htm) in the Tableau Mobile Help. For more information about browser support for Kerberos SSO, see [Tableau Client Support for Kerberos SSO](https://help.tableau.com/current/server-linux/en-gb/kerberos_browser.htm).
- Tableau Server supports constrained delegation for authentication to data sources. In this scenario, the Tableau data access account is specifically granted rights to the target database SPNs. Unconstrained delegation is not supported.
- The supported data sources (SQL Server, MSAS, PostgreSQL, Hive/Impala and Teradata) must be configured for Kerberos authentication.
- A keytab file that is configured with the service provider name for the Tableau Server for user authentication. For more information, see [Understanding Keytab Requirements](https://help.tableau.com/current/server-linux/en-gb/kerberos_keytab.htm#kerb).
- Beginning in Tableau Server 2021.2.25, 2021.3.24, 2021.4.19, 2022.1.15, 2022.3.7 and 2023.1.3 (or later), ensure keytab files are created with AES-128 or AES-256 ciphers. RC4 and 3DES ciphers are no longer supported. For more information, see ["Tableau Server could not authenticate you automatically"](https://kb.tableau.com/articles/Issue/tableau-server-could-not-authenticate-you-automatically-error-occurs-when-attempting-to-automatically-login-using-kerberos-sso-after-tableau-server-upgrade?lang=en-gb) in the Tableau Knowledge Base.

## Active Directory requirements

You must meet the following requirements to run Tableau Server with Kerberos in an Active Directory environment:

- Tableau Server must use Active Directory (AD) for authentication.
- The domain must be an AD 2003 or later domain for Kerberos connections to Tableau Server.
- Smart Card Support: Smart cards are supported when users sign into their workstations with a smartcard and this results in a Kerberos TGT being granted to the user from Active Directory.
- Single-Sign On (SSO): Users must be granted a Kerberos Ticket Granting Ticket (TGT) from Active Directory when they sign into their computers. This is standard behaviour for domain-joined Windows computers and standard for Mac computers that use AD as their network account server. For more information on using Mac computers and Active Directory, see [Join your Mac to a network account server](https://support.apple.com/guide/mac-help/join-your-mac-to-a-network-account-server-mh27627/mac) in the Apple Knowledge Base.

### Kerberos delegation

For Kerberos delegation scenarios the following are required:

- If the domain is AD 2003 or later, single domain Kerberos delegation is supported. The users, Tableau Server and backend database must be on the same domain.
- If the domain is AD 2008, there is limited cross domain support. Users from other domains can be delegated if the following conditions are met. Tableau Server and the backend database must be on the same domain, and a two way trust is required between the domain where Tableau Server resides and the user’s domain.
- If the domain is 2012 or later, full cross-domain delegation is supported. AD 2012 R2 is preferred because it has a dialog for configuring constrained delegation, while 2012 non-R2 requires manual configuration.