---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 999a2aef6797d077ac877cf07655e3099f05d4978ffc6f98923b83227be2d0e9
title: Protect Sensitive Information in Your URLs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_settings_referrer_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_settings_referrer_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bbd21bcc9f826a6c96276dd94f33aac2b0182321e8bc0562d099831084d5324
description: To protect sensitive information in your URLs, such as an org ID, enable the referrer-policy HTTP header. When an action in Salesforce makes a request to another URL, the website receiving that request can see information about the origin. For example, when a Salesforce page loads an image, the website where the image lives can see the URL of that Salesforce page. And when you click a link, the website that you visit can see the URL of the Salesforce page where the link lives. The referrer-policy HTTP header controls how much of that URL, or referrer, is shared during that request.
products:
  - Security
release: "264"
---
# Protect Sensitive Information in Your URLs

To protect sensitive information in your URLs, such as an org ID, enable the referrer-policy HTTP header. When an action in Salesforce makes a request to another URL, the website receiving that request can see information about the origin. For example, when a Salesforce page loads an image, the website where the image lives can see the URL of that Salesforce page. And when you click a link, the website that you visit can see the URL of the Salesforce page where the link lives. The referrer-policy HTTP header controls how much of that URL, or referrer, is shared during that request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Essentials</strong>, <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Group</strong>,
                <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                <strong>Developer</strong>, and <strong>Database.com</strong> Editions
              </p>
            </td>
          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57473e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57473e67 ">To modify session security settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57473e67 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Session Settings**.
2. In the Referrer URL Protection section, select **Include Referrer-Policy HTTP header**.
    
    When this setting is enabled, all pages served by Salesforce include the `referrer-policy` HTTP header. When this setting is disabled, browsers use their default referrer-policy directive, which usually exposes your full URL.
3. Select an HTTP Referrer Policy.
    1. To send the referrer URL for same-origin requests, to send the origin only for cross-origin requests on the same protocol, and to omit the referrer when the target website is on a downgraded protocol, select **strict-origin-when-cross-origin**. This is the default.
    2. To never include the referrer, select **no-referrer**.
    3. To always send the origin only, select **origin**.
    4. To omit the referrer for cross-origin requests, select **same-origin**.
    5. To send the origin only for requests with the same protocol level and to omit the referrer when the target website is on a downgraded protocol, select **strict-origin**.
4. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

Let’s look at how URLs are shared with the strict-origin-when-cross-origin HTTP Referrer Policy.

Start on your user profile on an Experience Cloud site with the URL https://MyDomainName.my.site.com/pageName/s/profile/userId. When you click a link on your profile to another Experience Cloud site page with the URL https://MyDomainName.my.site.com/pageName, both URLs are on the site.com domain, and both URLs use the HTTPS protocol. So the full URL of your user profile is shared as the referrer.

That Experience Cloud site page includes an embedded image with the URL http://example.com/images/header\_image.png. Loading that image is an example of a request with a downgraded protocol because the site page uses HTTPS but the target URL uses HTTP. The request to load the image includes no referrer information.

Then you click a link on that Experience Cloud site page to access a report with the URL https://MyDomainName.lightning.force.com/lightning/r/Report/reportId/view. This action initiates a cross-origin request because site.com and force.com are different domains. And both URLs use the same protocol: HTTPS. So in this case, the request includes only the origin as the referrer. The origin is the URL without the path, in this case, https://MyDomainName.my.site.com. A request to an external website on the same protocol, such as https://www.example.com, also includes only the origin as the referrer.

To help you select a current policy, deprecated policies appear at the end of the HTTP Referer Policy list. These policies aren’t recommended.

- no-referrer-when-downgrade: This policy isn’t recommended because the full URL of the page is exposed to cross-origin requests to the same or a higher protocol level. For example, requests from HTTPS to HTTPS and requests from HTTP to either HTTP or HTTPS.
- origin-when-cross-origin: This policy isn’t recommended because multiple browsers no longer support this policy. Select **strict-origin-when-cross-origin** instead.
- unsafe-url: This policy isn’t recommended because the full URL of the page is exposed to requests from insecure origins.

For more information on HTTP Referrer Policy values, including examples, see the [Referrer-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy) entry in the MDN Docs HTTP Guide.

#### See Also

- [Limit Interactions with External URLs and Origins](https://help.salesforce.com/s/articleView?id=xcloud.security_external_interactions.htm&release=264.0.0&type=5 "In our connected world, interaction with external websites and origins is a necessity. To protect your network and data, configure allowlists and enable settings that limit how Salesforce and external origins interact. And limit redirections that originate in Salesforce to URLs that you trust.")