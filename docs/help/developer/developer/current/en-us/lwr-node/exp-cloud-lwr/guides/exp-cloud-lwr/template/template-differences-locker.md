---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab051c259450602edd44db6dd36d1a89204e8f8e04e3f4e41248ae3043c205a0
title: Lightning Web Security in LWR Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/template/template-differences-locker.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-differences-locker.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9303333c29d2fa0a0df65c569d99fc446f969b4032934a617473078730d37097
products:
  - Experiences
---

# Lightning Web Security in LWR Sites

Instead of Lightning Locker, LWR sites in Experience Cloud use Lightning Web Security (LWS), the new security architecture for Lightning web components. LWS supports cross-namespace communication for Lightning web components, in addition to the usual security features that Lightning Locker provides. Cross-namespace communication lets you import components from other namespaces and use them via composition or extension.

Lightning Web Security makes it easier to take advantage of third-party libraries, such as analytics and charting that work within your Lightning web components.

Also, interactions with global objects are no longer restricted. Because each namespace is given its own sandbox, we can expose document, window, and element globals directly without secure object wrappers. In turn, more standard DOM APIs can work successfully, and exposed APIs within your namespace behave the same as any web context without secure wrappers.

See [Lightning Web Security](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.security_lwsec_intro) in the Lightning Web Components Developer Guide.

**note:** LWR sites use their own instance of LWS. The **Use Lightning Web Security for Lightning web components (GA) and Aura components (Beta)** setting in Session Settings in Setup, described in [Enable Lightning Web Security in an Org](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.security_lwsec_enable), has no effect on LWR sites. Instead, the site-level setting in Experience Builder controls whether the site uses LWS, regardless of the org-level setting.

**See Also**  


-   [LWR Template Limitations](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-limitations.md)

