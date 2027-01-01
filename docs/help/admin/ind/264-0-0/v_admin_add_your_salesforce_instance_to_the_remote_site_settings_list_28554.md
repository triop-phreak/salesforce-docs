---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e2bc0e32b6d55fc97f1aca68eeed3c5776c363f3dcb9b9f56bcd23166e9c7d2
title: Add your Salesforce Instance to the Remote Site Settings List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_add_your_salesforce_instance_to_the_remote_site_settings_list_28554.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_add_your_salesforce_instance_to_the_remote_site_settings_list_28554.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 783b2d47d4ab6a296f9a8a85c6de3c05f7379329c4ec9bbedeff230fec8b6271
description: To generate classes, Vlocity applications use the SFDC Tooling API, a web service that requires a callout. Your organization has a unique Salesforce instance—for example, na17.salesforce.com or na18.salesforce.com—that you must add to the Remote Site Settings list.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add your Salesforce Instance to the Remote Site Settings List

To generate classes, Vlocity applications use the SFDC Tooling API, a web service that requires a callout. Your organization has a unique Salesforce instance—for example, `na17.salesforce.com` or `na18.salesforce.com`—that you must add to the Remote Site Settings list.

To add your Salesforce instance to the Remote Site Settings list:

1. From Setup, click **Security Controls**, and then click **Remote Site Settings**.
2. Click **New Remote Site**.
3. In the **Remote Site Name** field, enter SFDC\_Tooling\_API.
4. In the **Remote Site URL** field, enter your Salesforce instance Id. To find your instance Id, look at the URL in the navigation bar of your browser.
5. Select **Active**.
6. Click **Save**.
    
    ![The Remote Site Name is SFDC\_Tooling\_API. The Remote Site URL is https://cs81.salesforce.com.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_remotesiteedit.png)