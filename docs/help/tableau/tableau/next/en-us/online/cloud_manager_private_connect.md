---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5243029d478d9a543cd8f9d2258f72b10dfd0f845d8cc18b784b1ecab1ef87fe
title: Set up Private Connect
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/online/cloud_manager_private_connect.md
canonical_url: https://help.tableau.com/v0.0/online/en-us/cloud_manager_private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7eadde446917fcec14de696f8fb446084003d97a16496165781439831833b774
description: Set up Private Connect to create private connections between Tableau Cloud and AWS or Azure data.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Set up Private Connect

Private Connect allows cloud administrators to create secure, private, and dedicated connections between Tableau Cloud and AWS (Amazon Web Services) or Azure.

- Outbound private connections connect Tableau Cloud to data providers through AWS PrivateLink or Azure Private Link.
- Inbound private connections connect hosts on your network to Tableau Cloud through AWS PrivateLink.

These connections use private IP address space, meaning the traffic doesn't traverse the public internet. The private and secure nature of private connections addresses a key requirement of restricting traffic to private networks.

As a cloud administrator, you can create private connections and assign them to sites. They can also provide connection information to creators and the groups that support them.

To learn more about setting up Private Connect, see [Private Connect](https://help.tableau.com/v0.0/online/en-us/private_connect.htm).