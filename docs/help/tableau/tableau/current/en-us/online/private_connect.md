---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26ead1f9191c4725f57396858d9254b83ebb2139edfe2c33a24c7794ce403ae6
title: Private Connect
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/private_connect.md
canonical_url: https://help.tableau.com/current/online/en-us/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38e86d4c45b99fa038dba142b9228def5930933b047d4d3588aff8cad09e741d
description: Understand Private Connect for AWS and Azure, providing secure private connections to data.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Private Connect

Private Connect provides secure, private, and dedicated connections between your network environments and Tableau Cloud. By routing traffic entirely over private address space, your data never traverses the public internet. This network isolation helps meet strict security policies and compliance regulations such as GDPR, HIPAA, and CCPA.

Outbound Private Connect can use AWS PrivateLink or Azure Private Link. Inbound Private Connect uses AWS PrivateLink.

## Outbound Private Connect

Outbound Private Connect allows users to securely connect from Tableau Cloud to cloud-hosted data providers. It restricts data traffic to private networks and can simplify architecture by removing the need for other tools like Tableau Bridge. Once established, creators simply use a special connection address exactly as they would a standard database connection.

For more information, see [Outbound Private Connect](https://help.tableau.com/current/online/en-us/private_connect_setup_overview.htm).

## Inbound Private Connect

Inbound Private Connect secures traffic flowing from your organization's network to Tableau Cloud. It supports standard interactions over a private connection, including web browser access, Tableau Desktop publishing, Tableau Bridge connections, and API calls. This completely isolates your analytical data, user sessions, and login pages from the public web.

For more information, see [Inbound Private Connect](https://help.tableau.com/current/online/en-us/private_connect_inbound.htm).

## Licensing and Billing

Private Connect add-on licenses are available on Tableau Cloud with the Tableau Enterprise edition, the Tableau Cloud+ edition, or the Tableau+ Bundle.

For information on Private Connect licensing, pricing, and billing, see [Private Connect Licensing](https://help.tableau.com/current/online/en-us/license_product_keys.htm#private-connect-licensing).

## Other articles in this section