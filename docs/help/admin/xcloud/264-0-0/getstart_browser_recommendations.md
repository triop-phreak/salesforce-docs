---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3f0959ab501f3ef3cb8551b33a67a38245db8b30ec8ab4296b5deac64273fb5
title: Recommendations and Requirements for All Browsers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/getstart_browser_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.getstart_browser_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f90d6fcacbaf2fd54c4477ff73e828e19d862f26c009544965eee93e97b645e
description: For the best experience and security, follow these guidelines.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Recommendations and Requirements for All Browsers

For the best experience and security, follow these guidelines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Classic available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Lightning Experience is available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The following recommendations and requirements apply for all browsers, whether you’re using Salesforce Classic or Lightning Experience.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note Salesforce doesn’t support non-browser applications that embed WebView or similar controls to render content for Salesforce Classic, or Lightning Experience. Examples of approaches that embed this type of control include Salesforce Mobile SDK, Microsoft’s WebBrowser Control, Electron’s embedded Chromium browser, iOS’s UIWebView and WKWebView, and Android’s WebView.

- For all browsers, enable JavaScript, cookies, and TLS 1.2 or 1.3. Salesforce no longer supports TLS versions TLS 1.1 and 1.0.
    
    If cookies aren’t enabled, certain preferences managed via checkboxes don't appear, such as when using the email composer in Lightning Experience.
- Some features use iframes to work in Lightning Experience, so you must have the appropriate browser security settings for iframes to load correctly. Follow your browser’s instructions to enable working with iframes and third-party cookies. For example: In Internet Explorer, set the **Launching programs and files in an IFRAME** security setting to **Enable** or **Prompt**. In Safari and Chrome, we recommend changing your privacy settings to allow all cookies.
- The minimum screen resolution required to support all Salesforce features is 1024 x 768. Lower screen resolutions don’t always properly display Salesforce features such as Report Builder and Page Layout Editor. The Three Regions template and the pinned region templates are designed with Lightning console apps in mind. They feature a main region and two sidebars with fixed proportional widths. The main region is 50%, and the side region widths are each 25%. Three-region templates require more screen width to display correctly. Three-region templates can display incorrectly on certain devices or monitors with low resolutions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note Even if your monitor settings meet the minimum screen resolution, resizing a Salesforce browser window to below the minimum resolution can cause display issues.
- 4K displays can cause issues with components that are programmed with screen percentages in mind. Resize and then refresh your window to solve most issues.
- Moving a window from a 4K display to a 1080p or 1440p display can cause unwanted behavior or resizing issues.
- For Mac OS users on Apple Safari or Chrome, make sure the system setting Show scroll bars is set to **Always**.
- Some third-party browser plug-ins and extensions can interfere with the functionality of Chatter. If you experience malfunctions or inconsistent behavior with Chatter, disable the browser's plug-ins and extensions and try again.
    
    Other products and features may also be affected by third-party plug-ins and extensions.

Some features in Salesforce—and some desktop clients, toolkits, and adapters—have their own browser requirements. For example, Internet Explorer is the only supported browser for:

- Standard mail merge (Salesforce Classic)
- Connect Offline

For the best experience on machines with 8 GB of RAM in the Salesforce Console, use Chrome.

- **[Considerations for Microsoft Edge and Edge Chromium](https://help.salesforce.com/s/articleView?id=xcloud.getstart_browser_considerations_edge.htm&release=264.0.0&type=5)**  
    Salesforce supports the latest stable version of the Chromium version of Microsoft Edge for Salesforce Classic and Lightning Experience. Salesforce supports Microsoft Edge Chromium only on Windows. Internet Explorer Compatibility Mode in Microsoft Edge isn’t supported.
- **[Considerations for Microsoft Internet Explorer](https://help.salesforce.com/s/articleView?id=xcloud.getstart_browser_considerations_ie.htm&release=264.0.0&type=5)**  
    Salesforce ended support for Internet Explorer 11 in Lightning Experience and Salesforce Classic on December 31, 2022.
- **[Considerations for Apple Safari](https://help.salesforce.com/s/articleView?id=xcloud.getstart_browser_considerations_safari.htm&release=264.0.0&type=5)**  
    Salesforce supports the latest stable version of Apple Safari. Apply all Apple software updates.
- **[Considerations for Mozilla Firefox](https://help.salesforce.com/s/articleView?id=xcloud.getstart_browser_considerations_firefox.htm&release=264.0.0&type=5)**  
    Salesforce makes every effort to test and support the most recent version of Firefox. However, Lightning Experience currently doesn't support Private Browsing.
- **[Considerations for Google Chrome](https://help.salesforce.com/s/articleView?id=xcloud.getstart_browser_considerations_chrome.htm&release=264.0.0&type=5)**  
    Salesforce supports the latest stable version of Google Chrome.

#### See Also

- [Technical Requirements for Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements.htm&type=5&language=en_US)
- [CRM Analytics Requirements](https://help.salesforce.com/s/articleView?id=analytics.bi_requirements.htm&type=5&language=en_US)
- [Technical Requirements for Phones](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_phone.htm&type=5&language=en_US)
- [Technical Requirements for Tablets](https://help.salesforce.com/s/articleView?id=xcloud.lex_ipad_browser.htm&type=5&language=en_US)