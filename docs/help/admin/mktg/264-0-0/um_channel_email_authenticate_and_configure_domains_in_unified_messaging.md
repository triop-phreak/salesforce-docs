---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bafbb9027a07ae82fc4094de5a995910dbbeeba4e8680b0dc755a9d03745a38b
title: Authenticate and Configure Domains in Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_authenticate_and_configure_domains_in_unified_messaging.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_authenticate_and_configure_domains_in_unified_messaging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5501fe569e362bbcea3b7487cf03c1d4b3e1f84db29d2e9fff52bb49338ac794
description: To send authenticated emails, you must set up and verify your sending domains in Unified Messaging. Authenticating your sending domains helps Internet Service Providers (ISPs) and enterprise mail servers recognize emails sent through Salesforce originate from your organization, not Salesforce itself. This authentication builds trust with Email Service Providers (ESPs), improves email deliverability, and strengthens your sender reputation.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Authenticate and Configure Domains in Unified Messaging

To send authenticated emails, you must set up and verify your sending domains in Unified Messaging. Authenticating your sending domains helps Internet Service Providers (ISPs) and enterprise mail servers recognize emails sent through Salesforce originate from your organization, not Salesforce itself. This authentication builds trust with Email Service Providers (ESPs), improves email deliverability, and strengthens your sender reputation.

Set up your domain and DNS records in Unified Messaging to verify sender identity and ensure compliance with DKIM, SPF, and DMARC.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)

Note DNS changes can take up to 48 hours to take effect across systems.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

## Understand Root Domains and Subdomains

A domain can include a root domain and subdomains that serve different purposes.

The root domain represents your organization’s main domain, while a sending subdomain is specifically for sending or tracking emails. Using subdomains helps you build a sending reputation separate from your corporate or transactional mail streams.

For example, if your From address is `noreply@marketing.yourcompany.com`,

- Root domain: `yourcompany.com`
- Sending subdomain: `marketing.yourcompany.com`

The subdomain appears in the From address of your emails and helps ESPs or mailbox providers associate your messages with your brand.

- **[Set Up and Authenticate a Sending Domain](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_and_authenticate_a_sending_domain.htm&release=264.0.0&type=5)**  
    Set up and verify your sending domains in Unified Messaging to authenticate that emails originate from your organization and not from Salesforce itself.
- **[Functional Subdomains in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_functional_subdomains_in_unified_messaging.htm&release=264.0.0&type=5)**  
    After you send an email, Email Service Providers (ESPs) and subscribers communicate back to the sender for scenarios, such as bounces, replies, or unsubscribes. To manage these inbound communications, Unified Messaging uses functional subdomains.
- **[CNAME Records for Functional Subdomains](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_cname_records_for_functional_subdomains.htm&release=264.0.0&type=5)**  
    To route inbound email responses correctly, each functional subdomain must have a corresponding CNAME record in your DNS provider.
- **[Configure CNAME Records with Your DNS Provider](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_configure_cname_records_with_your_dns_provider.htm&release=264.0.0&type=5)**  
    To simplify setup, Unified Messaging provides the complete CNAME record names and values. You can copy the values directly into your DNS provider’s interface.
- **[DNS Provider Behavior](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_dns_provider_behavior.htm&release=264.0.0&type=5)**  
    DNS providers differ in how they handle domain naming conventions. Understanding these differences helps prevent configuration errors.
- **[Verify and Activate Your Domain](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_verify_and_activate_your_domain.htm&release=264.0.0&type=5)**  
    After you add all DNS records, verify your configuration in Unified Messaging to confirm that Salesforce recognizes and authenticates your domain. Salesforce checks the correctness of all records before activating the domain for authenticated sending in Unified Messaging.

#### See Also

- _Knowledge Article:_
- [Knowledge Article: Marketing Cloud Next Email Authenticated Domains Setup and DNS Tips](https://help.salesforce.com/s/articleView?id=001533984&type=1&language=en_US)