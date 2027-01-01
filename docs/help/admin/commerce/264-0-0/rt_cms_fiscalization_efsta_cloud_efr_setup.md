---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89954ea82179469212b451f8d6ede8032a04e2142a5a4982714418eebd321e1a
title: Set Up EFSTA Cloud EFR in Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_efsta_cloud_efr_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_efsta_cloud_efr_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edb4bed5672cc2f3d81a88e5e12915c0b4cbd9dc5281db17d7011ecf0958b7e0
description: Configure Point of Sale CMS to connect to EFSTA (Electronic Fiscal Standards Association) Cloud EFR (Electronic Fiscal Register) with the credentials EFSTA provides. Then verify the connection with a test transaction.
products:
  - Commerce
release: "264"
---
# Set Up EFSTA Cloud EFR in Point of Sale CMS

Configure Point of Sale CMS to connect to EFSTA (Electronic Fiscal Standards Association) Cloud EFR (Electronic Fiscal Register) with the credentials EFSTA provides. Then verify the connection with a test transaction.

1. In CMS, go to **Integrations | Fiscalization**.
2. Select **Create** and set:
    1. **Country**: select France, Germany, or Austria.
    2. **Fiscalization Service**: select EFSTA.
3. Enter the EFSTA Cloud credentials:
    1. **API Key**: the EFSTA Cloud API key.
    2. **API Secret**: the EFSTA Cloud API secret.
    3. **Tax ID**: your tax identification number.
4. Review the **Authentication URL**.
    
    The field contains a default URL. Each EFR can have its own authentication URL. If your EFR uses a different URL, enter it.
5. For France, enter the **SIRET Number** and **NAF Code**. Germany and Austria don't need added fields.
6. Save your changes.
7. Submit a test transaction and confirm that Point of Sale authenticates with EFSTA Cloud EFR.