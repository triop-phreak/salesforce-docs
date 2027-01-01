---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fb7531885620ecf103efe2ccbdbb26893b55925852373ce87b722ae3d659448
title: Manual Queue Displayed Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_manual_queue_displayed_fields_233182.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_manual_queue_displayed_fields_233182.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa7954c9c0e847af827dc7bbfb94f44ccbb78dfd7416806a641ba3916966c80c
description: You can use the Displayed Fields option in manual queues to specify which fields appear for orchestration items when shown in a particular manual queue. You must specify the API names of the fields in this list so they appear at runtime.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Manual Queue Displayed Fields

You can use the **Displayed Fields** option in manual queues to specify which fields appear for orchestration items when shown in a particular manual queue. You must specify the API names of the fields in this list so they appear at runtime.

If displayed fields are empty, the orchestration queue picks-up the above-mentioned fields by default.

The manual queue column headers use the Salesforce field labels.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

From release Spring '22, the **Queue Items** LWC component is available with improved UI and much of the same functionality as the older Manual Queue component. To use the newer component, add the **Queue Items** component to your Manual Queue page layout because it's not there by default (see [Order Management LWC Components](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_lwc_components_240377.htm&release=264.0.0&type=5 "Order Management includes tailored LWC components that you can add to various pages in your org, such as a Record page or Home page. Some LWC components are already added to the layout by default, but some you'll need to add yourself.")).