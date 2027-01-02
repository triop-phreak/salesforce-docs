---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72084924024a927aac4bc621137e76b307a2d6dc47fcc924635e44281f96f4e5
title: Updating Records Issues
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/dev-best-practices/vf-dev-best-practices-known-issues-updating.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-known-issues-updating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e84292febf8b9bf826c933dd737ac7c8f7f9122c4641e8a93b2e08b64f66476
products:
  - Salesforce Platform
---

# Updating Records Issues

These issues affect users trying to update records in the Salesforce mobile app.

|Issue|Solution|
|-----|--------|
|Users can’t save Salesforce records immediately after they have been updated. Instead, they see the error message "The record was modified by [current user] during your edit session. Make a note of the data you entered, then reload the record and enter your updates again".|Avoid custom processes that remotely update a record before immediately invoking a standard edit page. Otherwise, users must wait 30 seconds, until the cache period has passed, before they are able to edit the record.|
|Collision detection is triggered when editing unread leads. The error message "This record was modified by (the user updating the lead) during your edit session. Make a note of the data you entered, then reload the record and enter your updates again" appears.|Open the record and make changes using the edit button from the record detail page.|
|A `recordTypeID` error message appears when the optional `recordTypeID` parameter is omitted in the following command: `sforce.one.createRecord(​entityName​[, recordTypeId]);`. The error message “Review the errors on this page. Record Type ID: this value isn't valid for the user: [user name]" may appear.|Modify the `sforce.one.createRecord` call on the Visualforce page to pass in the `recordTypeId` parameter.|

