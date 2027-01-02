---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 934bfd77a4f6f775c41f19f109df641a1971e92c8be8913ef794442a08358ded
title: Private Connect
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/private_connect.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de8ec05b7e35e54a96d9fa8564ac389a30ae0d4a6f378951d5b53512aafc4773
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Private Connect

Private Connect uses AWS PrivateLink to provide secure, private and dedicated connections between your network environments and Tableau Cloud. By routing traffic entirely over private address space, your data never traverses the public internet. This network isolation helps meet strict security policies and compliance regulations such as GDPR, HIPAA and CCPA.

## Outbound Private Connect

Outbound Private Connect allows users to securely connect from Tableau Cloud to cloud-hosted data providers. It restricts data traffic to private networks and can simplify architecture by removing the need for other tools like Tableau Bridge. Once established, creators simply use a special connection address exactly as they would a standard database connection.

For more information, see [Outbound Private Connect](https://help.tableau.com/v0.0/online/en-gb/private_connect_setup_overview.htm).

## Inbound Private Connect

Inbound Private Connect secures traffic flowing from your organisation’s network to Tableau Cloud. It supports standard interactions over a private connection, including web browser access, Tableau Desktop publishing, Tableau Bridge connections and API calls. This completely isolates your analytical data, user sessions and login pages from the public web.

For more information, see [Inbound Private Connect](https://help.tableau.com/v0.0/online/en-gb/private_connect_inbound.htm).

## Other articles in this section