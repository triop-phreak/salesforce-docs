---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b68b1659dfcf2a264f0bf9b650078bc50d6e8fa35b0f759c2b6cb6ee2453844b
title: Network Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/technical_requirements_network.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_network.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1035816dbdbb0e7f310a01f31c15f3a6b8b9412542ff3df636241cc6b6e34152
description: Issues within your network or latency between your device and your Salesforce environment can affect load times.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Network Best Practices

Issues within your network or latency between your device and your Salesforce environment can affect load times.

Accessing a host instance from a different geographical location can lead to slow performance. You can find your Salesforce org’s instance listed under the Your Server field in the Salesforce Performance Test.

Latency issues between the client device and remotely located web servers or issues within your network can cause degraded performance. Virtual private networks that require routing through a corporate office or data center before rerouting to a Salesforce org can increase latency. Your company’s network admin or IT professionals can assess your network latency when connecting to your Salesforce environment.

## Enable CDN to Load Lightning Experience Faster

A content delivery network (CDN) improves the load time of static content by storing cached versions in multiple geographic locations. Salesforce partners with Cloudfront to serve static content from the Lightning Component framework. To enable Lightning Experience to serve static content and reduce page load times for your users, select **Enable Content Delivery Network (CDN) for Lightning Component framework** in **Setup** | **Session Settings**. When the CDN is enabled, it turns on CDN delivery for the static JavaScript and CSS in the Lightning Component framework that powers Lightning Experience. It doesn’t distribute your Salesforce data or metadata in a CDN.

#### See Also

- [_Knowledge Article_: Troubleshoot network performance issues with ping and traceroute](https://help.salesforce.com/articleView?id=000326878&type=1&mode=1&language=en_US)