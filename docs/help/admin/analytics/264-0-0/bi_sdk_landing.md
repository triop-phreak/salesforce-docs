---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 965fba807c1489ff1826240cb0879b6316c565946b130086d34e422d6de95157
title: Embed Analytics in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_sdk_landing.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_sdk_landing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ffc5773e562c183ddeb6267d682a479da3fa322287fd334a740ebc8ae42a1d9
description: Use the SDK, the Analytics Dashboard Component, and Lightning Web Component (LWC) wire adapters to facilitate access to insights created inside Analytics Studio. Your users can view and interact with data and insights from wherever they normally do their work without having to open Studio.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Embed Analytics in Salesforce

Use the SDK, the Analytics Dashboard Component, and Lightning Web Component (LWC) wire adapters to facilitate access to insights created inside Analytics Studio. Your users can view and interact with data and insights from wherever they normally do their work without having to open Studio.

## Analytics SDK

Use the Analytics SDK to embed Analytics functionality directly where your users work everyday, without having to transition between Lightning Experience and Analytics Studio. The Analytics SDK lets you communicate and interact with Analytics assets from Lightning Apps, Apex, Visualforce, and more. You can create one cohesive experience powered by Analytics features directly in Salesforce pages and apps.

For complete information about the SDK, see the [Analytics SDK Developer Guide](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-overview.html).

## Analytics Dashboard Component

The Analytics dashboard component is an Aura component used to embed Analytics dashboards in Visualforce and Lightning pages. The component can render a live Analytics dashboard or it can be interactive with the page using events and methods to update the dashboard state.

For complete information about the dashboard component, see the [Analytics Dashboard Component Developer Guide](https://developer.salesforce.com/docs/analytics/dashboard-component/guide/bi-dbcomp-overview.html).

## Analytics LWC Wire Adapters

Use Analytics LWC wire adapters to retrieve data and metadata for Analytics assets, execute queries, and schedule data syncs for recipes and dataflows. The lightning/analyticsWaveApi module provides wire adapters and JavaScript functions built on top of the Analytics and Data Prep Recipe REST APIs. Use these wire adapters and functions to work with Analytics data and metadata.

For reference and examples, see the [Analytics Dashboard Component Developer Guide](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.reference_lightning_analytics_wave_api).