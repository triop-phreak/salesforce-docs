---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93e3ab8f10f4f14445a30abee2135c1232a819c58c4bad09832481a5d21a4e8c
title: Transitioning to V5?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/transitioning-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/transitioning-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52fea50c731acf91472f1d03795689d891532902a4be9ac8e57a67c171d3921b
products:
  - Marketing Cloud Account Engagement
---
# Transitioning to V5?

Version 5 works with both Allow Multiple Prospects with Same Email Address (AMPSEA) and non-AMPSEA business units.

Determine if your Account Engagement business unit has AMPSEA enabled. [Learn more in Help](https://help.salesforce.com/articleView?id=sf.pardot_admin_ampsea_parent.htm&)

## Request Path Changes

Update your requests to use the Version 5 path. For example:

Before:

Version 3:

```bash
GET: https://pi.pardot.com/api/prospect/version/3/read/id/1
```

Version 4:

```bash
GET: https://pi.pardot.com/api/prospect/version/4/read/id/1
```

After:

```bash
GET https://pi.pardot.com/api/v5/objects/prospects/1?fields=id,firstName,lastName,email
```

## Prospect API Changes

- **Create:** Prospects can be created with a referenced `email` address.
  If AMPSEA is enabled and you call the create API with the same email address multiple times, each call creates a prospect.
- **Read/Query:** When making a read query, querying by `email` returns all prospects that share that email address.
  Querying by Account Engagement `id` only returns the one matching prospect.
- **Update:** In version 5, an update must specify a prospect by id. In version 3 it was possible to specify a prospect by email address.
- **upsertLatestByEmail:** UpsertLatestByEmail will find the most recently updated prospect by the `email` supplied and upsert that record. If a record with that email does not exist, one will be created.
  See [Upserting Prospects](https://developer.salesforce.com/docs/marketing/pardot/guide/v5/prospect-v5.md) for more details.
- **Delete:** Delete query must be referenced by Account Engagement `id`.

See the [Prospect Object documentation](https://developer.salesforce.com/docs/marketing/pardot/guide/v5/prospect-v5.md)

## Visitor API Changes

- **Assign:** Assigning must be done by `prospectId`.

See the [Visitor Object documentation](https://developer.salesforce.com/docs/marketing/pardot/guide/v5/visitor-v5.md).

## Salesforce Connector API

V5 introduces the Salesforce Connector API which allows for managing the status of your business unit's Salesforce Connector status.

## Bulk Actions

V5 introduces bulk actions which allows for mass deleting records asynchronously. For example, up to 100,000 prospects can be deleted in one request.

See the [Bulk Actions documentation](https://developer.salesforce.com/docs/marketing/pardot/guide/v5/bulk-actions-v5.md).

## Forms API Changes

The V5 API has updated the forms API has been expanded to include several new features including creating forms, reordering form fields, adding/removing tags, and copying to CMS.

The V5 API has also added endpoints for [Form Fields](https://developer.salesforce.com/docs/marketing/pardot/guide/v5/form-field-v5.md), [Form Handlers](https://developer.salesforce.com/docs/marketing/pardot/guide/v5/form-handler-v5.md), and [Form Handler Fields](https://developer.salesforce.com/docs/marketing/pardot/guide/v5/form-handler-field-v5.md). See the linked documentation for more details.

## Visitor Page View API

V5 adds the Visitor Page View API which allows for Read and Query of Visitor Page Views.

See [Visitor Page View documentation](https://developer.salesforce.com/docs/marketing/pardot/guide/v5/visitor-page-view-v5.md).
