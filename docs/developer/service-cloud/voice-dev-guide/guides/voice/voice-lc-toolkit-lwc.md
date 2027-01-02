---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6a22a6c99108d73f9c21e521d45f6fc7ead2a23c1e021e175aea1c6f8a777e7
title: Salesforce Voice Lightning Web Component (LWC) Toolkit API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lc-toolkit-lwc.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lc-toolkit-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec6503fc3c406b87801bb2812618916a1270cefa5959ea824fb85909113f9923
products:
  - Service Cloud Voice
---

# Salesforce Voice Lightning Web Component (LWC) Toolkit API

The Salesforce Voice Toolkit API allows you to build Lightning web components that have access to Salesforce Voice features.

This component is supported in Lightning Experience. It requires API version 52.0 or later.

To use the Salesforce Voice Toolkit API in your component:

1.  Add the `lightning__ServiceCloudVoiceToolkitApi` component to your component’s HTML template file.

    ```xml
    // yourComponent.html
          
    <template>
      <lightning-service-cloud-voice-toolkit-api>
      </lightning-service-cloud-voice-toolkit-api>
      ...
    </template>
    ```

2.  Include the `lightning__ServiceCloudVoiceToolkitApi` target in your component’s configuration file.

    ```xml
    // yourComponent.js-meta.xml
    
    <?xml version="1.0" encoding="UTF-8"?>
    <LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
      <apiVersion>52.0</apiVersion>
      <isExposed>true</isExposed>
      <capabilities>
        <capability>lightning__ServiceCloudVoiceToolkitApi</capability>
      </capabilities>
    </LightningComponentBundle>
    ```


For more information about configuration files, see [XML Configuration File Elements](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/reference_configuration_tags).

-   **[Salesforce Voice LWC Toolkit API Telephony Events](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lc-toolkit-telephony-lwc.md)**  


    Make your LWC components context-aware by listening to events that take place during phone calls.

-   **[Salesforce Voice LWC Toolkit API Telephony Actions](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lc-toolkit-lwc-telephony-actions.md)**  


    Make your components context-aware by listening to and raising events during phone calls.

-   **[Salesforce Voice LWC Toolkit Next Best Action](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lc-toolkit-nba-lwc.md)**  


    Give your reps recommendations in real time with Next Best Action.


