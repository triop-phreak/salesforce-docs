---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c8d1887c73dca15c36e092e8d5a2424aaeb9f967c8bdb259538aad7db4240cb
title: Keep Your External Data Current with Change Data Capture
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-what.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-what.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1934a5257c13df184bfc573be74b75b3a0f91bc6d113eb721376387288ec286
products:
  - Salesforce Platform
---

# Keep Your External Data Current with Change Data Capture

Use Change Data Capture to update data in an external system instead of doing periodic exports and imports of data or repeated API calls. Capturing changes with Change Data Capture event notifications ensures that your external data can be updated in real time and stays fresh.

-   **[When Do You Use Change Data Capture?](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-when-to-use.md)**  


    You can think of Change Data Capture as part of the real-time data replication process for the cloud.

-   **[Change Event Object Support](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-object-support.md)**  


    Change events are available for all custom objects defined in your Salesforce org and a subset of standard objects.

-   **[Select Objects for Change Notifications in the User Interface](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-select-objects.md)**  


    To receive notifications on the default standard channel for record changes, select the custom objects and supported standard objects that you’re interested in on the Change Data Capture page.

-   **[Select Objects for Change Notifications with Metadata API and Tooling API](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-object-selections-metadata.md)**  


    Use PlatformEventChannelMember in Metadata API or Tooling API to create or retrieve object event selections for the default standard channel or a custom channel. The default standard channel, ChangeEvents, corresponds to the selections that you configure in Setup in the Change Data Capture page. For a custom channel, the selections are set when you create the channel member. The `SelectedEntity` field in PlatformEventChannelMember represents a selected event.


