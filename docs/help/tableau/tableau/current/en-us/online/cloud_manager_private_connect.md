---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d861559ed24f3092b5f88c30e14c61486cd508d4e47fef73b0368a56fc5c6d3
title: Set up Private Connect
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/cloud_manager_private_connect.md
canonical_url: https://help.tableau.com/current/online/en-us/cloud_manager_private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 835583f07090178882c68e77bdc1ad5783d3688463b513d6c23fb6e244366a5e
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

To learn more about setting up Private Connect, see [Private Connect](https://help.tableau.com/current/online/en-us/private_connect.htm).