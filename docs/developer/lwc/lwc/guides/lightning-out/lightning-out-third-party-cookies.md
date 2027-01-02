---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19c83e7760b786b2e1be88c895281e2b2f7dd003af7349b3e869433e65f1d483
title: Enable Browser Third-Party Cookies for Lightning Out (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/lightning-out/lightning-out-third-party-cookies.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-third-party-cookies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eee46a1a3d9ac4b5a24cc4dece242655d9cac6d776d2cf8dfdef340acd85be88
products:
  - Salesforce Platform
---
# Enable Browser Third-Party Cookies for Lightning Out (Beta)

**tip:** We recommend using [Lightning Out 2.0](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-intro.md) instead of Lightning Out (beta). Lightning Out 2.0 is a new generally available feature that completely replaces–and isn’t an extension of–Lightning Out (beta), which is still subject to Beta Service Terms. See [How Lightning Out 2.0 Compares to Lightning Out (Beta)](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-compare.md).

Lightning components set cookies in a user’s browser. Because Lightning Out (beta) runs Lightning components _outside_ of Salesforce, these cookies are “third-party” cookies. There are a few alternatives to make these third-party cookies functional for Lightning Out (beta).

## Enable Token-Based Authentication

Salesforce uses a cookie for authentication. For Lightning Out (beta) apps, we recommend that you enable the setting that replaces the authentication cookie with a session token when a Lightning app is in a third-party context.

From Setup, in the Quick Find box, enter _Session_, and then select **Session Settings**. On the Session Settings page, select **When embedding a Lightning application in a third-party site, use a session token instead of a session cookie**.

If you don’t enable this setting, your users must allow third-party cookies in their browser settings.

## Enable Cross-Site Tracking in Safari

Salesforce uses cookies other than the authentication cookie. For these third-party cookies from Salesforce to work, your users must allow third-party cookies in their browser settings.

The Prevent cross-site tracking setting is enabled by default in iOS and iPadOS 13.4 and Safari 13.1 and later. To allow third-party cookies and use Lightning Out (beta), this setting must be disabled.

To see the Prevent cross-site tracking setting:

- In the Safari app on a Mac desktop, go to **Safari** | **Preferences**, and click Privacy.
- In iOS and iPadOS, go to **Settings** | **Safari**.

## Set Up a Custom Domain

An alternative to requiring all Safari users to change their cross-site tracking browser setting is to set up a custom domain. The custom domain matches the first-level domain of the external server that calls the Lightning Out (beta) app. This approach causes the browser to see the external server and the Lightning Out (beta) app as part of the same domain so cookies can be shared between the two sites.

For example, to call a Lightning Out (beta) app from an `external.example.com` server, add a custom domain, such as `lightningout.example.com`, in Salesforce. You must set up a DNS record to map the fully qualified domain name (FQDN), `lightningout.example.com`, to the custom domain URL in Salesforce.

1.  Decide on the custom domain name, for example, `lightningout.example.com`. The custom domain must resolve to the same parent domain as the third-party site that calls the Lightning Out (beta) app.
2.  Find your 18-character org ID from Setup by entering `Domains` in the Quick Find box, then select **Domains**. Click **Add a Domain** and note the org ID listed at the top of the page.
3.  Set up a CNAME record with your DNS provider to map the custom domain name, such as `lightningout.example.com`, to the custom domain in Salesforce. The target of the CNAME record uses the format `YourFQDN.Your18charOrgId.live.siteforce.com`, where `YourFQDN` is the custom domain name that you chose in the first step.
4.  Create a [custom domain](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_add.htm) by completing the Add a Domain page.
    1.  For the Domain Name, enter the custom domain name, such as `lightningout.example.com`, that you chose in the first step.
    2.  For the HTTPS Option, choose Salesforce serves the domain over HTTPS, on Salesforce's servers, using your HTTPS certificate.
5.  Configure the [Lightning Out (Beta) Markup](https://developer.salesforce.com/docs/platform/lwc/lightning-out/lightning-out-markup.md) on the external server's page to use the FQDN of the CNAME record, such as `lightningout.example.com`, which you set up with your DNS provider. The `src` attribute in the `script` tag and the `lightningEndPointURI` argument in the `$Lightning.use()` function must both use the FQDN of the CNAME record.
6.  If your app uses authentication, see [Authentication from Lightning Out (Beta)](https://developer.salesforce.com/docs/platform/lwc/lightning-out/lightning-out-authentication.md).

**See Also**

- [Lightning Out (Beta) Requirements](https://developer.salesforce.com/docs/platform/lwc/lightning-out/lightning-out-requirements.md)
