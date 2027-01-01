---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9f247d5846e7be360a4f221f7f1ff5e7d6bd094ee0bbc0cdaa16e64cbb51e9e
title: Update a Self-Managed SSL Certificate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_update_a_zones_self_managed_certificate.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_update_a_zones_self_managed_certificate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 004ad06b13251a5926ac8dfe8ba85793dd20051277275dc8c28aef8e83c6e5ce
description: When your self-managed SSL certificate expires, or you update the hostnames assigned to a self-managed SSL certificate, upload a replacement certificate in Business Manager for B2C Commerce and remap DNS.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Update a Self-Managed SSL Certificate

When your self-managed SSL certificate expires, or you update the hostnames assigned to a self-managed SSL certificate, upload a replacement certificate in Business Manager for B2C Commerce and remap DNS.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

For the DNS mapping rules and validation methods, see [DNS Mapping for eCDN Zones](https://help.salesforce.com/s/articleView?id=cc.b2c_dns_mapping_for_ecdn_zones.htm&release=264.0.0&type=5 "To route a hostname's traffic through its embedded CDN (eCDN) zone, map DNS from your provider to the zone and validate the zone's SSL certificate. Understand the mapping rules, validation methods, and certificate limits before you add or update a certificate.").

To renew a self-managed certificate with the CDN Zones API instead, see [eCDN Custom Certificates](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones-custom-certs.html#renew-a-custom-certificate) in the developer documentation.

For renewal timing, expiration checks, and what to do if a certificate expires, see [eCDN Certificate Lifecycle for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ecdn_certificate_lifecycle.htm&release=264.0.0&type=5 "See who renews each embedded CDN (eCDN) certificate, what to keep in place so that automatic renewal succeeds, and how to check expiry before it causes a storefront outage.").

To update the hostnames assigned to a certificate in a proxy zone, add a new certificate with all the hostnames, verify the hostnames, and then delete the old certificate. Adding all hostnames before you delete the old certificate avoids availability gaps.

For wildcard hostnames with self-managed certificates, include SANs for both the wildcard and root domains. See [Configure Wildcard Custom Hostnames](https://help.salesforce.com/s/articleView?id=cc.b2c_add_wildcard_custom_hostname.htm&release=264.0.0&type=5 "Use a single wildcard custom hostname (for example, *.merchantsite.com) to cover multiple subdomains and reduce onboarding and management overhead in B2C Commerce eCDN via Business Manager.").

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Sites** | **Embedded CDN Settings**.
3. Select a zone from the hostnames list and click **Certificate**.
4. On the Crypto tab, select the zone from the list.
    
    To view certificate details, click the chevron at the start of a certificate row. The expanded view shows certificate type, hosts, issuer, validation method, expiration details, and any TXT or CNAME records or verification actions required for unverified certificates.
5. From the certificate row actions menu, click **Edit** on the certificate you want to update.
    
    To remove a certificate instead, click **Delete**. A confirmation appears before deletion.
6. Select **Self-Managed Certificate**.
7. Click **Update Certificate**.
8. Paste the certificate and private key information from your Certificate Authority provider.
9. Select the hostname to which you want to assign the SSL certificate.
10. Click **Replace Certificate**.
    
    ![Replace Custom Certificate dialog with Self-Managed Certificate selected, showing certificate and private key fields with assigned hostname details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_self_managed_cert_update.png)
11. Copy the displayed verification text into your own DNS portal.
12. To check the status of hostname validation, click **Verify HostName**.
    
    Verification can take up to six hours.
13. Map DNS so that the hostname's traffic routes to its zone.
    
    See [Map DNS to an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_map_dns_to_ecdn_zone.htm&release=264.0.0&type=5 "After a hostname is active, map DNS at your provider so that the hostname's traffic routes to its embedded CDN (eCDN) zone. Use this procedure whenever you add or update a certificate for a zone.").