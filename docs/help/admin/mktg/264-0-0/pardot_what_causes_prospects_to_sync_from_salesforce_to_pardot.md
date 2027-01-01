---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a659831fde6d0468c1b040c8ad0bc8679bcb54911a99b96de3ad0ef5067c71a
title: What Causes a Prospect to Sync from Salesforce to Account Engagement?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_what_causes_prospects_to_sync_from_salesforce_to_pardot.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_what_causes_prospects_to_sync_from_salesforce_to_pardot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 728f01fe9608824539a4e37b65a18beae24fdd08dd85c7f49791a9c99506e3b8
description: Some lead and contact activities trigger a sync from Salesforce to Account Engagement.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# What Causes a Prospect to Sync from Salesforce to Account Engagement?

Some lead and contact activities trigger a sync from Salesforce to Account Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

- Activities that update the Last Modified timestamp triggers a sync for existing prospects
- Updating a lead or contact email address
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)
    
    Note To sync accurate changes, let the regular sync process take place. Don't force sync from Account Engagement or use the Send to Pardot button.
- Updating the assigned user (owner) for the lead or contact record
- Making field changes to a lead or contact record
- Updating a related account record in Salesforce for a lead or contact who is related to a prospect.