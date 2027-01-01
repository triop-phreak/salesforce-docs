---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b4da4298be0c41edc433f6982bff89a4b7e512783dee7cddc0092debf3283d0
title: Configure Agentforce Service Agent to Initiate Context-Driven Conversations on the Salesforce Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/support_cfng_ai_exp_on_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.support_cfng_ai_exp_on_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5eb9a180aa270ef08cd6add8868374cd42274ad8dcc94567888745ada3502aa6
description: Due to the limited screen space on mobile devices, auto-triggering Agentforce Service Agent when a user enters a search query may be intrusive and distracting to the user. For an elevated experience, create a custom LWC component for your experience site that allows users to choose whether they want Agentforce Service Agent to help them with their queries. This feature is designed to enhance user experience by providing a more intuitive interaction with Agentforce Service Agent. Customize the name and appearance of the custom component to match your experience site’s theme.
products:
  - Experiences
release: "264"
---
# Configure Agentforce Service Agent to Initiate Context-Driven Conversations on the Salesforce Mobile App

Due to the limited screen space on mobile devices, auto-triggering Agentforce Service Agent when a user enters a search query may be intrusive and distracting to the user. For an elevated experience, create a custom LWC component for your experience site that allows users to choose whether they want Agentforce Service Agent to help them with their queries. This feature is designed to enhance user experience by providing a more intuitive interaction with Agentforce Service Agent. Customize the name and appearance of the custom component to match your experience site’s theme.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before you begin, make sure the custom component is visible only on the Salesforce mobile app and not on the desktop site.

1. [Create and deploy a custom LWC component](https://trailhead.salesforce.com/content/learn/modules/lightning-web-components-basics/push-lightning-web-component-files) for your experience site that fetches the user information.
    
    In the newly created custom LWC component folder, use this template of the custom component.
    
    1. Replace `[Master Label]` and `[Description]` as shown in this .js-meta.xml file.
        
        ```
        <?xml version="1.0" encoding="UTF-8"?>
        <LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
        <apiVersion>62.0</apiVersion>
        <isExposed>true</isExposed>
        <masterLabel>[Master Label]</masterLabel>
        <description>[Description]</description>
        <targets>
        <target>lightningCommunity__Page</target>
        <target>lightningCommunity__Default</target>
        </targets>
        </LightningComponentBundle>
        ```
    2. Configure the .js file. Name the custom event.
        
        ```
        import { LightningElement } from 'lwc';
        
        export default class BannerForUnifiedSearchMobile extends LightningElement {
        
        handleClick() {
        var clickedEvent = new CustomEvent('custombuttonclicked',
        {
        bubbles: true,
        composed: true
        });
        // Dispatches the event.
        window.dispatchEvent(clickedEvent);
        }
        }
        ```
    3. Replace `[Button Label]` and `[Mobile Button]` as shown in this .html file.
        
        ```
        <template>
            <lightning-button label=[Button Label] onclick={handleClick} class=[Mobile Button]></lightning-button>
        </template>
        ```
    4. Configure the .css file.
        
        ```
        .mobile-button {
         display: none;
        }
        
        @media (max-width: 768px) {
         .mobile-button {
         display: inline-block;
         }
        }
        ```
2. In the Experience Site Builder, drag your custom LWC component on the Search Results page.
3. Go to **Settings** | **Advanced** | **Edit Head Markup**. Paste ‌this sample script into the head markup. Make sure you use the same event name as configured in step 1.b.
    
    `<script> window.addEventListener('custombuttonclicked', function() { try { embeddedservice_bootstrap.utilAPI.launchChat().then(() => { //do something }).catch(() => { alert("MIAW not ready yet!"); }); } catch(error) { alert("MIAW not initialized yet!"); } }); </script>`
4. Save and publish your changes.