---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66be7ca271aafb5ff93784a5691b90d27c37277905bb0e3d8af0f70203a87a98
title: Capture and Integrate Engagement Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/data-management/data-capture.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/data-capture.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5004382df8ac953f68d5bacd68e94fae63065a4abf840df286167c3c78cd3f82
products:
  - Experiences
---

# Capture and Integrate Engagement Data

Experience Tag Manager is a JavaScript library that captures user-interaction events from the Experience Cloud data layer and combines them with site data to generate web events. These events are sent to other applications, such as Data Cloud or Google Analytics. Tag Manager is installed automatically when you connect your enhanced LWR sites to Data Cloud with the built-in Data Cloud integration. You can then use information you gather with Tag Manager to build behavior profiles for web visitors, audience segmentation, site personalization, or Salesforce integrations.

Experience interaction events are triggered when a user performs an action on a site page. Examples include scrolling, clicking, and viewing. Events can take place on Lightning web components or the page itself. When they occur, they’re sent to the event queue, which notifies the Experience Tag Manager to process the events.

**important:** In the Summer '24 release, when Data Cloud and Google Analytics integrations are enabled in an LWR site, the transfer of site metadata to a different org via the DigitalExperienceBundle Metadata API encounters component failures. For more information, see [DigitalExperienceBundle has component failures with Data Cloud and Google Analtyics integrations.](https://issues.salesforce.com/issue/a028c00000yyzdy/digitalexperiencebundle-has-component-failures-with-data-cloud-and-google-analytics-integrations)

-   **[Configure the Consent Opt-In Default](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/data-cloud-consent-management.md)**  


    To start capturing events to send to Data Cloud, configure your user consent options. By default, Tag Manager doesn’t send data to its destination until the user explicitly opts in. Choose how to present consent options to the site visitor and whether to update the default behavior.

-   **[Track User Interactions to Send to Data Cloud](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/data-cloud-user-interactions.md)**  


    Your Data Cloud integration comes with a set of interaction events that are turned on and mapped to the Website Engagement DMO by default. Interactions are either all mapped, or not mapped at all, but you can update event names to customize your integration. An interaction event has a named identifier, required values, and tracked values that you define.


