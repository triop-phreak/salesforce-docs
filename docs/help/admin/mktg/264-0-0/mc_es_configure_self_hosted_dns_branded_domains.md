---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81df190da4804c128a947367c5557690be449cda3d657b2e5f9674af3a0fcb4a
title: Configure Self-Hosted DNS for Custom Domains Routed Through a Proxy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_configure_self_hosted_dns_branded_domains.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_configure_self_hosted_dns_branded_domains.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 938f5322db704ad9e41a8daa6403ae42560793a24ceb0d0469788b3636c77d9a
description: Custom domains hosted by Marketing Cloud Engagement route directly to Engagement servers by default, and Salesforce manages the security for those domains. If your security policy requires a proxy or web application firewall (WAF) for all your domains, self-host DNS and point the proxy at the Domain Specific Endpoint (DSE) so that Salesforce can provision and renew SSL certificates for the domain.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure Self-Hosted DNS for Custom Domains Routed Through a Proxy

Custom domains hosted by Marketing Cloud Engagement route directly to Engagement servers by default, and Salesforce manages the security for those domains. If your security policy requires a proxy or web application firewall (WAF) for all your domains, self-host DNS and point the proxy at the Domain Specific Endpoint (DSE) so that Salesforce can provision and renew SSL certificates for the domain.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note If you have a proxy or a WAF configured for all your domains, make an exception for custom domains that are hosted on Engagement servers so that their traffic reaches Engagement directly. Salesforce manages the security for those domains on your behalf, including SSL certificate provisioning and renewal.

To self-host DNS, see [DNS Record Maintenance for Your Marketing Cloud Engagement Custom Domain and Email Sending](https://help.salesforce.com/s/articleView?id=mktg.mc_es_dns_record_maintenance.htm&type=5&language=en_US). To delegate DNS, see [Custom Subdomain Delegation](https://help.salesforce.com/s/articleView?id=mktg.mc_es_subdomain_delegation_guide.htm&language=en_US&type=5).

If your security policy doesn't allow bypassing your WAF or if you need to use a proxy for other reasons, understand these constraints:

- DNS can’t be delegated to Salesforce, so you must self-host DNS.
- There are two separate connections to manage for end-to-end connectivity and security:
    - The client-to-proxy connection: From a client or browser to your proxy
    - The proxy-to-origin connection: From your proxy to the Engagement server
- The proxy must route to the DSE so that the proxy-to-origin connection can be secured and its SSL certificate can be renewed. The proxy setup can still cause the UI-based SSL certificate installation and renewal to fail.
- When you use a Salesforce-supplied SSL certificate for the proxy-to-origin connection, the proxy must not block the DigiCert or Amazon Certificate Manager certificate authorities (CAs) from performing token-based Domain Control Validation (DCV) by using the Engagement fileshare.
- Order of operations: First secure the client-to-proxy connection with an SSL certificate on the proxy, and make sure that traffic is routed to the Engagement server. The proxy must not require the proxy-to-origin connection to be secured before the client-to-proxy connection is secured and traffic is routed end-to-end. This order enables Salesforce to automatically verify that traffic reaches the Engagement server and secure the proxy-to-origin connection when the custom domain is first configured, or later secured, in the Engagement user interface.

1. For end-to-end connectivity, configure the proxy to point to the DSE on the proxy-to-origin connection.
    1. From Setup, in the Quick Find box, enter ssl, and then select **Domain SSL Certificates**.
    2. To find the DSE for your domain, from the action dropdown menu on your domain’s row, select **View Self-Hosted DNS Settings**.
    3. Point the CNAME record to the Domain Specific Endpoint (DSE) for your custom domain.
        
        Even though a correctly configured A record doesn’t report a DNS status error, we strongly recommend for using a CNAME record that points to the DSE instead. Routing to the DSE instead of the Engagement server IP address helps ensure reliable SSL certificate provisioning and renewals for end-to-end security, along with end-to-end connectivity. Salesforce can then update the hosting server without requiring a change to your DNS.
2. For end-to-end security, secure both the proxy-to-origin and client-to-proxy connections, in that specific order.
    1. To secure client-to-proxy connection and display HTTPS on your customers’ clients and browsers when reaching your custom domain, install an SSL certificate on the proxy.
    2. To secure the proxy-to-origin connection for your custom domain, select **Secure This Domain** from the action dropdown menu on your domain’s row. After the domain’s SSL status shows "Secured", update the proxy to attempt HTTPS on the proxy-to-origin connection.

The Engagement server periodically checks end-to-end connectivity and security every 7 days and reports them through the DNS status and SSL status, respectively, on the Domain SSL Certificates summary page. The end-to-end security probe verifies that valid SSL certificates exist on both the proxy and the Engagement server. The DNS status shows an error when:

- A correct CNAME record isn’t found.
- A CNAME record is found, but its value doesn’t match the DSE.
- A valid A record isn’t found.
- A valid A record is found, but its value doesn’t match the server IP address that belongs to the domain.