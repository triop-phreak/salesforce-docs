---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5285cdab7aa42cff001813423ef3108a40ef7a4a505f1e83397f33317b8b9c75
title: Transitioned from Version 3 to Version 4?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/transitioning-v3-v4.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/transitioning-v3-v4.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5107d81fedbf6f52957afe6e3cd03910b9b231214b424ca363849edee98e9517
products:
  - Marketing Cloud Account Engagement
---
# Transitioned from Version 3 to Version 4?

Version 4 was created to accommodate multiple prospects with the same email address.
If your Account Engagement business unit has the allow multiple prospects with the same email address (AMPSEA) feature enabled, then use version 4.
If your Account Engagement business unit doesn’t have AMPSEA enabled, use version 3.

To determine if your Account Engagement business unit has AMPSEA enabled, [check out this guide.](https://help.salesforce.com/articleView?id=sf.pardot_admin_ampsea_parent.htm&)

If you want to enable AMPSEA in your Account Engagement business unit, use the following guidelines to keep using Account Engagement APIs.

## Request Path Changes

Update your requests to use the `/version/4` path. For example:

Before:

```bash
GET: https://pi.pardot.com/api/prospect/version/3/read/id/1
```

After:

```bash
GET: https://pi.pardot.com/api/prospect/version/4/read/id/1
```

## Prospect API Changes

Most of the differences between version 3 and version 4 are in the prospect APIs.

- **New reference field:** Prospects can be referenced using the Salesforce CRM Identifier, the `fid` field.
  This `fid` field refers to the ID of the Lead or Contact record in Salesforce.
  You can find the lead ID (begins with 00Q) or the contact ID (begins with 003) in the URL when viewing a lead or contact record.
  Or, you can get multiple contacts or lead ID from Salesforce using the export tool.
  <img src="/media/pardot/lead_identifier_example.png" width="100%" alt="lead_identifier_example">
- **Create:** Prospects can still be created with a referenced `email` address.
  If you call the create API with the same email address multiple times, each call creates a prospect.
  Previously, you would get an error.
- **Read:** When making a read query, querying by `email` returns all prospects that share that email address.
  Querying by Account Engagement `id` or Salesforce `fid` only returns the one matching prospect.
- **Update:** Because there can be multiple prospects with the same email address, prospects can no longer be updated when referenced via `email` alone.
  Instead, use either the Account Engagement `id` or Salesforce `fid` references.
- **Upsert:** Upsert query by `email` _always_ creates a prospect.
  Upsert by Account Engagement `id` or Salesforce `fid` updates or creates as needed.
  See [Upserting Prospects](https://developer.salesforce.com/docs/marketing/pardot/guide/v4/prospects-v4.md#prospect-upsert) for more details.
- **Delete:** Delete query must reference by Account Engagement `id` or Salesforce `fid`.
- **Batch processing:** See examples of batch processing in the Prospect object documentation.

See the [Prospect object documentation](https://developer.salesforce.com/docs/marketing/pardot/guide/v4/prospects-v4.md).

## Opportunity API Changes

- **Create:** Creating an opportunity using a `prospect_email` reference must correspond to an existing prospect.
  If there are multiple prospects with that email address, the prospect with the most recent activity date is used.
  If you want to apply the opportunity to a specific prospect, then reference the prospect using `prospect_id`.
- **Query:** If you query using a `prospect_email` reference, you receive opportunities that correspond with any prospects that share that email address.
  if you want a specific prospect then query by the `prospect_id`.

See the [Opportunity Object documentation](https://developer.salesforce.com/docs/marketing/pardot/guide/v4/opportunities-v4.md).

## Visitor API Changes

- **Assign:** Assigning by `prospect_email` alone (no `prospect_id`) returns an error.

See the [Visitor Object documentation](https://developer.salesforce.com/docs/marketing/pardot/guide/v4/visitors-v4.md).
