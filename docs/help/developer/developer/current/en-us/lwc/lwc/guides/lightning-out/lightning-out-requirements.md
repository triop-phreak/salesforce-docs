---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f11e7d1fade0ce37f243b5e3327352a99c99a23d33d0412fc0e46689133f88f
title: Lightning Out (Beta) Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/lightning-out/lightning-out-requirements.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-requirements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 863ac7603e44f097640bda19793f6163cdedb782be71dffca83e3fb1d35b43d8
products:
  - Salesforce Platform
---
# Lightning Out (Beta) Requirements

**tip:** We recommend using [Lightning Out 2.0](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-intro.md) instead of Lightning Out (beta). Lightning Out 2.0 is a new generally available feature that completely replaces–and isn’t an extension of–Lightning Out (beta), which is still subject to Beta Service Terms. See [How Lightning Out 2.0 Compares to Lightning Out (Beta)](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-compare.md).

Deploying a Lightning web component using Lightning Out (beta) has a few requirements to ensure connectivity and security.

## Remote Web Container

Verify that the remote web container, or origin server, supports these requirements.

- Ability to modify the markup served to the client browser, including both HTML and JavaScript. You must be able to add the Lightning Out (beta) markup.
- Ability to acquire a valid Salesforce session ID.
- Ability to access your Salesforce instance. For example, if the origin server is behind a firewall, it needs permission to access the Internet, at least to reach Salesforce.

## Lightning Locker

Use Lightning Locker, which is a security architecture for Lightning components. Lightning Out (beta) isn’t supported when Lightning Web Security is enabled. We recommend Lightning Web Security as the preferred security architecture for most orgs, but you must use Lightning Locker instead if you use Lightning Out (beta).

## Salesforce Org

Configure your Salesforce org.

- Create a Connected App so that the origin server can authenticate and connect.
- Add the origin server to the Cross-Origin Resource Sharing (CORS) allowlist.

## Lightning Out (Beta) App

Create a special Lightning Out (beta) app that contains dependency information for all Lightning web components hosted on the origin server.

## Browser Third-Party Cookies

To work with Lightning Out (beta), you must either set up a custom domain or your Safari users must change their cross-site tracking browser setting. This requirement applies to Safari users on desktop and mobile devices. For more details, see [Enable Browser Third-Party Cookies for Lightning Out (Beta)](https://developer.salesforce.com/docs/platform/lwc/lightning-out/lightning-out-third-party-cookies.md).

**See Also**

- [_Security for Lightning Components_: Lightning Locker](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-intro.html)
