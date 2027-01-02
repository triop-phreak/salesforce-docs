---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 677b367c27064a929c6285bb59a8a4ec0ad87b8196feede63e21785eb1b16696
title: Configure Components for Lightning Experience Record Pages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-config-for-app-builder-record-home.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-app-builder-record-home.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d923df3eba48edf8db55c99aeecaa9ca9dd81b5c7cad1bfc90b136b7275499da
products:
  - Salesforce Platform
---

# Configure Components for Lightning Experience Record Pages

After your component is set up to work on Lightning pages and in the Lightning App Builder, use these guidelines to configure the component so it works on record pages in Lightning Experience.

Record pages are different from app pages in a key way: they have the context of a record. To make your components display content that is based on the current record, use a combination of an interface and an attribute.

-   If your component is available for both record pages and any other type of page, implement `flexipage:availableForAllPageTypes`.
-   If your component is designed only for record pages, implement the `flexipage:availableForRecordHome` interface instead of `flexipage:availableForAllPageTypes`.
-   If your component needs the record ID, also implement the `force:hasRecordId` interface.

    **note:** Don’t expose the `recordId` attribute to the Lightning App Builder—don’t put it in the component’s design resource. You don’t want admins supplying a record ID.

-   If your component needs the object’s API name, also implement the `force:hasSObjectName` interface.
-   When a component is generated on the server from metadata, the page loads from a client-side cache of the indexed database. The client-side cache timeout is 8 hours, with a refresh interval of 15 minutes. This long timeout allows for faster page loads for users who bootstrap the application frequently or click links from outside the application to open a new browser window or tab to Lightning Experience.

**note:** If your managed component implements the `flexipage` or `forceCommunity` interfaces, its upload is blocked if the component and its attributes aren’t set to `access="global"`. For more information on access checks, see [Controlling Access](https://developer.salesforce.com/docs/platform/aura-platform/access/access-intro.md#controlling-access).

**note:** When you use the Lightning App Builder, there is a known limitation when you edit a group page. Your changes appear when you visit the group from the Groups tab. Your changes don’t appear when you visit the group from the Recent Groups list on the Chatter tab.

**See Also**  


-   [Configure Components for Lightning Pages and the Lightning App Builder](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-app-builder.md)
-   [Tips and Considerations for Configuring Components for Lightning Pages and the Lightning App Builder](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-app-builder-tips.md)
-   [Using Apex to Work with Salesforce Records](https://developer.salesforce.com/docs/platform/aura-platform/apex/apex-records.md)

