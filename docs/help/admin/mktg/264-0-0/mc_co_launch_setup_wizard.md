---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 386c040abf611df35f947cd7ca7d64b948e082e87ee6a0fb2c1baa4c1a90b647
title: Launch the Setup Wizard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_launch_setup_wizard.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_launch_setup_wizard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 349cd6238863b3a5a4fa847161b4a5928fbedfe1698d22191d53ab5552bec033
description: To configure Marketing Cloud Connect for Marketing Cloud Engagement in Sales or Service Cloud, launch the setup wizard in Salesforce Classic UI.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Launch the Setup Wizard

To configure Marketing Cloud Connect for Marketing Cloud Engagement in Sales or Service Cloud, launch the setup wizard in Salesforce Classic UI.

This process launches the setup wizard to automatically add required IP addresses to the allowlist, create required workflows, and set up new permission sets.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_important.png)

Important Lightning Experience doesn’t support the setup wizard.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note Custom domains aren’t required to use the setup wizard. However, if you don’t use the setup wizard, manually add IP Addresses to the allowlist and create workflows.

1. In the Sales or Service Cloud Setup menu, click **Security Controls** under Administer.
2. Click **Session Settings**.
3. Save without changing anything.
4. In the Sales or Service Cloud, navigate to the **Marketing Cloud** tab.
5. Agree to verify the Metadata API remote site.
6. Start the automatic setup wizard.
7. Ensure that you completed the pre-install tasks.
8. Agree to the terms.
9. To run the setup wizard, click **Configure Marketing Cloud Connect**.
10. Click **Okay** when the wizard is complete.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note If you couldn’t automatically verify the Metadata API remote site, follow these steps to install the remote site manually.
11. In the Sales or Service Cloud Setup menu, click **Security Controls** under Administer.
12. Click **Remote Site Settings**.
13. Click **New Remote Site**.
14. Edit the new remote site with this information.
    - Remote Site Name: MetadataAPI
    - Remote Site URL: https://{domain}.salesforce.com
    - Description: Remote site setting to make callouts
15. Save the remote site.

![Configure CRM - Step 5](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/mc_cross-cloud_products/images/connect---3-5-configure-crm.png)

- **[Add IP Addresses to Allowlist in Marketing Cloud Connect](https://help.salesforce.com/s/articleView?id=mktg.mc_co_add_ip_addresses_to_allowlist.htm&release=264.0.0&type=5)**  
    If you didn’t use the Marketing Cloud Connect Setup Wizard, follow these steps to manually add IP addresses to your allowlist. The allowlist identifies them as safe and grants access to trusted networks, allowing Marketing Cloud Connect for Marketing Cloud Engagement to communicate across networks.