---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04854d0115fa2ff2cbe8513da56122dfface7b108b1b19e632bc5f20ed7d6f03
title: Wave Dashboard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/forceCommunity/waveDashboard/forceCommunity-wave-dashboard.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/forceCommunity-wave-dashboard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffc87da7b719d651c9940fbe8688485f8ce2eb47c177d41ff2e78be35b25ee87
products:
  - Salesforce Platform
---
# Wave Dashboard

**`forceCommunity:waveDashboard`**

Adds a Tableau CRM dashboard to a Community page.

**For Use In**

Experience Builder Sites


**Develop**


Add CRM Analytics dashboard components to Experience Builder site pages to provide interactive visualizations of your data. Users can drill in and explore the dashboard within the frame on the page or in a CRM Analytics window.

The CRM Analytics dashboard component is available in the Customer Service template as a drag-and-drop component, however, you can also create your own CRM Analytics dashboard component using `forceCommunity:waveDashboard`.

Here's an example of a `forceCommunity:waveDashboard` component:

```xml
<aura:component implements="forceCommunity:availableForAllPageTypes">
        <forceCommunity:waveDashboard dashboardId="0FKxx000000000uGAA" />
        </aura:component>
```



**Specifications**



