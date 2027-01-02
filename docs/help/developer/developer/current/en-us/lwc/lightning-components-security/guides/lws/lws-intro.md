---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e11fc5ce5efdf0c42ac65017f12b1f1bc2c0e2046f09cd81e3679204b26c064
title: Lightning Web Security
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lightning-components-security/guides/lws/lws-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c8ee6f024a495bf4c2c78537970774cebc756541c95cc7557144b23ce7a1993
products:
  - Security
---
# Lightning Web Security

Lightning Web Security (LWS) is a security architecture that’s designed to make it easier for your Lightning components to use secure coding practices. LWS is enabled by default for all orgs created in Winter ’23 and later. As of Summer ’23, LWS for Lightning web components and Aura components is generally available for all orgs. Previously, [Lightning Locker](https://developer.salesforce.com/docs/platform/lightning-components-security/locker/locker-intro.md) was the default security architecture for Lightning components.

Lightning Web Security is modeled after the latest [TC39 standards](https://tc39.es/) to provide innovative usable security for any UI component. This approach enables teams to safely use code from third parties without fear of threats such as cross-site scripting (XSS) attacks. The result is a more secure way to control the execution of code within the UI layer without forcing developers to jump through hoops or abandon desired functionality.

The good news is that LWS doesn’t require refactoring your Lightning component code because your code already abides by the security practices that Lightning Locker also requires. Most existing Lightning components seamlessly work when you enable LWS.

Even better news is you have the option to refactor your code so that your components can take advantage of [LWS-only features](https://developer.salesforce.com/docs/platform/lightning-components-security/get-started/get-started-compare-lws-locker.md). Your components run in an [isolated JavaScript environment](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-architecture.md#virtualization-of-the-browser) dedicated to your namespace, but they can import components and modules from other namespaces as if they’re all running in the same environment. The namespace isolation is transparent to the components because the architecture takes care of it seamlessly for you. As a result, some of the restrictions that your components observe when running in Lightning Locker aren’t necessary in Lightning Web Security.

To get started with LWS, review these topics.

- [How Lightning Web Security Works](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-architecture.md)
- [Determine if Lightning Web Security Affects Your Org](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-components-affected.md)
- [When to Enable Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-when.md)
- [Enable Lightning Web Security in an Org](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-enable.md)
- [Workflow to Test Your Components with Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-test-workflow.md)
- [Considerations Before Using LWS-Only Features](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-refactor.md)

**See Also**

- [Compare Lightning Web Security and Lightning Locker](https://developer.salesforce.com/docs/platform/lightning-components-security/get-started/get-started-compare-lws-locker.md)
- [_Salesforce Help_: Lightning Web Security FAQ](https://help.salesforce.com/s/articleView?id=000392327&type=1)
- [_Salesforce Developers Blog_: What ISV Partners Need to Know About Lightning Web Security](https://developer.salesforce.com/blogs/2022/12/what-isv-partners-need-to-know-about-lightning-web-security)
