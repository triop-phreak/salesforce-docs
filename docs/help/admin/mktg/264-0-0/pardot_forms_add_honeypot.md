---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71d78816b72c97389873d1c3487d89412dda0b918c0baf4dd6eddc75e474352a
title: Add a Honeypot Field to External Forms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_forms_add_honeypot.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_forms_add_honeypot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c90d8b8be63fdb4103df007af48a0679953dbeb1e466633b114aa09b53c2cb31
description: A honeypot is a hidden field that is visible to bots but not humans. When a bot fills out a form, the bot sees the hidden field and fills it out. Account Engagement rejects submissions that contain a value in the honeypot field. You can add the honeypot field to your external forms that you have integrated with form handlers.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add a Honeypot Field to External Forms

A honeypot is a hidden field that is visible to bots but not humans. When a bot fills out a form, the bot sees the hidden field and fills it out. Account Engagement rejects submissions that contain a value in the honeypot field. You can add the honeypot field to your external forms that you have integrated with form handlers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

In your external form, add this code:

```html
<div style="position:absolute; left:-9999px; top: -9999px;">
    <label for="pardot_extra_field">Comments</label>
    <input type="text" id="pardot_extra_field" name="pardot_extra_field">
</div>
```

#### See Also

- [Create Custom Prospect Fields](https://help.salesforce.com/s/articleView?id=mktg.pardot_fields_create_custom_field.htm&release=264.0.0&type=5 "When the default fields in Account Engagement don’t capture the prospect data you need, create your own custom fields. You can map and sync your custom fields with the CRM.")