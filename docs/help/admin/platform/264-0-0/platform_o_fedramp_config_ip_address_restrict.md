---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d66571f6fb080f6a68addcf78639875a3b7c0b89b1d200c4d20e187de1de5b91
title: Configure IP Address Restrictions for FedRAMP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_fedramp_config_ip_address_restrict.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_fedramp_config_ip_address_restrict.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11c1148061688d57e8295eac23b6081af3dc8569aa577e929343e6c6ab436cce
description: We recommend establishing trusted IP addresses or ranges to help ensure that only trusted sources are allowed to access the Own Government Cloud platform.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Configure IP Address Restrictions for FedRAMP

We recommend establishing trusted IP addresses or ranges to help ensure that only trusted sources are allowed to access the Own Government Cloud platform.

The Master Admin can establish IP restrictions.

1. To open the Security Page, click the Security icon.
2. In the Permitted IPs section, click **Add**. The Add Network option appears.
3. Enter the IP address to permit (in masked IPv4 format) and click **Add**. It appears in the IP Address table. Enter a subnet mask.
4. After you've added all the IP addresses you want to permit, turn on **Enable permitted IPs**. If your current IP address isn't one of the permitted IP addresses, the toggle is disabled.
5. The Enable Permitted IPs message appears. Click **Enable**.
6. The toggle turns blue with a checkmark to confirm that only permitted IP addresses can access the platform.