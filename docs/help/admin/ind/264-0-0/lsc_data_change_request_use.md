---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad8e6aa1602ea64bcd95750e71efeab7d763354fab30a46f8c0d1e76af2e1b53
title: Data Change Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_data_change_request_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea73dc0895dc78d66c4cc0fcad22dd9110d6e9d53067f0c5dbbc1b6d9a9685a5
description: As a user working on the Life Sciences Cloud mobile app, when you update supported records or create records, your changes go through a validation process to make sure they meet your organization’s data policies.
products:
  - Life Sciences
release: "264"
---
# Data Change Requests

As a user working on the Life Sciences Cloud mobile app, when you update supported records or create records, your changes go through a validation process to make sure they meet your organization’s data policies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Here are the ways that you update records of supported Data Change Request objects.

- Update records by using Bulk Updates on the mobile app
- Update records from the Account Details tab and the Account Related tab
- Create accounts from SBC
- Create new records for the objects listed on the Account Details tab

After you submit your changes, Life Sciences Cloud creates a data change request based on how your admin has configured it in your Salesforce org. The request is automatically routed to the admin, the manager, or other authorized approver, who then approves or rejects the changes.

Your changes appear on the mobile app only after approval and after the next sync. If the request is rejected, the existing record remains unchanged.

If your admin configures Data Change Request to apply changes immediately, your updates appear on the mobile app immediately. If the request is later rejected, the changes are then reverted.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note When the primary flag is cleared on an affiliation as a result of marking another affiliation as primary, the Data Change Request approval process isn't started for that automatic change. See [Considerations for Primary Affiliations](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_considerations_primary.htm&release=264.0.0&type=5 "Review how the primary flag behaves across an account's affiliations and how primary affiliation changes interact with Data Change Requests.").

#### See Also

- [Data Change Request](https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request.htm&release=264.0.0&type=5 "Use Data Change Request to manage how data changes are submitted, validated, and implemented across the Life Sciences Cloud for Customer Engagement app. Reduce manual corrections, prevent unapproved changes from being applied, and maintain data consistency across both web and mobile apps.")