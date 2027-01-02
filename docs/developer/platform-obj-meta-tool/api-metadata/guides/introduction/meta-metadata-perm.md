---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 820df6957b4efd1ea8ecbe1b8394db853c86d8099f1d5cb52ede912287db8f9d
title: Metadata API Edit Access
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-metadata-perm.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-metadata-perm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2e1675ee8b8300703349cec2f8258d4049647a9b91a519fe1e7d95e27cc0be0
products:
  - Salesforce Platform
---

# Metadata API Edit Access

To use Metadata API, a user must have these things.

- One of these editions: Enterprise, Unlimited, or Developer
- Either the Modify Metadata Through Metadata API Functions OR Modify All Data permission
- Permission that enables use of the feature supported by the metadata that they want to modify
- Permission that enables their deployment tool, such as Salesforce CLI, or change sets

With the Modify Metadata Through Metadata API Functions permission, a user can access and edit metadata via Metadata API as long as the user has any additional permission needed to access certain metadata types. This additional permission information is listed in the _Metadata API Developer Guide_ for each metadata type. With the Modify All Data permission, a user can access and edit all data.

The Modify Metadata Through Metadata API Functions permission doesn’t affect direct customization of metadata using Setup UI pages because those pages don’t use Metadata API for updates.

Some metadata, such as Apex, executes in system context, so be careful how you delegate the Modify Metadata Through Metadata API Functions permission. The Modify Metadata Through Metadata API Functions permission allows deployment of Apex metadata, but it doesn’t allow certain Apex development and debugging features that still require the Modify All Data permission.

The Modify Metadata Through Metadata API Functions permission is enabled automatically when either the Deploy Change Sets OR Author Apex permission is selected.

When the Manage Prompts user permission and the Modify Metadata Through Metadata API Functions permission are combined, users can manage In-App Guidance in Lightning Experience.
