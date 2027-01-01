---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57eda9970331e8700cb4787a31602a14cf5256ebe5a4d583e985ba7d06d9785a
title: Set IP Allowlist Ranges for Refresh Tokens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/set_ip_allowlist_for_refresh_tokens.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.set_ip_allowlist_for_refresh_tokens.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3904700e91095f56487ae8823c6de2bc0df779d577e2ab84f0be9c859a17deae
description: To improve security and help protect your Salesforce data from unauthorized access, set an IP range to allow refresh tokens. When you turn on Enforce Refresh Token IP Allowlist, only IPs in allowed ranges can complete the OAuth web server flow or the refresh token flow.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Set IP Allowlist Ranges for Refresh Tokens

To improve security and help protect your Salesforce data from unauthorized access, set an IP range to allow refresh tokens. When you turn on Enforce Refresh Token IP Allowlist, only IPs in allowed ranges can complete the OAuth web server flow or the refresh token flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note IP allowlist ranges support both IPv4 and IPv6.

Refresh Token IP Allowlists differ from Trusted IP Ranges in a few ways. Trusted IP ranges require verification of requests from IP addresses outside the trusted range. The IP allowlist for refresh tokens completely blocks requests that come form outside the allowed ranges. Also, trusted IP ranges affect device activation and might not trigger activation even if the request comes from a trusted IP address. Refresh token IP allowlists have no affect on device activation requests, so device activation will be triggered as long as the request comes from an allowed IP address.

Configure IP range allowlists for refresh tokens. You can create up to 128 IP address ranges, with no more than 10,000 IP addresses total.

1. From Setup, in the **Quick Find** box, enter External Client Apps Manager, and then select **External Client Apps Manager**.
2. From the actions list for the external client app, select **Edit Settings**.
3. Turn on **Enforce Refresh Token IP Allowlist**.
4. In the Refresh Token IP Allowlist section, click **Add**.
5. For the start IP address, enter a valid IP address. For the end IP address, enter the same or higher IP address.
    
    Enter multiple, discontinuous ranges by clicking Add.