---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d7667a8599e45f8d550d4a6c74016890f44e8b39ed2cf4798f9f38d61331c2c
title: Test the Agentforce Commerce Client Deployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/agentforce-commerce-client/test-commerce-client-install.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/test-commerce-client-install.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8029356a2df80860b9b78244acae9442f6590df661acf90e44ee3a8544484ca8
products:
  - B2C Commerce
---
# Test the Agentforce Commerce Client Deployment

1. Open any storefront page and open your browser's developer tools.
2. In the **Network** tab, confirm the widget bundle (`messaging.umd.js`) returns a 200.
3. With `cc_isDevelopment` set to `true`, check the **Console** for `[CommerceClient]` messages.
4. Confirm the chat launcher appears in the configured position.
