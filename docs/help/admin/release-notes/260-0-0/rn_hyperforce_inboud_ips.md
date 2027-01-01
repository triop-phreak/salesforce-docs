---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: decd986ab46ca6c00ba8cfcd31a73bc66363e642641d83e0b4b699a39f43c9a4
title: Hyperforce Public IP Ranges Now Include Inbound Addresses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_hyperforce_inboud_ips.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_hyperforce_inboud_ips.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6054dec089eb1ea420476b0687ecaa275122a17162e0e564ad346d726d742ff3
description: The Hyperforce public IP address ranges have been expanded to include inbound addresses for traffic to your Salesforce org. Previously, these ranges contained IP addresses only for connections from Salesforce to the customer network. Now, these ranges also contain IP addresses for inbound connections to your Salesforce org. Salesforce recommends adopting modern security practices, such as mTLS, instead of allowlisting on Hyperforce. But for customers with an insurmountable business or compliance requirement to use allowlists, Salesforce provides Hyperforce public IP ranges in JSON format.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Hyperforce Public IP Ranges Now Include Inbound Addresses

The Hyperforce public IP address ranges have been expanded to include inbound addresses for traffic to your Salesforce org. Previously, these ranges contained IP addresses only for connections from Salesforce to the customer network. Now, these ranges also contain IP addresses for inbound connections to your Salesforce org. Salesforce recommends adopting modern security practices, such as mTLS, instead of allowlisting on Hyperforce. But for customers with an insurmountable business or compliance requirement to use allowlists, Salesforce provides Hyperforce public IP ranges in JSON format.

**Where:** This change applies to all Salesforce orgs that manage connectivity using IP allowlists, including those on Hyperforce and on first-party infrastructure. These ranges support products built on the Salesforce platform, including Sales, Service, and Industries clouds, as well as Tableau and the MuleSoft Anypoint Platform. These addresses are not for email, and not for Marketing Cloud, Commerce Cloud, or Slack.

**How:** Access the Hyperforce public IP address ranges at https://ip-ranges.salesforce.com/ip-ranges.json.

#### See Also

- [_Knowledge Article_: Hyperforce IPs to Allow - Sales, Service, Industries, and Tableau Clouds](https://help.salesforce.com/s/articleView?id=003876184&type=1&language=en_US)