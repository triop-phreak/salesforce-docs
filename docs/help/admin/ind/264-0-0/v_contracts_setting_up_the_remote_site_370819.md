---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a9337b312a77b88c5e39c62146bbf491ee52f57d17ac145ebdccda79d04ef92
title: Setting Up the Remote Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_setting_up_the_remote_site_370819.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_up_the_remote_site_370819.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6febc8f1d38b38260deb5fd90b2fc29a550ca0cea96018800fc5dd8078725c3
description: To configure DocuSign to work with Contract Lifecycle Management, you must connect Salesforce to a DocuSign account. You set up the DocuSign remote site as one of the websites your Salesforce org can invoke.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Setting Up the Remote Site

To configure DocuSign to work with Contract Lifecycle Management, you must connect Salesforce to a DocuSign account. You set up the DocuSign remote site as one of the websites your Salesforce org can invoke.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

Since DocuSign places a 15-minute minimum interval requirement between two successive calls, Salesforce strongly recommends that you maintain a separate DocuSign account for each org. Sharing a DocuSign account between orgs can result in DocuSign processing delays.

To set up the remote DocuSign site:

1. From Setup, in the Quick Find box, enter Remote Site Settings.
2. Click **Remote Site Settings**.
3. Click **New Remote Site**.
    
    ![The Remote Site Edit window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/set_up_the_remote_site.jpg)
4. Enter the following information:
    
    - The **Remote Site Name** is DocuSignProduct.
    - The **RemoteSiteURL** ishttps://www.docusign.net.
5. Click **Save**.