---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2b7d3dc9d0e8bd5c4f382e6c8edde12f8dcdd985ce8d8577f9a80c9a9ccebdc
title: Embed Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/fs_pas_next_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c69127589adc3695639938bb20d69c99558723293c1f93805513d7f5e188cdf
description: To create a seamless, contextualized user experience, embed your Tableau Next dashboards directly into Lightning pages.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Embed Dashboards

To create a seamless, contextualized user experience, embed your Tableau Next dashboards directly into Lightning pages.

Embed the dashboards to bring insights to the forefront of user workflows, which eliminates the need for users to navigate to separate applications.

To successfully integrate a Tableau Next dashboard, the process involves two steps:

- Adding the Dashboard to a Lightning Page:
    
    - Navigate to the desired Lightning page in the Salesforce App Builder.
    - Add the Tableau Lightning Web Component (LWC) to the page.
    - Configure the component to point to the specific Tableau Next dashboard you wish to embed. This may involve providing the dashboard's URL or ID.
    - Save and activate the Lightning page to make the changes visible to users.
    
    For comprehensive guidance on this initial stage, refer to the official Salesforce help article: [Add a Tableau Next Dashboard to a Lightning Page](https://help.salesforce.com/s/articleView?id=analytics.tua_embed_dashboard.htm&type=5&language=en_US).

- Filtering the Dashboard by the Current Asset's Record ID: To display data relevant to the current Salesforce record, filter the embedded Tableau dashboard by the current Asset's record ID.