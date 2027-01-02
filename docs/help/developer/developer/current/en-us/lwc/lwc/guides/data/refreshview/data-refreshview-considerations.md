---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2698897f8e6e65cd87af2be54bf2b09f1f071b88fbee617e3a3658acb5869f0
title: Considerations for Using RefreshView API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/refreshview/data-refreshview-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-refreshview-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19ee13f99a997074879a389bef20a5873093153cf25b8a07d78ca7193df46bcb
products:
  - Salesforce Platform
---
# Considerations for Using RefreshView API

Keep these considerations in mind when developing features that use RefreshView API.

- Use RefreshView API when you work with Aura components or data from third parties. In those cases, components participating in RefreshView API can use [notifyRecordUpdateAvailable(recordIds)](https://developer.salesforce.com/docs/platform/reference/reference-notify-record-update.md) or [refreshApex](https://developer.salesforce.com/docs/platform/apex/apex-result-caching.md) or both to refresh data that they receive from Lightning Data Service.
- Register the `refresh()` callback with `lightning/refresh` only for the components that you want to participate in the refresh.
- Components aren’t responsible for refreshing their descendants — descendants must register their own callbacks to participate in refresh outside of normal value propagation.
- To allow for scoped refresh trees, containers register similarly to components that want to refresh themselves.
