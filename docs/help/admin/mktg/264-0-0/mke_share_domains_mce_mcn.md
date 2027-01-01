---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a75c2c477d8969bed152007fb0698e627d0ea113bd72b83d246c1d2dbe55dade
title: Share Email Sending Domains with Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_share_domains_mce_mcn.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_share_domains_mce_mcn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ec2c51e5709118f53f0d23941fbf320889b56a73be7f91068ed3bc2bcccd5cf
description: Share your established sending domains from Marketing Cloud Engagement with Marketing Cloud Next to preserve your domain authentication and brand identity and simplify setup. Shared domains remain active in Marketing Cloud Engagement, so you can send emails concurrently from both products during and after your transition.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Share Email Sending Domains with Marketing Cloud Next

Share your established sending domains from Marketing Cloud Engagement with Marketing Cloud Next to preserve your domain authentication and brand identity and simplify setup. Shared domains remain active in Marketing Cloud Engagement, so you can send emails concurrently from both products during and after your transition.

To share and manage email domains, you need the Salesforce Admin role or equivalent permissions. If you use self-hosted DNS records, your IT team and deliverability specialists can also help manage them.

Before you begin, review this information:

- To begin, you must have a Marketing Cloud Engagement+ subscription with a connected Org-To-BU mapping established.
- You can share Sender Authentication Package (SAP) and Private domains only.
- Salesforce automatically imports the From addresses associated with your selected domains into Marketing Cloud Next.
- Marketing Cloud Engagement domains delegated to Salesforce may be set to Active immediately after sharing and may be used for Marketing Cloud Next email sends.
- Self-hosted domains copy over in Draft status. To activate them, add the additional DNS records provided in the Manual DNS Record Information window to your DNS provider.
- Domain sharing is a one-time copy, not an ongoing connection between the two products. Any configuration changes in either Marketing Cloud Engagement or Marketing Cloud Next after you share the domains apply only to the environment where the update was made.
- After sharing, From addresses are managed independently in each product.

To share email sending domains:

1. In Setup, enter Connect Data in the Quick Find box, then select **Connect Data**.
2. Make sure that you're connected to Marketing Cloud Engagement.
    
    For more information, see [Set up connection Data 360](https://help.salesforce.com/s/articleView?id=mktg.mke_configure_connect_mce.htm&language=en_US&type=5).
3. Under **Additional Features**, click **Manage**.
4. In the **Share Domains to Marketing Cloud Next** dialog box, select the domains to share.
5. By default, Salesforce imports all eligible From addresses associated with your selected domains. When many From addresses are associated with a domain, Salesforce displays a summary count. To add From addresses manually instead, deselect the **Automatically import From Addresses associated with these domains** checkbox.
6. Click **Share**.
7. [Confirm Setup of Shared Authenticated Domains.](https://help.salesforce.com/s/articleView?id=005460252&type=1&language=en_US)
8. For self-hosted domains, click **Show Details**, and then complete these steps:
    1. Click Manual DNS Record Information to view the CNAME records in the **Additional DNS Records** section.
    2. Add the additional DNS CNAME records to your DNS provider. Salesforce adds three new DKIM keys for outbound security and more inbound routing records append with a `-um` value, such as `bounce-um`. Don't modify your existing Marketing Cloud Engagement records. You don't need to add a DMARC record because Marketing Cloud Next inherits your existing Marketing Cloud Engagement DMARC policy.
    3. After you add the additional records to your DNS provider, select the confirmation checkbox, then click **Activate my Domain**.
    4. Verify the domain status in the **Authenticated Domains** page. When the status is **Active**, the domain is ready for concurrent sending from Marketing Cloud Engagement and Marketing Cloud Next.
    5. If your DNS values fail validation, an error notification appears indicating which fields didn't pass. Update those values with your DNS provider and verify the domain again.

#### See Also

- [_Knowledge Article_: Marketing Cloud Next - Domain Warming](https://help.salesforce.com/s/articleView?id=005318368&type=1&language=en_US)