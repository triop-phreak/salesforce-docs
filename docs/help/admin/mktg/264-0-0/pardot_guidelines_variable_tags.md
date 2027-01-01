---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51e7c4de4caae4f7c6824cfa7d05b63dc985e4824725ed8573647c491c674ac8
title: Guidelines for Using Variable Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_guidelines_variable_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_guidelines_variable_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8fe4847599ff58cb2007a022a7127b8c6e27287846a74e27225ee94bb277246
description: When using variable tags, keep these guidelines in mind.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Guidelines for Using Variable Tags

When using variable tags, keep these guidelines in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

- Variable tags are part of a legacy merge language. For the latest functionality, [upgrade to Handlebars Merge Language (HML)](https://help.salesforce.com/s/articleView?id=000380878&type=1&language=en_US).
- The way variable tags populate in emails works the same as HML merge fields. For more information, see [How User Merge Fields Populate in Account Engagement Emails](https://help.salesforce.com/s/articleView?id=mktg.pardot_user_merge_fields.htm&language=en_US).
- If a prospect’s record doesn’t have a value for a field, nothing is displayed. To avoid empty fields, you can define a default value to use when information isn’t available.
- You can’t use custom fields that record and display multiple responses as variable tags. Fields that record and display multiple responses aren’t listed in the variable tag dropdown when building emails.
- You can use a multi-select or a checkbox field as a variable tag. The value displayed is the last value listed for that field in the prospect’s record.
- To use a variable tag in an email subject line, use the Advanced Subject Composer when you draft your email.
- To use a variable tag in a tracked link, populate only the last portion of the URL with the variable tag so that http:// or https:// remains visible. For example, to send a prospect a custom white paper, use only the last part of the URL in a custom prospect field, such as whitepaper\_prospect1. For the URL, use https://salesforce.com/%%whitepaper\_field%%.
- When a prospect clicks the view online link, the variable tags are populated with the values of the prospect’s record at that moment.

#### See Also

- [Add Default Mail Merge Values to Fields](https://help.salesforce.com/s/articleView?id=mktg.pardot_add_default_mail_merge_values.htm&release=264.0.0&type=5 "Set up a default mail merge value to appear when there’s no value available for a prospect field. For example, set the First Name field to show 'Valued Customer' if the first name is missing from a prospect record.")
- [Guidelines for Using Handlebars Merge Language in Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_guidelines_hml.htm&release=264.0.0&type=5 "When using Handlebars Merge Language (HML) merge fields to personalize content in Account Engagement, keep these guidelines in mind.")