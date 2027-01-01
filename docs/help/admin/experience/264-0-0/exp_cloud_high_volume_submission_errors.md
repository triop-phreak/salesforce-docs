---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c432ecaa3a37e2b9a55be53e436300dbe0c90c51bfcd68b744cfa4543e3b334a
title: High-Volume Registrations and Record Creation Fixes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_high_volume_submission_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_high_volume_submission_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10a4f270a3b9e56840ea8e4e8f7c24a5eacb7d36f30dcd8b27de2a3c6fbafc7c
description: Request forms on standard components and pages automatically check for errors and prompt users to fix the errors before submitting. If you invoked micro-batching for record creation using the Apex method, resolve all form errors before submission. Errors not discovered before submissions are sent to the site admin via email. You can also access errors that occur during record processing using Connect API.
products:
  - Experiences
release: "264"
---
# High-Volume Registrations and Record Creation Fixes

Request forms on standard components and pages automatically check for errors and prompt users to fix the errors before submitting. If you invoked micro-batching for record creation using the Apex method, resolve all form errors before submission. Errors not discovered before submissions are sent to the site admin via email. You can also access errors that occur during record processing using Connect API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

If you’re using micro-batching for self-registration, users receive an error email for any issues that occur while the request is processing that they can fix. To configure the self-registration user error email template, select **Administration** | **Emails** from your site’s Workspaces.

You receive an error email containing information about which records failed to process and why they failed if the issue is something that you, and not the user, can fix.

By default, error emails go to the site admin. To change who receives the error email, update the Site.Admin field for the site.

You can also use Connect API calls to get more information about errors sent to you. This example ConnectAPI call gets information about a registration error.

```
GET /connect/communities/${communityId}/microbatching/errors". For example, "/connect/communities/${communityId}/microbatching/errors?processType=SELF_REGISTRATION&earliestDate=2021-11-16T16:17:31.797Z
```

After fixing the source of the problem, you can reprocess the record. You can also download the data for records and discard errors.

For more information, see [Connect REST API Introduction](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_working_with_chatter_connect.htm).