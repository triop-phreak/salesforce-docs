---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b7377b48844d5ee6a4f9a15b0df7271f77542b4a0e901737eeabd5b0166cfbe
title: Fill if Empty Option Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/anonymize_o_templates_fill_empty.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_fill_empty.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb4fc3342cf7763fe5a086d6b178822a9e731b0b5a8c67c578e4ab373b2057e4
description: Some operational details of the Fill if Empty option you should be aware of.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Fill if Empty Option Details

Some operational details of the Fill if Empty option you should be aware of.

Selected Fill if Empty checkboxes are ignored when the anonymization template is being used to generate synthetic data as part of a seeding job.

The selected option isn't applied to object fields that have a Replace with option of either Skip or Clear.

With dependent picklists - the child’s field checkbox inherits the option value of its parent’s field checkbox \[selected/cleared\].

The option doesn't support the following object fields. (the options checkbox is disabled):

- Multiple Picklists
- Attachments/files actual content
- Boolean