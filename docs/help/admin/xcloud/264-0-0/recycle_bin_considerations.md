---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b493e42ceacf3481b23f901ad118d483348688a2e7a8c4b92cd92911f8dd2f3f
title: Considerations for Restoring Records from the Recycle Bin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/recycle_bin_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.recycle_bin_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56fb6fcd000400bb522b562988908142ec10759fd77068448cff8a42462cd0bc
description: Know what happens to a record’s associations when you restore it from the Recycle Bin.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Considerations for Restoring Records from the Recycle Bin

Know what happens to a record’s associations when you restore it from the Recycle Bin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

When you restore a record, Salesforce restores the record associations for some relationships.

- Parent accounts (as specified in the Parent Account field on an account)
- Indirect account-contact relationships (as specified on the Related Accounts related list on a contact or the Related Contacts related list on an account)
- Parent cases (as specified in the Parent Case field on a case)
- Master solutions for translated solutions (as specified in the Master Solution field on a solution)
- Managers of contacts (as specified in the Reports To field on a contact)
- Products related to assets (as specified in the Product field on an asset)
- Opportunities related to quotes (as specified in the Opportunity field on a quote)
- All custom lookup relationships
- Relationship group members on accounts and relationship groups, with some exceptions
- Tags
- An article's categories, publication state, and assignments

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note Salesforce restores only lookup relationships that have not been replaced. For example, if an asset is related to a different product prior to the original product record being restored, that asset-product relationship is not restored.