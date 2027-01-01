---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8068f5026a496188646c962dfc8a1aa740c8e22a814c4174984ab3dd62ad9aa4
title: Configure URL to Access Vlocity LWC Omniscript Wrapper Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_url_to_access_vlocity_lwc_omniscript_wrapper_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_url_to_access_vlocity_lwc_omniscript_wrapper_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41ad5870714c72962f720026250e24217bdd653eb6861a2c02d212c09d2c8fb9
description: For the managed package runtime, configure the URL to access the Vlocity LWC Omniscript Wrapper component. Launch any LWC Omniscript on a Community Page by sending a URL to the Vlocity LWC Omniscript Wrapper component on the page.
products:
  - Omnistudio
release: "264"
---
# Configure URL to Access Vlocity LWC Omniscript Wrapper Component (Managed Package)

For the managed package runtime, configure the URL to access the Vlocity LWC Omniscript Wrapper component. Launch any LWC Omniscript on a Community Page by sending a URL to the Vlocity LWC Omniscript Wrapper component on the page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Configure the URL for the Community page in a URL field, such as a URL in a Card Action or text editor.
    
    Example URL for a Community named AccountCommunity that has a page named AccountPage:
    
    ```
    https://MyDomainName.my.site.com/AccountCommunity/s/AccountPage?
    ```
2. In your Omniscript, click the **How to Launch Activated Script** button.
3. In the How to Launch modal, click the **LWC** tab.
4. In the Vlocity Aura Wrapper section of the LWC tab, copy the text appearing after the question mark.
    
    ```
    https://MyDomainName--c.vf.force.com/lightning/cmp/namespace__vlocityLWCOmniWrapper?c__target=namespace:myLWCTestEnglish&c__layout=lightning
                   
    ```
    
    - The **c\_\_target** parameter is set to a component indicated by **c:**. The component is the Name of your Omniscript combined with the Type, SubType, and Language. This component passes into the LWC Omniscript Name field of the Vlocity LWC Omniscript Wrapper.
    - The **c\_\_layout** parameter passes the layout to the Layout field of the Vlocity LWC Omniscript Wrapper.
5. In the c\_\_target parameter of the URL, replace the namespace with c.
    
    ```
    c__target=c:myLWCTestEnglish&c__layout=lightning
    ```
6. Paste the copied text to the end of the Community Page URL.
    
    ```
    https://MyDomainName.my.site.com/AccountCommunity/s/AccountPage?c__target=c:myLWCTestEnglish&c__layout=lightning
                   
    ```
7. (Optional) Pass additional parameters by separating them with an ampersand, &. Parameters must use the c\_\_ prefix. For example, to pass "AccountName": "Acme" into the Omniscript's data JSON,the syntax must be &c\_\_AccountName=Acme.
8. (Optional) Fire events from the Navigate Action by passing an event to the Omniscript in the URL parameter `c__vlocEvents`. The Navigate Action element must have the checkbox property **LWC PubSub Message?** enabled to fire the event. To refresh Cards using events, see [Reloading a Card After Updating an LWC Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_reloading_a_card_after_updating_an_lwc_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, update information on a card after making a change to an LWC Omniscript by passing an event to the Omniscript in the URL parameter c__vlocEvents of an OS Action.").