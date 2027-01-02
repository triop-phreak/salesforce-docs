---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f907ae38d781480fb17d231ee2d546fde21bf92c46cae38b44d92140f12ed5c8
title: Unsupported Visualforce Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/dev-best-practices/vf-dev-best-practices-components-unsupported.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-components-unsupported.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7481b82990a2d3f7bf5f860f5ab07983e34d454658807f783a3cd415915fd34c
products:
  - Salesforce Platform
---

# Unsupported Visualforce Components

Here’s a list of Visualforce components that aren’t supported in the Salesforce mobile app, and shouldn’t be used in Visualforce pages that will be used with the Salesforce mobile app.

-   `<analytics:reportChart>`
-   `<apex:detail>`
-   `<apex:emailPublisher>`
-   `<apex:enhancedList>`
-   `<apex:flash>`
-   `<apex:inputField>` for field types that use a widget for input, instead of a basic form field
-   `<apex:listViews>`
-   `<apex:logCallPublisher>`
-   `<apex:relatedList>`
-   `<apex:scontrol>`
-   `<apex:sectionHeader>`
-   `<apex:selectList>` for picklist fields
-   `<apex:tabPanel>` (and, as a consequence, `<apex:tab>`)
-   `<apex:vote>`

**note:** Embedded Visualforce pages—that is, those added to a page layout—that contain an `<apex:enhancedList>` component may cause the Salesforce mobile app to crash on iOS.

Standard components outside the `apex` namespace, for example, `<liveagent:*>`, `<chatter:*>`, and so on, aren’t supported in the app.

Custom components can be used in Visualforce in the app, as long as they themselves don’t use unsupported components.

