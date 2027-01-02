---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f62e0c9067f1b83bd4a764ee3b678c005a7dac4782cc28a4a3edd856672c99d3
title: Wave Dashboard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/wave/waveDashboard/wave-wave-dashboard.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/wave-wave-dashboard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fce3b6e678c71ce2830a9de7fd97862cdcf4bf41783a337c61213ee509a13ff
products:
  - Salesforce Platform
---
# Wave Dashboard

**`wave:waveDashboard`**

Adds a Tableau CRM dashboard to a Lightning Experience page.

**For Use In**

Lightning Experience


**Develop**


Add CRM Analytics dashboard components to Visualforce and Lightning pages to provide interactive visualizations of your data. Users can drill in and explore the dashboard within the frame on the page.

The CRM Analytics dashboard component is available in the Lightning App Builder as a drag-and-drop component, however, you can also create your own CRM Analytics dashboard component or add it a Visualforce page using `wave:waveDashboard`.

Here's an example of a `wave:waveDashboard` component:

```xml
<aura:component implements="force:appHostable,force:hasRecordId">
    <wave:waveDashboard dashboardId="0FKxx000000000uGAA" />
</aura:component>
```

For more information, see the [Embed CRM Analytics Dashboards in Lightning Pages](https://help.salesforce.com/articleView?id=bi_embed_lightning.htm) and [Add a CRM Analytics Dashboard to a Visualforce Page](https://help.salesforce.com/articleView?id=bi_embed_vf.htm). For detailed use cases, see [Analytics Dashboard Component Use Cases](https://developer.salesforce.com/docs/analytics/dashboard-component/guide/bi-dbcomp-usecases.htm).



**Specifications**



