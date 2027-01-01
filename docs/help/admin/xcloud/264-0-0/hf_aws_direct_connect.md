---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90ee77cbf29c208e67fd26514e65b9249bbea214a6f996ff1e68ad75f1c5735c
title: Set Up AWS Direct Connect (DX) for Hyperforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_aws_direct_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_aws_direct_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd49596b83b34dda36766f4b1841d6622419c0179be85135a50c3c69285d506f
description: Set up AWS Direct Connect (DX) to create a private network connection between your corporate network and Hyperforce on AWS.
products:
  - Cross Cloud
release: "264"
---
# Set Up AWS Direct Connect (DX) for Hyperforce

Set up AWS Direct Connect (DX) to create a private network connection between your corporate network and Hyperforce on AWS.

If you need a direct connectivity solution from your corporate network to Hyperforce on AWS for regulatory, security, or other reasons, we recommend AWS Direct Connect (DX). DX is an AWS service that provides direct connectivity between your on-premise infrastructure and your Hyperforce resources on AWS. It can be configured to provide access to Hyperforce via Public VIF. Access via Private VIF isn’t supported.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-hyperforce-264-0-0-production-enus/d8facb9f-0261-4c17-a617-c652c638029d/images/icon_note.png)

Note [Salesforce Private Connect](https://help.salesforce.com/s/articleView?id=xcloud.private_connect_overview.htm&type=5&language=en_US) _can’t_ be used to secure on-prem corporate-user _UI access_ to Hyperforce. Salesforce Private Connect is used to secure Salesforce _API connections_ to and from non-Salesforce AWS environments. The AWS [blog](https://aws.amazon.com/blogs/networking-and-content-delivery/establish-private-connectivity-between-salesforce-and-your-on-premises-network-using-aws-direct-connect/) that describes using DX with Private Connect expressly states that “[this architecture…does not pertain to the access of the Salesforce UI](https://aws.amazon.com/blogs/networking-and-content-delivery/establish-private-connectivity-between-salesforce-and-your-on-premises-network-using-aws-direct-connect/#:~:text=Furthermore%2C%20this%20architecture%20is%20only%20applicable%20to%20the%20inbound%20and%20outbound%20exchange%20of%20data%20and%20does%20not%20pertain%20to%20the%20access%20of%20the%20Salesforce%20UI.).”

Depending on your speed and usage needs, you can choose between hosted or dedicated DX connections. Dedicated connections are offered at high speeds of 1, 10, and 100 Gbps and [ordered directly from AWS](https://docs.aws.amazon.com/directconnect/latest/UserGuide/dedicated_connection.html).

Hosted connections can be deployed in more [speed variants](https://docs.aws.amazon.com/directconnect/latest/UserGuide/resiliency_toolkit.html#prerequisites) to better match your bandwidth needs and potentially save costs. You can get hosted connections from a [variety of partners](https://aws.amazon.com/directconnect/partners/?nc=sn&loc=7&dn=1&partner-solutions-cards.sort-by=item.additionalFields.partnerNameLower&partner-solutions-cards.sort-order=asc&awsf.partner-solutions-filter-location=*all). If you’re currently a [Salesforce Express Connect](https://www.salesforce.com/campaign/salesforce-express-connect/) (SEC) customer, ask your existing SEC provider if they’re also a DX delivery partner.

These instructions are for your networking and security teams who manage the networking and security settings for connecting to Hyperforce. They assume that you have a working knowledge of networking concepts, and that you know your Hyperforce region.

## Connect to Hyperforce with AWS Direct Connect (DX)

First, choose between a hosted or dedicated connection. To use a hosted connection, work with an [AWS DX delivery partner](https://aws.amazon.com/directconnect/partners/).

Select an AWS DX [location](https://aws.amazon.com/directconnect/locations/) in or near your Hyperforce region that is served by your connection provider. Work with the provider to create the AWS DX connection between your infrastructure and Hyperforce.

## Recommendations

- To increase security of data in transit, use [MACsec](https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html) encryption on the connection.
- To improve failover times, implement [Bidirectional Forwarding Detection](https://aws.amazon.com/premiumsupport/knowledge-center/enable-bfd-direct-connect/) (BFD).
- To make sure that users access Hyperforce only through the DX connection, advertise your public IP address space only to DX, not the public internet. Then, add those IP prefixes to the [trusted IP ranges](https://help.salesforce.com/s/articleView?id=sf.security_networkaccess.htm&type=5&language=en_US) for your organization.
- To restrict the DX connection to Hyperforce IPs, rather than all AWS Public IPs, allowlist the IPs mentioned in the section [Manage Hyperforce IPs](#hf_aws_direct_connect__manage_ips).
- To avoid conflicts in routing information from your DX connection and ISP connection, set the routing policies in your on-premises to prefer the DX connection.

These recommendations are covered in greater detail in the AWS/Salesforce joint blog, [How to Access Salesforce Hyperforce Securely and Reliably with AWS Direct Connect](https://aws.amazon.com/blogs/apn/how-to-access-salesforce-hyperforce-securely-and-reliably-with-aws-direct-connect/).

![Diagram showing traffic flowing from on-prem datacenter through DX to public VIF in the AWS cloud through Salesforce Edge to Hyperforce](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-hyperforce-264-0-0-production-enus/d8facb9f-0261-4c17-a617-c652c638029d/hyperforce/images/hf_aws_direct_connect_diagram.png)

## Manage Hyperforce IPs

You may need to configure DX to manage two sets of Salesforce IPs: Hyperforce Public IPs and Email IPs used with Mail Transfer Agent (MTA).

## Allow Hyperforce Public IPs

DX users who choose to use allowlists must allow the complete set of Hyperforce public IP ranges, not just those for your country. The Hyperforce Public IPs are available for download in the JSON format at:

[https://ip-ranges.salesforce.com/ip-ranges.json](https://ip-ranges.salesforce.com/ip-ranges.json)

**Included Services**

The JSON list includes IPs for inbound connections to Hyperforce from external sources, including some for Salesforce Edge, as well as IPs for outbound connections from Hyperforce to the customer’s network. These addresses are for products built on the Salesforce platform including Sales, Service, Industries, and Tableau Clouds, and for the MuleSoft Anypoint Platform.

**Excluded Services**

The JSON list excludes IP addresses for these services: Email, Marketing Cloud, Commerce Cloud, and Slack.

As Hyperforce evolves, Salesforce adds and modifies IP addresses in the JSON file at least 30 days before using the IPs. See [Hyperforce IP Ranges to Allow](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_ranges_to_allow.htm&release=264.0.0&type=5 "Download the published Hyperforce IP ranges, allow the full set for your provider, and watch for updates. Salesforce publishes new ranges at least 30 days before they carry traffic.") for additional information on subscribing to change notifications and maintaining your router with the latest IPs.

## Configure Salesforce Edge for DX

[Salesforce Edge](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network.htm&type=5&language=en_US) is a content delivery network (CDN) that delivers an enhanced network experience, including improved performance, and security such as advanced application security protections. With Edge and AWS DX, your traffic is routed through DX to your target AWS region, then to the nearest available Edge Point of Presence (PoP), and then to your Salesforce organization.

**Minimize Latency**

- Configure DX to connect to the nearest AWS region to your Hyperforce instance.
- Configure your on-premises DNS servers to connect to the nearest AWS region to your Hyperforce instance.

Each DX circuit establishes connectivity to a single AWS region. If you have Salesforce orgs in multiple regions, consider setting up multiple DX circuits.

If you have compliance requirements such as regional data residency or internal security policies, contact your Customer Success Manager to discuss your specific needs.

**Short-term Edge IP Ranges**

As of July 21, 2026, Salesforce relocated all Edge IPs into the Hyperforce Public IP ranges list at [**https://ip-ranges.salesforce.com/ip-ranges.json**](https://ip-ranges.salesforce.com/ip-ranges.json). If you previously allowlisted the short-term AWS IP ranges for Hyperforce Edge, you can now retire `141.163.216.224/28` and `141.163.214.224/28`. These IP ranges no longer need to be polled, allowed, or filtered.

## Manage Email IPs

If you plan to route email traffic through the AWS DX circuit, see [Route Email Through AWS Direct Connect (DX) for Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_route_email_aws_dx.htm&release=264.0.0&type=5 "Route Hyperforce email traffic through your AWS Direct Connect (DX) circuit by configuring an email relay and an email domain filter."). You must allowlist additional IPs for email.

## Test the AWS DX Connection

After you complete setting up AWS DX and provisioning access for Hyperforce and Edge IP addresses, make sure to run performance tests to verify that the AWS DX network path is working properly. Read more in [Regular Performance Testing](https://help.salesforce.com/s/articleView?id=xcloud.availability_test_for_performance_regularly.htm&type=5&language=en_US).

## Maintain Salesforce Express Connect

Even for Hyperforce customers, a small set of functionality is served only through our non-Hyperforce infrastructure, such as password hints from [login.salesforce.com](https://login.salesforce.com) and third-party integrations with `*.force.com`. If you need these features to be delivered through direct connectivity, you’ll need to maintain a [Salesforce Express Connect](https://www.salesforce.com/campaign/salesforce-express-connect/) (SEC) connection until the features are available\* on Hyperforce-AWS.

## Support

Contact your Customer Success Manager for questions about compliance or data residency.

Contact Salesforce Support for questions about setting up Edge.

Contact AWS or your DX service provider for questions about configuring DX.

\* _Forward-looking statements apply._

## Revision History

 
| Date Revised | Revisions |
| --- | --- |
| August 5, 2026 | Revised the Short-term AWS IP Ranges section. Directly listing the 2 ranges that can be safely retired. Removed link to archived article. |
| July 22, 2026 | Removed the Short-term AWS IP Ranges for Hyperforce Edge table and replaced the content in the Allow Short-term Edge IP ranges section. |
| April 1, 2026 | Fixed a typo in the URL embedded in the text [https://ip-ranges.salesforce.com/ip-ranges.json](https://ip-ranges.salesforce.com/ip-ranges.json) under **Allow Short-Term Edge IP ranges**. |
| October 22, 2025 | Updated the section on allowing Hyperforce Public IPs. The JSON file now includes IP addresses for both inbound and outbound connections. |
| July 10, 2025 | Clarified the short-term nature of AWS IPs. Removed ap-south-2 region from short-term IP table, because it was not an AWS range; it is already part of Hyperforce Public IPs. Added a note that Private Connect is not for direct connectivity through the UI. Added advice to test the DX connection. |
| May 27, 2025 | Initial Publication |

## Additional Resources

[Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network.htm&type=5&language=en_US)

[Regular Performance Testing](https://help.salesforce.com/s/articleView?id=xcloud.availability_test_for_performance_regularly.htm&type=5&language=en_US)

[Hyperforce IP Ranges to Allow](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_ranges_to_allow.htm&release=264.0.0&type=5 "Download the published Hyperforce IP ranges, allow the full set for your provider, and watch for updates. Salesforce publishes new ranges at least 30 days before they carry traffic.")

[How to Access Salesforce Hyperforce Securely and Reliably with AWS Direct Connect](https://aws.amazon.com/blogs/apn/how-to-access-salesforce-hyperforce-securely-and-reliably-with-aws-direct-connect/)

[Route Email Through AWS Direct Connect (DX) for Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_route_email_aws_dx.htm&release=264.0.0&type=5 "Route Hyperforce email traffic through your AWS Direct Connect (DX) circuit by configuring an email relay and an email domain filter.")