---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 393932502189905dff2a087b507048c08463ffd6cc2fcaa61a92736b41f8739b
title: Account Manager Target Distribution Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_account_manager_targets_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_account_manager_targets_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb116fe6d5e2caf98881753d6a031c2a39a2821feb9f41c55ca77abcbf898d2f
description: View the defined and used data volume limits of the Account Manager Periodic Target Distribution object in your Salesforce org.
products:
  - Manufacturing
release: "264"
---
# Account Manager Target Distribution Limits

View the defined and used data volume limits of the Account Manager Periodic Target Distribution object in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Expand the Account Manager Periodic Target Distribution Limits section to view the data volume of targets. Review the usage details periodically to ensure that the data volume used by account manager targets in your Salesforce org is within the defined limits. If the limit is exceeded, delete the required number of Account Manager Periodic Target Distribution records to bring usage within the limits.

Here are the values you can view.

- Current Utilization Percentage: The percentage of the limit used by the Account Manager Periodic Target Distribution object.
- Maximum Limit: The limit for the Account Manager Periodic Target Distribution object is 10 million.
- Current Utilization Value: The number of existing Account Manager Periodic Target Distribution records.

![Data volume used by account manager targets](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_account_manager_targets_data_usage.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note All the values are updated daily at 1:00 AM of your Salesforce org’s time zone.

#### See Also

- [Considerations for Account Manager Targets](https://help.salesforce.com/s/articleView?id=ind.mfg_amt_considerations.htm&release=264.0.0&type=5 "Review the following considerations before setting up and using Account Manager Targets in Manufacturing Cloud.")