---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc9d5a5d33d0b517e837d149c4fd31d28f41e21611b661454fe860cd0a343659
title: Networking and Connectivity on Hyperforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_networking_connectivity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_networking_connectivity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0aacdba5bc391a286f952946822c26205773a7612c392b7a8c53b292e4aed92
description: Hyperforce runs on public cloud infrastructure, so how you control network access is different than in a first-party data center. Prefer stable controls — domains, certificates, and private connections — over IP allowlists you have to keep updating.
products:
  - Cross Cloud
release: "264"
---
# Networking and Connectivity on Hyperforce

Hyperforce runs on public cloud infrastructure, so how you control network access is different than in a first-party data center. Prefer stable controls — domains, certificates, and private connections — over IP allowlists you have to keep updating.

This section covers allowlisting and IP ranges, the Salesforce Edge Network, certificates, and Direct Connect. Start with the topic that matches the job.

Salesforce Edge Network is on by default for Hyperforce orgs. Check your org’s routing at **Setup -> My Domain**. For browser and other inbound front-door traffic, allowlist Salesforce domains, not region-specific IPs. Region-specific IP lists can block traffic to Edge locations you haven’t allowed.

- **[IP Allowlisting on Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_allowlisting.htm&release=264.0.0&type=5)**  
    Prefer mutual TLS, Private Connect, or domain allowlisting. Use published Hyperforce IP ranges only when business or compliance requirements call for an allowlist.
- **[Direct Connect and Email Routing](https://help.salesforce.com/s/articleView?id=xcloud.hf_direct_connect_email_routing.htm&release=264.0.0&type=5)**  
    Set up a private AWS Direct Connect (DX) connection between your corporate network and Hyperforce on AWS, and route Hyperforce email traffic through it.

#### See Also

- [Certificates in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_policy_and_rotation.htm&type=5&language=en_US)
- [Route My Domain Through Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_route_my_domain.htm&type=5&language=en_US)