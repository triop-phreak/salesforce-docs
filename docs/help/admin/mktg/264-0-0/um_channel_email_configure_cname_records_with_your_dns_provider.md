---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4edabfb9b40a2a75cd31cf73e06dc8ce788b23db0a27a89632b76fdbfba7c1e
title: Configure CNAME Records with Your DNS Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_configure_cname_records_with_your_dns_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_configure_cname_records_with_your_dns_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33b41b11453375c4fd408c923410063a5ce26d1f31eaa07b1671e0e152eb7863
description: To simplify setup, Unified Messaging provides the complete CNAME record names and values. You can copy the values directly into your DNS provider’s interface.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configure CNAME Records with Your DNS Provider

To simplify setup, Unified Messaging provides the complete CNAME record names and values. You can copy the values directly into your DNS provider’s interface.

1. From **Setup**, in the **Quick Find** box, enter Authenticated Domains, and then select **Authenticated Domains**.
2. From the menu next to your domain, click **Show Details**.
3. Under **Set Up Your DNS Records**, copy the CNAME details from the **Name** and **Value** columns.
4. Paste the entries into your DNS provider’s console.

Your DNS provider’s user interface may differ in how it handles subdomain entries. For guidance, see [DNS Provider Behavior](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_dns_provider_behavior.htm&language=en_US&type=5).

#### See Also

- [Knowledge Article: Marketing Cloud Next Email Authenticated Domains Setup and DNS Tips](https://help.salesforce.com/s/articleView?id=001533984&type=1&language=en_US)