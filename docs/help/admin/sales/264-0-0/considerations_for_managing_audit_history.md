---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1554aa2af23de24128e5506029e3ff5db8977b5b4584347d76a718212e6d34ca
title: Considerations for Managing Audit History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/considerations_for_managing_audit_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.considerations_for_managing_audit_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78d390b9a0df3d03264344c1a6e1445f584bcdcca691080de6d7ee21e6498fd8
description: Learn how changes to opportunity splits, opportunity product splits, and opportunity team members are logged and shown in Audit History.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Managing Audit History

Learn how changes to opportunity splits, opportunity product splits, and opportunity team members are logged and shown in Audit History.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

- When you directly delete opportunity split, opportunity product split, and opportunity team member records, the records are logged in the OpportunityRelatedDeleteLog object.
- When you delete split records or opportunity team member records, the records in the object history are also deleted.
- When you delete a split type, the related split records are deleted and the deleted records aren’t logged.
- Deactivated split types still show history data.

#### See Also

- [Set Up Audit History for Splits and Opportunity Teams](https://help.salesforce.com/s/articleView?id=sales.teamselling_set_up_audit_history.htm&release=264.0.0&type=5 "Help your sales teams track changes to opportunity splits, opportunity product splits, and opportunity teams by enabling Audit History.")
- [_Developer Guide_: OpportunityRelatedDeleteLog Object Reference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunityrelateddeletelog.htm)
- [_Developer Guide_: EntityHistory Object Reference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_entityhistory.htm)