---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1daa1df428a3e20b57ca50ce7159d3ada8c50099bdc2cd0eacf505bfdfe5dad
title: Supported Browsers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/get-started/get-started-supported-browsers.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/get-started-supported-browsers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b98505765dac9f2fb624e218db4cb708ea32d3507def7110900ff3721d126f99
products:
  - Salesforce Platform
---
# Supported Browsers

Lightning Web Components supports the same browsers as Lightning Experience. See the [supported browsers for Lightning Experience](https://help.salesforce.com/articleView?id=getstart_browsers_sfx.htm).

Salesforce ended support for Internet Explorer 11 in Lightning Experience and Salesforce Classic on January 1, 2023. After Winter '24, you can no longer use Internet Explorer 11 and other legacy browsers to view or access Lightning Experience. If you have code that uses one of the unsupported browsers, you can delete it. We recommend accessing Lightning Experience in the latest version of a supported browser.

## Browser Extensions

While there are many third-party browser extensions that personalize and enhance your Salesforce experience, we recommend that you check [AppExchange](https://appexchange.salesforce.com/) for browser extensions and apps from Salesforce partners, or the [Component Reference](https://developer.salesforce.com/docs/platform/lightning-component-reference/) for base components that match your requirements.

Salesforce doesn't provide support for third-party browser extensions. Using third-party browser extensions is at your own risk. Salesforce can’t prevent these extensions from accessing your Salesforce data, nor can we detect that there’s any attempt to access your data.

## Browser Extensions with DOM Manipulation

Some third-party browser extensions inject custom scripts to manipulate the DOM. We don't recommend nor support such third-party browser extensions for these reasons:

- Browser extensions that manipulate the DOM (such as inserting or removing elements in the DOM) can interfere with the stability of Lightning Experience and lead to unexpected behavior.
- Browser extensions that don’t follow Salesforce security standards can fail to work properly in Lightning Experience.
- The internal DOM structure of Lightning Experience can change in a future release, and compatibility with a third-party browser extension isn’t guaranteed.

If you need to work with the DOM, check if you can [use a JavaScript library via `lightning/platformResourceLoader`](https://developer.salesforce.com/docs/platform/lwc/js/js-third-party-library.md) instead.

**See Also**

- [Leveraging the Newest ESXX Features in LWC](https://developer.salesforce.com/blogs/2021/02/leveraging-the-newest-esxx-features-in-lwc.html)
- [_Salesforce Developers' Blog_: The Lightning Platform plans to end support for IE11 in Lightning Experience & Salesforce Classic](https://developer.salesforce.com/blogs/2022/06/ending-support-for-ie11-on-the-lightning-platform)
- [_Salesforce Help_: Considerations for Microsoft Internet Explorer](https://help.salesforce.com/s/articleView?id=xcloud.getstart_browser_considerations_ie.htm)
