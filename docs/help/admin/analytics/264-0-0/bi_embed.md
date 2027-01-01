---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c52aea0106c872b06b81c8dee73398964a943febe369c892d450719a08446a7
title: Embed Dashboards Everywhere
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_embed.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_embed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6db7d6ff516d16ae5ac70ea9453f2968c4a25373f5c8486aa81c56d92fb542b
description: Embed CRM Analytics dashboards in every Salesforce experience.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Embed Dashboards Everywhere

Embed CRM Analytics dashboards in every Salesforce experience.

Compare the options for embedding dashboards. To learn more about embedding dashboards for mobile users, see [Integrate Dashboards Into Your Mobile Users’ Workflow](https://help.salesforce.com/s/articleView?id=analytics.bi_mobile_dashboard_embed.htm&release=264.0.0&type=5 "CRM Analytics in the Salesforce mobile app gives you several ways to access and interact with dashboards.").

   
| User Interface | Where | How | Component |
| --- | --- | --- | --- |
| Lightning Experience | Home, record, or app home page | Lightning web component in the Lightning App Builder | LWC CRM Analytics Dashboard (wave-wave-dashboard-lwc) |
| Lightning Experience | Home, record, or app home page | Aura component in the Lightning App Builder | CRM Analytics Dashboard (wave:waveDashboard) |
| Lightning Experience | Visualforce page | Visualforce page component | Aura component (wave:dashboard) |
| Salesforce App | Lightning app page | Aura component in the Lightning App Builder | CRM Analytics Dashboard (wave:waveDashboard) |
| Experience Cloud | Experience Builder page | Lightning web component in an Experience Builder–based template | LWC CRM Analytics Dashboard (wave-wave-dashboard-lwc) |
| Experience Cloud | Visualforce page | Aura component in Salesforce Tabs + Visualforce template | Aura Component (wave:waveDashboard) |

Depending on the device and the embedding option, you can perform these actions from an embedded CRM Analytics dashboard.

- Save and manage dashboard views
- Post to Chatter
- Download images
- Set notifications
- Subscribe to widgets
- Access global filters
- Link to other CRM Analytics dashboards
- Take action in Salesforce through record actions menus
- Collaborate on dashboards with annotations (available for Experience Cloud site users only)
- Link to the CRM Analytics Studio app ![Icon control for Open in Analytics Studio](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_icon_open_in_app.png), whether it’s on desktop or on mobile (available for CRM Analytics users but not Experience Cloud site users)

Embedded CRM Analytics dashboards have these limitations.

- Dashboards can’t be created, updated, or deleted.
- The app navigation menu isn’t available.
- Full-screen presentation mode isn’t available.
- Sharing options don’t include Give Access or printing.
- Annotations and conversational exploration aren’t available.
- The charts don’t include hover-over information (tooltips).
- Some filters, such as date selectors, are difficult to set.

An embedded dashboard uses the Lightning Web Component (LWC) framework in Lightning Experience. Use the native CRM Analytics Dashboard (LWC) component for seamless integration into your Lightning Experience or Experience Cloud pages. The Aura CRM Analytics Dashboard component is still supported.

For reference documentation, see the [Analytics Dashboard Component Developer Guide](https://developer.salesforce.com/docs/analytics/dashboard-component/guide/bi-dbcomp-overview.html).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note For limitations of embedded dashboards viewed in the Salesforce mobile app, see [Considerations When Viewing Dashboards in a Mobile Web Browser](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_mobile.htm&release=264.0.0&type=5 "When you access dashboards in a mobile browser outside the Salesforce mobile app, keep these limitations in mind.").

- **[Embed Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&release=264.0.0&type=5)**  
    Add LWC or Aura CRM Analytics dashboards to Lightning home pages, record pages, and app home pages to provide interactive visualizations of your data. Users can drill down and explore the dashboard within a Lightning page.
- **[Share an Embedded Dashboard View](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_share_dashboard_view.htm&release=264.0.0&type=5)**  
    Copy and share the link of an embedded CRM Analytics dashboard, including applied filters, the active dashboard page, and widget selections.
- **[Share CRM Analytics in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=analytics.bi_app_communities.htm&release=264.0.0&type=5)**  
    With CRM Analytics in Experience Cloud sites, external users can view apps shared with them via CRM Analytics dashboards embedded in their site. You can embed dashboards using Experience Builder or Visualforce pages.
- **[Add a Analytics Dashboard to a Visualforce Page](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_vf.htm&release=264.0.0&type=5)**  
    By embedding a Analytics dashboard into a Visualforce page, you can provide an interactive presentation of your data. Users can drill in and explore the dashboard within the frame on the Visualforce page or in a new window in Analytics.
- **[Allow Trusted Sites for Embedded Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_allowlist.htm&release=264.0.0&type=5)**  
    Embed CRM Analytics in any web page or web-based app. By specifying your trusted sites in the CRM Analytics allowlist, you can include embedded CRM Analytics dashboards in websites and apps outside of Salesforce servers.
- **[Filter and Selection Syntax for Embedded Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_filters.htm&release=264.0.0&type=5)**  
    To specify filters or dashboard selections that require JSON strings, use the Filter attribute of the LWC CRM Analytics Dashboard component or the Filter String attribute of the embedded CRM Analytics Dashboard Aura component.