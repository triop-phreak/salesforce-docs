---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3cb60fb520f5f2d2c717c6104d2880900247c4e256d992a8510f86ebca81e0d
title: Create an Access Key for Logins for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_access_keys_for_business_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_access_keys_for_business_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c962eb4bdd7792ae938d22015f5adc097a105552ab580e5ee9c86cdc298c6c7
description: If your organization uses unified authentication, you can log in to Business Manager by using an external app access key instead of a unified authentication password. External apps include WebDAV File Access and UX Studio, Agent User Login and OCAPI, and Protected Storefront Access. Access keys expire after a year. If you enter an access key incorrectly six times, you can't use that access key or your password to log in to that authentication scope.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create an Access Key for Logins for B2C Commerce

If your organization uses unified authentication, you can log in to Business Manager by using an external app access key instead of a unified authentication password. External apps include WebDAV File Access and UX Studio, Agent User Login and OCAPI, and Protected Storefront Access. Access keys expire after a year. If you enter an access key incorrectly six times, you can't use that access key or your password to log in to that authentication scope.

Business Manager users with the Manage\_Users\_Access\_Keys permission can generate, delete, and rotate access keys for other users via a Data API call. The API automates access key generation and rotation for users who primarily use in-store apps to log in to the B2C platform. By using this API, these Business Manager users no longer need to log in to Business Manager to generate or rotate access keys manually.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In Business Manager, open your username in the bottom-left corner.
2. Click **Manage Access Keys**.
    
    Enable, disable, or delete access keys as needed. If an access key is expired or disabled, you can't use that access key or your password to log in.
3. Click **Generate Access Key**.
4. Select a scope for your key to determine what the key can log in to.
5. Click **Generate**.
6. Click **Download** to download a CSV file with your access key.
    
    You can't access this key after you close this page. Keep the key in a safe place for future use.
7. After you download your key, click **Close**.

#### See Also

- [OCAPI Data API User Resources](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/ocapi-data-api?meta=Summary)