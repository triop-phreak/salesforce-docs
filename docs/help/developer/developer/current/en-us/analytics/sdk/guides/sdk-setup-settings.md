---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cff19b4a4a347897894996a62b67262b97fe45197259f4f3b2bb49495b2c5c50
title: Update Salesforce Settings for Tableau Next Embedding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/guides/sdk-setup-settings.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/guide/sdk-setup-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00666cb42b20d4752b6648d1bde7305aa2f1f8f6050604a0ab385c8967310e52
products:
  - Tableau Next
---
# Update Salesforce Settings for Tableau Next Embedding

After creating your ECA, you need to update your Salesforce settings for trusted domains and use of cookies. Updating settings requires Salesforce Admin permissions.

## Update Session Setting for Trusted Domains

Add a trusted domain for the web app where you are embedding your insights.

1. At the top of any Salesforce page, click the setup gear icon, then click **Setup**.

   ![Setup gear icon](https://developer.salesforce.com/docs/media/sdk/setup_nav_standard.png '{"class": "image-xxs"}')

2. From the Setup page, enter _Session_ in the Quick Find box, and then select **Session Settings**.
3. Scroll down to **Trusted Domains for Inline Frames** and click **Add Domain**.
4. Enter the domain. Acceptable formats are `example.com`, `https://example.com`, and `*.example.com`.
5. Select **Lightning Out** for the iFrame type and save.

## Ensure First-Party Use of Salesforce Cookies is Disabled

1. From the Setup page, enter _My domain_ in the Quick Find box, and then select **My Domain**.
2. In Routing and Policies, check to see if **Require first-party use of Salesforce cookies** is enabled or disabled.
3. If this setting is enabled, click **Edit** for Routing and Policies, deselect **Require first-party use of Salesforce cookies**, and save.

   ![Edit screen for Routing and Policies with cookies disabled](https://developer.salesforce.com/docs/media/sdk/embedded_tn_disable_cookies.png '{"class": "image-lg"}')

---

[Next - Update Salesforce Settings for Tableau Next Embedding](https://developer.salesforce.com/docs/analytics/sdk/guide/sdk-setup-settings.md)
