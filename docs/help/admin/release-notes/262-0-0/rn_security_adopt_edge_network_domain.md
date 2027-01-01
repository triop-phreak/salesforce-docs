---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faa6cea0cc99627418d13f8fe3f3d7ef3ea745e39158f9c4d1230b89c9f94e7c
title: Adopt Salesforce Edge Network for Your Domain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_adopt_edge_network_domain.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_adopt_edge_network_domain.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25eeb55944edc32f96c9d84886a6956bf173b236ee6e1b61e68883edef04256e
description: To strengthen security, Salesforce requires you to route your domain URLs through Salesforce Edge Network.
products:
  - Cross Cloud
release: "262"
---
# Adopt Salesforce Edge Network for Your Domain

To strengthen security, Salesforce requires you to route your domain URLs through Salesforce Edge Network.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**When:** Salesforce enforces this change in phases beginning July 11, 2026. Sandbox orgs are enabled at least 2 weeks before production orgs.

**How:** To turn on Salesforce Edge Network, from Setup, in the Quick Find box, enter My Domain, and then select **My Domain**. Under Routing and Policies, turn on **Use Salesforce Edge Network**. See [Route My Domain Through Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_route_my_domain.htm&type=5&language=en_US). After enablement, a 7-day rollback window is available.

#### See Also

- [_Salesforce Help_: Considerations for Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_considerations.htm&language=en_US)
- [_Salesforce Help_: Route My Domain Through Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_route_my_domain.htm&language=en_US)