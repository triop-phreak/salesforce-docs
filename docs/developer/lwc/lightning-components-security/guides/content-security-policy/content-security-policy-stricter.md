---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6069806ea8e778bf31d1d863b0380def8f07381b047b9024195f9b75c48a9672
title: Stricter CSP Restrictions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lightning-components-security/guides/content-security-policy/content-security-policy-stricter.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-components-security/guide/content-security-policy-stricter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83f45dffce09d10345de5c4255d760015a538457c967a1f67708f0b1f503ad24
products:
  - Security
---
# Stricter CSP Restrictions

The Lightning Component framework uses Content Security Policy (CSP), which is a W3C standard, to control the source of content that can be loaded on a page. The CSP rules work at the page level, and apply to all components and libraries, regardless of whether Lightning Locker or Lightning Web Security are enabled. The Enable Stricter Content Security Policy org setting further mitigates the risk of cross-site scripting attacks. This setting is enabled by default.

## What Does Stricter CSP Do?

The Enable Stricter Content Security Policy setting disallows the `unsafe-inline` source for the `script-src` directive. When the setting is enabled, `script` tags can’t be used to load JavaScript, and event handlers can’t use inline JavaScript.

You must ensure that all your code, including third-party libraries, respects all CSP restrictions.

**important:** Lightning Web Security (LWS) relies on Stricter CSP. Disabling the Enable Stricter Content Security Policy setting reduces the level of security that LWS provides. We strongly advise that you keep Enable Stricter Content Security Policy switched on when LWS is enabled.

## Which Experiences Does Stricter CSP Affect?

Stricter CSP affects:

- Lightning Experience
- Salesforce app
- Standalone apps that you create (for example, `myApp.app`)

Stricter CSP doesn’t affect:

- Salesforce Classic
- Any apps for Salesforce Classic, such as Salesforce Console in Salesforce Classic
- Experience Builder sites, which have their own CSP settings
- Lightning Out, which allows you to run Lightning components in a container outside of Lightning apps, such as Lightning components in Visualforce and Salesforce Tabs + Visualforce sites. The container defines the CSP rules.

**note:** CSP in Experience Builder sites is controlled separately through each site’s settings.
