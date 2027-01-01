---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cc51c5d18b80550346bfe2c7498ecbcaa5e71f723ffc81db7a52ff709e3b12c
title: Prepare to Use Forms on an External Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_form_external_prep.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_external_prep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7983e7d89455fe2b62a6a24bc0251070a0e9aeb86049096cbf1ccbc2f8dfb43e
description: Before you embed a form on an external site, configure your Salesforce org so that the site can communicate with your Experience Cloud site.
products:
  - Marketing
release: "264"
---
# Prepare to Use Forms on an External Site

Before you embed a form on an external site, configure your Salesforce org so that the site can communicate with your Experience Cloud site.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38302e48">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38302e48 ">To configure forms for external sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38302e48 ">
              <p>Modify All Data</p>
              <p>OR</p>
              <p>Marketing Cloud Admin permission set</p>
              <p>OR</p>
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that these items are ready:

- You have an active Experience Cloud site that's connected to your Marketing Cloud Next instance.
- Your Marketing Cloud Next form is published and you have the generated embedding code, which consists of two `<script>` tags and a custom HTML fragment element.
- You've identified the full origin URL of the external site where you plan to embed the form.
- The external site supports JavaScript execution and iframe embedding.
- To make sure that activities are tracked, align all your web pages and Salesforce content under your root domain. Industry standards are moving away from third-party cookie tracking, so we recommend that you use first-party domain alignment.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_important.png)

Important To use reCAPTCHA on a form that's hosted on an external site, add the form by using the embedding code from the form's **Embed** tab. Don't use an iframe to embed the landing page that contains the form. reCAPTCHA attaches to the page that hosts the iframe, not to the content inside it, so the form doesn't receive a reCAPTCHA token. The submission fails with the error No token was provided. However, the form still shows the "Thank you" message, so visitors don't see that the submission failed.

#### See Also

- [Embed a Form on an External Site](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_external_embed.htm&release=264.0.0&type=5 "Deliver a form from exactly where you need it by embedding it on your own hosted web page.")
- [_Knowledge Article:_ Marketing Cloud Next Embedded Forms Troubleshooting](https://help.salesforce.com/s/articleView?id=005321446&type=1&language=en_US)

## Add the External Site to Cross-Origin Resource Sharing (CORS)

Add the external site as an origin for cross-origin requests between the site and your Salesforce org. Cross-Origin Resource Sharing (CORS) allows web browsers to request resources from other origins.

1. In Setup, search and select **CORS Allowed Origin List**.
2. Click **New**.
3. For **Origin URL Pattern**, enter the external site's origin. For example, `https://www.example.com`.
4. Click **Save**.

## Configure Clickjack Protection

Update clickjack protection on the Experience Cloud site so that external sites can embed your site's content in a Salesforce iframe. The form embedding code relies on Lightning Out, which is a feature that creates an iframe for loading content from your Experience Cloud site.

Set the clickjack protection to one of these levels:

- **Allow framing of site pages on external domains (good protection)**: Select this option if you’re hosting the form on a website where your HTML runs directly on the page. For example, a custom-built site, CMS, or static hosting provider. This protection level restricts framing to the domains that you add, maintaining clickjack protection while activating the form embedding code.
- **Allow framing by any page (no protection)**: Select this option if you’re hosting the form on a platform that generates multiple URLs between your site and the Salesforce iframe. Because the URLs are dynamic, you can’t add them to the Trusted Domains list in advance. For example, Google Sites uses domains such as `www.gstatic.com` and `*.atari-embeds.googleusercontent.com` to embed content.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_important.png)
    
    Important This option removes all clickjack restrictions on the Experience Cloud site, which means any external page can frame it. Use it only when **Allow framing of site pages on external domains (good protection)** isn't compatible with your hosting platform.

1. In Setup, search and select **All Sites**.
2. Next to the Experience Cloud site connected to your Marketing Cloud forms, click **Builder**.
3. In Experience Builder, select **Settings | Security & Privacy**.
4. Under Clickjack Protection Level, select a clickjack protection level based on your external hosting platform.
    
    If you select **Allow framing of site pages on external domains (good protection)**, add external domains where you plan to embed the form.
    
    1. Under Trusted Domains for Inline Framing, click **\+ Add Trusted Domain**.
    2. Enter the external site URL. For example, `https://www.example.com`.
    3. Repeat the steps for each external domain.

## Add the External Domain as a Trusted Site for Scripts

Enable scripts from the external site to interact with your Experience Cloud site.

1. In Experience Builder, select **Settings | Security & Privacy**.
2. Under Trusted Sites for Scripts, click **\+ Add Trusted Site**.
3. For **Trusted Site Name**, enter a descriptive name for the site.
4. For **Trusted Site URL**, enter the external site URL. For example, `https://www.example.com`.
5. Verify that the status is active.
6. Click **Save**.

## Publish the Experience Cloud Site

Publish the Experience Cloud site to make sure that the configuration changes in Experience Builder take effect. Always republish the site after updating security settings. If you don't republish the site, your external form shows a frame-ancestors 'self' Content Security Policy error.

1. In the Experience Builder toolbar, click **Publish**.
2. Click **Publish** again.
3. Wait for the publish process to complete.

## Add the Embedding Code to Your External Site

After you configure your Salesforce org, copy the auto-generated embedding code and then add it to your external site.

1. From the Content tab, open your published form for editing.
2. On the Embed tab, click **Copy Code** to copy the embedding code snippet to your clipboard.
3. Paste the entire code snippet into your external site's HTML, at the location you want the form to appear.
    1. Place the two `<script>` tags for hosting and Lightning Out bootstrap above the form's intended location.
    2. Insert the custom HTML `<fragment>` element where you want the form to appear.

Marketing Cloud Next generates the embedding code from the published version of the form. If you update the form content, republish the form to refresh the embedding code.

## (Optional) Configure Web Tracking

Track visitor interactions on your external site by using an attribute on the fragment element. When you set the attribute value to `true`, the form uses the Data 360 Web SDK to track the interactions.

- To turn on web tracking, set `data-web-tracking="true"` and [configure the Data 360 Web SDK connector](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_web_connector.htm&type=5&language=en_US).
    
    When web tracking is on but the Data 360 Web SDK isn't configured, the browser console shows a message stating that the Web SDK isn't available. This message is informational and doesn't prevent the form from rendering or accepting submissions.
- To turn off web tracking, set `data-web-tracking="false"`.