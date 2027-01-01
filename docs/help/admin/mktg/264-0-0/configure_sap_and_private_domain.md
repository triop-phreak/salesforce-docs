---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc97c84eb999468e5a45ec39b7bc4f652898c13c94b379a00c67c62381798466
title: Configure a Sender Authentication Package or Private Domain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/configure_sap_and_private_domain.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.configure_sap_and_private_domain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd1540af2bafc1f3a3666a4f701c462faf60f52276b079ee5cbe65d3d15a03bc
description: Set up your domain to use authenticated email sending and a branded URL. To improve email deliverability and assure your customers that your messages are legitimate, turn on authenticated email sending. When you use a branded URL, the images and tracked links in your messages use a domain that you own instead of a generic one that Salesforce owns.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure a Sender Authentication Package or Private Domain

Set up your domain to use authenticated email sending and a branded URL. To improve email deliverability and assure your customers that your messages are legitimate, turn on authenticated email sending. When you use a branded URL, the images and tracked links in your messages use a domain that you own instead of a generic one that Salesforce owns.

Authenticated email sending is on by default when you use Sender Authentication Package (SAP) and is an optional feature with a private domain.

1. From Setup, in the Quick Find box, enter ssl, and then select **Domain SSL Certificates**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note The Sending Domain Records table lists existing sending domains. The Domain Records table lists branded URLs with their DNS and SSL status. This view also provides usage details for SAP, Private Domain, and SSL certificate licenses.
2. To configure a sending domain, click **New Domain**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note If this button is turned off, a SAP or Private Domain license isn’t available.
3. Enter a valid domain name and email address.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note The email address can belong to any domain. Marketing Cloud Engagement uses this address to send notifications about DNS configuration issues and SSL certificate renewals.
4. Select whether the domain is for email authentication and URL branding or only email authentication, and then click **Next**. If the domain is in use already, enter a different one.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note If the email authentication and URL branding option isn’t available, a new SAP license is required. If the email authentication-only option isn’t available, a new Private Domain license is required.
5. Select the IP address configuration that fits your requirements.
    1. Salesforce shared IP—If you plan to send fewer than 100,000 emails per month, select this option. Don’t select this option for a new sending domain on a tenant that was configured previously with a dedicated IP address.
    2. New dedicated IP—If you plan to send more than 250,000 emails per month, select this option. You can also select this option when sending more than 100,000 emails per month. Next, select whether the email sends are commercial, transactional, or both. This option is available only for domains used for email authentication and URL branding.
    3. Current dedicated IP—To use an IP address that you purchased previously, select it from the dropdown list. Next, select the email send type.
6. To use Reply Mail Management (RMM), select **Yes**, and enter a forwarding email address.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note RMM is available if you’re configuring this domain for email authentication and URL branding.
7. Select how to manage DNS, and then click **Next**.
8. Review the domain configuration options, and then click **Submit**. The confirmation page provides instructions about DNS delegation management.
9. If you delegated DNS management to Salesforce, configure your DNS server to point to the Marketing Cloud Engagement servers listed in [Custom Domain or Subdomain Delegation](https://help.salesforce.com/s/articleView?id=mktg.mc_es_subdomain_delegation_guide.htm&type=5&language=en_US).
10. For a self-hosted DNS, go to the Sending Domain list on the main page, and select **Download Zone File** from the domain’s action menu. Apply the zone file to the DNS configuration for your domain.

View the status of your domain in the Sending Domain Records table on the domain management page.

- Pending DNS validation—The DNS changes haven't been validated yet. The process continues only after you complete the DNS configuration for your domain.
- In progress—The DNS changes have been detected, and the domain is being set up. Setup can take up to five business days to complete.
- Active—The domain is ready to use.

To cancel a submitted request before the domain is active and configured, select **Stop Configuration** from the domain’s action menu. If Stop Configuration is turned off or if you want to change your domain settings after the initial setup process, contact your account executive or Salesforce Support.

#### See Also

- [Working with the Email Sender Authentication Package](https://help.salesforce.com/s/articleView?id=mktg.mc_es_sender_authentication_package.htm&release=264.0.0&type=5 "To brand your links and image URLs with your authenticated sending domain, use the Sender Authentication Package (SAP) for Marketing Cloud Engagement. The consistent branding that SAP offers can help any marketer improve sender reputation and subscriber trust, while ensuring domain-level compliance with bulk-sender guidelines. Customers who send more than 250,000 email messages per month must use SAP.")
- [Licenses and Considerations for a Sender Authentication Package and Private Domain](https://help.salesforce.com/s/articleView?id=mktg.considerations_sap_and_private_domain.htm&release=264.0.0&type=5 "If you try to brand domains and URLs and find that some options are turned off, some Sender Authentication Package (SAP), Private Domain, or SSL certificate licenses are missing. Contact your Salesforce account executive or Salesforce Customer Support for assistance.")