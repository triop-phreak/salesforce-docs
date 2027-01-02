---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d310107cc50272561fefe7386ccc89cebb3067e3544beaf689059c39137a4b8c
title: Considerations Before Using LWS-Only Features
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lightning-components-security/guides/lws/lws-refactor.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-refactor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02d53f7c43d8c9a3ec41c17b0d55ff1e9779691b331364df33e1b405230b8c8f
products:
  - Security
---
# Considerations Before Using LWS-Only Features

Before you go all-in on adopting Lightning Web Security (LWS), remember that when it’s enabled, all custom Lightning components in the org are affected. All your custom components run in the new architecture.

Lightning Web Security can’t be disabled on individual components, and isn’t associated with an API version.

Suppose you refactor one component to take advantage of an LWS-only feature, described in [How Lightning Web Security Compares to Lightning Locker](https://developer.salesforce.com/docs/platform/lightning-components-security/get-started/get-started-compare-lws-locker.md), such as importing a module from another namespace. That change isn’t compatible with Lightning Locker, so the component now relies on Lightning Web Security.

If you later discover that another component has issues running with LWS, you can’t solve the problem by going back to Lightning Locker because the refactored component uses features that require LWS.

**warning:** Before enabling LWS in a production org, ensure that all your Lightning components work with LWS. See [Workflow to Test Your Components with Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-test-workflow.md).

**See Also**

- [Developer’s Blog: Learn MOAR in Spring ’22 with Lightning Web Security](https://developer.salesforce.com/blogs/2022/02/learn-moar-in-spring-22-with-lightning-web-security)
