---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6c784b7146779739b019d681df0d7852063b01f1a5e3390709960dd3879fa13
title: Copy Component Code Snippet from Tableau Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/guides/sdk-integration-copy-asset.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/guide/sdk-integration-copy-asset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28d8f94588ec6a0748b4578ca4081c522e277ee15dbd7c21b20859844d759f8f
products:
  - Tableau Next
---
# Copy Component Code Snippet from Tableau Next

Tableau Next provides a quick start for embedding code directly from your dashboard, visualization or metric. The embed feature creates component code for your selected asset, that you can copy and use in your web app.

1. Open your asset in Tableau Next, click **Share**, and select the **Embed** tab.
    ![Tableau Next insights embedded in a third-party web app](https://developer.salesforce.com/docs/media/sdk/embedded_tn_embed_modal_upd.png '{"class": "image-framed"}')

2. To copy the code snippet for use in your web app, click **Copy Embed Code**. This snippet has a placeholder for the `AUTH_CREDENTIAL` value. This placeholder must be 
3. replaced with the generated Frontdoor URL value when you copy the code to your web app.

If you have any filters applied to your dashboard, visualization, or metric, they aren't present in the code snippet. In Winter '26, these filters aren’t supported. Adding and using filters must be done programmatically in your web app code.

---
[Next - Install the Tableau Next Embedding SDK](https://developer.salesforce.com/docs/analytics/sdk/guide/sdk-integration-install-sdk.md)