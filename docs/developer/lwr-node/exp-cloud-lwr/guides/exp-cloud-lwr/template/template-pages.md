---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edce4276cef3132e623dfe7f5ed01df59fd7f007098ecb748ffa0acab54527b0
title: Pages and Components in LWR Templates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/template/template-pages.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-pages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3371b97be6336391c00a2353a5feda2d9ee1cbeb45a680897e900de04efbf126
products:
  - Experiences
---

# Pages and Components in LWR Templates

The Build Your Own (LWR) and the Microsite (LWR) templates in Experience Cloud provide only the most essential out-of-the-box pages and components.

## Site Pages

LWR templates typically include the following template pages, so to create a working site, you often need to [create additional custom pages](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/get-started/get-started-create-pages.md).

- Home
- Error
- Check Password
- Forgot Password
- Login
- Register
- News Detail (available in enhanced LWR sites)

## Page Components

We provide several components with LWR templates, but to accomplish your goals, you often must [create custom Lightning web components](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/get-started/get-started-components.md).

For more information on the components readily available in LWR templates, see [Standard Components for LWR Templates](https://help.salesforce.com/s/articleView?id=experience.networks_byo_lwr_components.htm&type=5) in Salesforce Help.

**tip:** With LWR templates, the `startURL` query parameter is propagated for all login and page redirects. Also, autofill is enabled for login input fields and password manager.


**warning:** When you customize a login page or any page that includes fields with sensitive or confidential information with Experience Builder, we recommend that you use only standard components built by Salesforce or components that you built, customized, or vetted. Use of third-party components and code libraries on a page that includes fields with sensitive or confidential information can increase your risk for security vulnerabilities.

## Light DOM in LWR Templates and Standard Components

Before Spring ’22, standard Lightning web components in the LWR templates rendered by default in shadow DOM (Document Object Model), making it difficult to integrate third-party analytics services. Now these templates and several of their components are enabled with light DOM. In Lightning web components enabled with light DOM, you can query DOM elements from the document root, which facilitates DOM traversal. You can listen for events within these components and send the events to multiple third-party analytics services, such as Google Analytics.

To take advantage of light DOM on an existing LWR site, republish the site.

**See Also**

- [_Lightning Web Components Developer Guide_: Light DOM](https://lwc.dev/guide/light_dom)
- [_Salesforce Help_: Standard Components for Use in the Build Your Own (LWR) Template](https://help.salesforce.com/s/articleView?id=experience.networks_byo_lwr_components.htm&type=5)
