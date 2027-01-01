---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d00d3d4415d993b0e12cbf9248aad0f735d4d92ee9d57473dcb533160f468ab7
title: Manage Trusted URLs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_trusted_urls_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6a1ea535676f40efbe4fdf12626af18eed10df4b28b38fe62ea33359aa37a6f
description: Specify the URLs that you trust to interact with your users and network. Use Content Security Policy (CSP) directives to control the types of resources that Lightning components, third-party APIs, and WebSocket connections can load from each trusted URL. If you enabled the Permissions-Policy HTTP header in Session Settings, you can also control which URLs can access browser features from Salesforce.
products:
  - Security
release: "264"
---
# Manage Trusted URLs

Specify the URLs that you trust to interact with your users and network. Use Content Security Policy (CSP) directives to control the types of resources that Lightning components, third-party APIs, and WebSocket connections can load from each trusted URL. If you enabled the Permissions-Policy HTTP header in Session Settings, you can also control which URLs can access browser features from Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103751e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103751e72 ">To create, read, update, and delete trusted URLs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103751e72 ">Customize Application AND Modify All Data</td>

          </tr>
        </tbody>
      </table>

For each trusted URL in Setup, you can specify CSP directives and Permissions-Policy directives. To specify the external URLs to which users can be redirected from Salesforce, see [Manage Redirections to External URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_external_redirects.htm&release=264.0.0&type=5 "Protect your users from untrusted external redirections away from Salesforce. First, review which kinds of redirections are automatically restricted and your options for restricting hyperlinks in Salesforce. Add the external URLs that you trust to an allowlist. Then specify what happens when a user clicks a hyperlink that takes them outside your Salesforce org."). To allow external sites to load your Visualforce pages or surveys in an inline frame (iframe), see [Specify Trusted Domains for Inline Frames](https://help.salesforce.com/s/articleView?id=xcloud.security_clickjack_specify_iframe_trusted_domains.htm&release=264.0.0&type=5 "To allow external sites to load your Visualforce pages or surveys in an inline frame (iframe), you must add each trusted domain to an allowlist in Session Settings. External domains that aren't on the allowlist can't frame your pages.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note To support integration across Salesforce products, Salesforce includes URLs in each CSP directive, even though those URLs aren’t defined as trusted URLs. Salesforce regularly updates those URLs based on the latest requirements.

After each update to your Trusted URLs, check the CSP header size of the related pages. Some infrastructure limits the maximum size of HTTP headers. If you allow multiple domains to frame content served by your org, keep the size of the CSP header under 12 KB. Salesforce customers report issues when the header size approaches 16 KB, and third parties often add to the header during processing.

## Add or Edit a Trusted URL

For each trusted URL in Setup, you can specify Content Security Policy (CSP) directives and Permissions-Policy directives. To help secure interactions with your Experience Cloud site, You can add Chrome extension as a trusted URL.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Trusted URLs**.
    
    ![The Trusted URLs Setup page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/session/trusted_urls.png)
2. To add a new trusted URL, click **New Trusted URL**.
3. To edit an existing trusted URL, click **Edit**.
4. If you’re adding a trusted URL, enter the API Name.
    
    Enter only underscores and alphanumeric characters. The name must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.
    
    If you edit the API name of an existing trusted URL, review your code and update references to the previous API name.
5. Edit or enter the trusted URL. Follow these formatting guidelines based on your connection type:
    
    - Standard URLs must include a domain name and can include a port. For example: `https://example.com` or `https://example.com:8080`. To reduce repetition, use an asterisk (\*) as a wildcard. For example, `*.example.com`. Ensure that you enter a valid URL that passes the syntax test. Don't include placeholders or invalid characters, such as `malformed^url.example.com` and `https://{subdomain}.example.com`.
    - Third-party APIs must begin with `https://`. For example, `https://example.com`.
    - WebSocket connections must begin with `wss://`. For example, `wss://example.com`.
    - Chrome extensions must include a 32-character extension ID using the format `chrome-extension://abcdefghijklmnopabcdefghijklmnop`. The ID can contain only lowercase letters a–p. Wildcards aren't supported in Chrome extension URIs.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note Before February 2025, it was possible to save a malformed URL. Malformed URLs are excluded from generated CSP HTTP headers. To keep your Trusted URLs list accurate, remove any malformed entries. You can use an Apex class to find all malformed URLs. See the knowledge article, [Identify Malformed Trusted URLs](https://help.salesforce.com/s/articleView?id=005317938&type=1&language=en_US).
6. If needed, enter or edit a description for the trusted URL.
7. To temporarily disable the trusted URL, deselect **Active**.
8. Specify at least one CSP directive or permissions policy directive for the trusted URL, and then save your changes.

## Specify CSP Directives for a Trusted URL

To help prevent cross-site scripting (XSS) and other code injection attacks, the Lightning component framework uses Content Security Policy (CSP) to impose restrictions on content. By default, the framework’s headers allow content to be loaded only from secure (HTTPS) URLs and forbid XHR requests from JavaScript. To use third-party APIs that make requests to an external (non-Salesforce) server or to use a WebSocket connection, add the server as a Trusted URL.

To enable the corresponding access for Apex, create a remote site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Not every browser enforces CSP. For a list of browsers that enforce CSP, see [caniuse.com](http://caniuse.com/contentsecuritypolicy)

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Trusted URLs**.
    
    You define the CSP context and directives in the Content Security Policy (CSP) Settings section of the Trusted URL page.
    
    ![The CSP Settings section of the Trusted URL page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/session/trusted_url_csp_settings.png)
2. To control which pages can load content from this trusted URL, select the CSP context.
    
    1. To apply the CSP directives to all supported context types, select **All**. This context is the default.
    2. To apply the CSP directives to Experience Cloud sites only, select **Experience Builder Sites**.
    3. To apply the CSP directives to Lightning Experience pages only, select **Lightning Experience pages**.
    4. To apply the CSP directives to your custom Visualforce pages only, select **Visualforce Pages**.
    
    For custom Visualforce pages, content is restricted to CSP Trusted Sites only if the page’s `cspHeader` attribute is set to `true`.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)
    
    Tip To specify CSP directives for one URL with two of the three CSP contexts, create two trusted URL records with different API names.
3. Select the CSP directives for this trusted URL. Each CSP directive controls access to a resource type. Lightning components can load the resources within Lightning or within your CSP-secured [Aura or LWR](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) sites.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note The CSP HTTP header size can't exceed 512,000 characters for the Experience Builder Sites context. The same limitation applies to the Lightning Experience Pages context.
    
    1. To allow Lightning components, third-party APIs, and WebSocket connections to load URLs that use script interfaces from this trusted URL, select **connect-src (scripts)**.
        
        To use the Salesforce Console Integration Toolkit from within a trusted URL, also add the trusted URL in the Security settings of Experience Builder for your [Visualforce sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US). Otherwise, you can’t load JavaScript resources from a third party, even if it’s a trusted URL.
        
        To use a JavaScript library from a third party, add the library to a [static resource](https://developer.salesforce.com/docs/platform/lwc/guide/create-resources.html), and then add the static resource to your component.
    2. To allow Lightning components, third-party APIs, and WebSocket connections to load fonts from this trusted URL, select **font-src (fonts)**.
    3. To allow Lightning components, third-party APIs, and WebSocket connections to load resources contained in `<iframe>` elements from this trusted URL, select **frame-src (iframe content)**.
    4. To allow Lightning components, third-party APIs, and WebSocket connections to load images from this trusted URL, select **img-src (images)**. This option is enabled by default.
    5. To allow Lightning components, third-party APIs, and WebSocket connections to load audio and video from this trusted URL, select **media-src (audio and video)**.
    6. To allow Lightning components, third-party APIs, and WebSocket connections to load style sheets from this trusted URL, select **style-src (stylesheets)**.

## Grant a Trusted URL Access to Browser Features

Select the permissions policy directives for a trusted URL. Each directive grants the trusted URL access to a browser feature.

To use this feature, enable the Permissions-Policy header in Session Settings. You can control access to a browser feature at the trusted URL level only when access for the corresponding feature is set to Trusted URLs Only in Session Settings.

1. Add or edit a trusted URL.
    
    You grant access to browser features in the Permissions Policy Directives section of the Trusted URL page.
    
    ![The Permissions Policy Directives section of the Trusted URLs page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/session/trusted_url_permissions_policy.png)
2. To grant this trusted URL permission access to the user’s camera, select **camera**.
3. To grant this trusted URL permission access to the user’s camera, select **microphone**.

#### See Also

- [Limit Interactions with External URLs and Origins](https://help.salesforce.com/s/articleView?id=xcloud.security_external_interactions.htm&release=264.0.0&type=5 "In our connected world, interaction with external websites and origins is a necessity. To protect your network and data, configure allowlists and enable settings that limit how Salesforce and external origins interact. And limit redirections that originate in Salesforce to URLs that you trust.")
- [Configure Remote Site Settings](https://help.salesforce.com/s/articleView?id=xcloud.configuring_remoteproxy.htm&release=264.0.0&type=5 "Configure settings for a remote site.")
- [_Secure Coding Guide_: Secure Coding WebSockets](https://developer.salesforce.com/docs/atlas.en-us.secure_coding_guide.meta/secure_coding_guide/secure_coding_websockets.htm)
- [_Lightning Aura Components Developer Guide_: Content Security Policy Overview](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/security_csp.htm)
- [Control Access to Browser Features](https://help.salesforce.com/s/articleView?id=xcloud.security_browser_features.htm&release=264.0.0&type=5 "To control whether requests to an external (non-Salesforce) server or URL can access the user’s camera and microphone, enable the Permissions-Policy HTTP header. Then select when to allow access to each of these browser features.")