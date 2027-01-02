---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14331505bb5068568b2e0dc2c1b410551c9aa2c7d091c99b5727f90acd36c234
title: Private Connect
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/private_connect.md
canonical_url: https://help.tableau.com/current/online/en-gb/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3da5a50e76d6e4b703a934df6ce0540b553518219fe34d493526c5593884e126
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Private Connect

Private Connect uses AWS PrivateLink to provide secure, private and dedicated connections between your network environments and Tableau Cloud. By routing traffic entirely over private address space, your data never traverses the public internet. This network isolation helps meet strict security policies and compliance regulations such as GDPR, HIPAA and CCPA.

## Outbound Private Connect

Outbound Private Connect allows users to securely connect from Tableau Cloud to cloud-hosted data providers. It restricts data traffic to private networks and can simplify architecture by removing the need for other tools like Tableau Bridge. Once established, creators simply use a special connection address exactly as they would a standard database connection.

For more information, see [Outbound Private Connect](https://help.tableau.com/current/online/en-gb/private_connect_setup_overview.htm).

## Inbound Private Connect

Inbound Private Connect secures traffic flowing from your organisation’s network to Tableau Cloud. It supports standard interactions over a private connection, including web browser access, Tableau Desktop publishing, Tableau Bridge connections and API calls. This completely isolates your analytical data, user sessions and login pages from the public web.

For more information, see [Inbound Private Connect](https://help.tableau.com/current/online/en-gb/private_connect_inbound.htm).

## Other articles in this section