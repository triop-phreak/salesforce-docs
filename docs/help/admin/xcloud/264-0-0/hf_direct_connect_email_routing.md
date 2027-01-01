---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b231513a6bf3fac43f75257592b2d44e4aeae15223b0abb1b8e80f20f685ede5
title: Direct Connect and Email Routing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_direct_connect_email_routing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_direct_connect_email_routing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0b32a8ef7f766828738bc0bfd370c7d57221ae1e9843dc0731db822686c826e
description: Set up a private AWS Direct Connect (DX) connection between your corporate network and Hyperforce on AWS, and route Hyperforce email traffic through it.
products:
  - Cross Cloud
release: "264"
---
# Direct Connect and Email Routing

Set up a private AWS Direct Connect (DX) connection between your corporate network and Hyperforce on AWS, and route Hyperforce email traffic through it.

AWS Direct Connect (DX) is a dedicated private network connection between your corporate infrastructure and Hyperforce on AWS. Unlike standard internet routing, AWS DX provides a consistent, low-latency, high-throughput private link directly into the AWS network — bypassing the public internet entirely. This is especially important for organizations with strict data residency, compliance, or security requirements that mandate all Salesforce traffic (including email) must travel over private circuits rather than public paths. This solution applies only to orgs on Hyperforce on AWS, not Hyperforce on GCP.

- **[Set Up AWS Direct Connect (DX) for Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_aws_direct_connect.htm&release=264.0.0&type=5)**  
    Set up AWS Direct Connect (DX) to create a private network connection between your corporate network and Hyperforce on AWS.
- **[Route Email Through AWS Direct Connect (DX) for Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_route_email_aws_dx.htm&release=264.0.0&type=5)**  
    Route Hyperforce email traffic through your AWS Direct Connect (DX) circuit by configuring an email relay and an email domain filter.