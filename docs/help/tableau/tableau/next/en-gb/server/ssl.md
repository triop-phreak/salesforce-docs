---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3321374b09399c5916ad1a5f9be6bf01e166fb2adcdb37e59abb9dc4631f9b7a
title: SSL (Secure Sockets Layer)
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/ssl.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 623fd3b7d1e92ea73b86d0c9cb31437ecfb06320c24bdb8e9fa6d5c0c7b08aed
description: Overview of using SSL to encrypt communication with Tableau Server.
---
[Skip to main content](#main-content)

# SSL (Secure Sockets Layer)

In these pages, we use the term “SSL” to refer broadly to the security technology that establishes an encrypted link between web servers and clients. This includes TLS (Transport Layer Security), the successor to SSL and the technology used by Tableau Server. To use SSL, you need to install an SSL certificate on Tableau Server.

**Important:** Beginning with version 2025.2 (Tableau Desktop), 2025.3 (Tableau Server) and June 2025 (Tableau Cloud), Tableau uses OpenSSL 3.4.x and Level-2 security. Level-2 security requires keys of 2,048 bits or longer. Any existing Level-1 security keys will no longer work, and you will need to generate and deploy a new key pair. If you have been generating at least 2,048-bit length keys as recommended, no action is necessary. For more information see [Generate a key](https://help.tableau.com/v0.0/server/en-gb/ssl_cert_create.htm#generate-key).

You can configure Tableau Server to use SSL in the following ways:

- Use SSL for external HTTP traffic from clients (Tableau Desktop, web browsers, APIs, and tabcmd.exe) to Tableau Server.
- Use mutual (two-way) SSL between clients (Tableau Desktop, web browsers, APIs, and tabcmd.exe) and Tableau Server. If you are using mutual SSL, each client also needs a certificate.
- Use SSL for HTTP traffic between internal server components and the repository. This can be configured as required for all connections, optional for user connections or off for all connections (not recommended).
- Use SSL for communication between internal server components and services. This capability was added in version 2026.3.0.

**Note:** Tableau Server uses SSL for user authentication. SSL is not used to handle permissions and authorisation to content (data sources and workbooks) hosted on Tableau Server.

## Other articles in this section