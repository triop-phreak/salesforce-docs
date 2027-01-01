---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b2c0c8199b5274dc6e8ef6240951c073ce8cbe19d60ed67cb4bdd801fe4ebb2
title: Managing Your Pro Suite Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/manage_your_pro_suite_compliance.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.manage_your_pro_suite_compliance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe082a627815c64d2575868820f6ed2af630566fc2717e009d749f4c50149eb1
description: If you’re using Pro Suite, you’re responsible for your Health Insurance Portability and Accountability Act (HIPAA) compliance. Manage your compliance by enabling only HIPAA-ready Salesforce services and features and disabling those that aren’t covered by the Business Associate Addendum (BAA).
products:
  - Cross Cloud
release: "264"
---
# Managing Your Pro Suite Compliance

If you’re using Pro Suite, you’re responsible for your Health Insurance Portability and Accountability Act (HIPAA) compliance. Manage your compliance by enabling only HIPAA-ready Salesforce services and features and disabling those that aren’t covered by the Business Associate Addendum (BAA).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Pro Suite</strong> Edition</td></tr></tbody></table>

These features and services offered in Pro Suite Edition aren’t covered by the Business Associate Addendum (BAA): Einstein Activity Capture, Salesforce Inbox, and Einstein Send Time Optimization (STO).

Einstein STO is disabled by default in Pro Suite and must remain disabled for the purposes of HIPAA compliance. Einstein Activity Capture and Salesforce Inbox are enabled by default and must be disabled to prevent the submission or processing of Protected Health Information (PHI).

## Disable Einstein Activity Capture and Salesforce Inbox

A user with the System Administrator profile must disable features and services that aren’t covered by the BAA.

1. Disable Einstein Activity Capture.
    1. From the gear icon, open Advanced Setup.
    2. In the Quick Find box, enter Einstein Activity Capture.
    3. Under Einstein Activity Capture, select the **Settings** tab and disable Einstein Activity Capture.
2. Disable Salesforce Inbox.
    1. In the Quick Find box, enter Inbox.
    2. Under Inbox, select **Setup Assistant** and disable Inbox.

#### See Also

- [Salesforce Trust](https://trust.salesforce.com/)
- [_Salesforce_: Business Associate Addendum Restrictions](https://www.salesforce.com/company/legal/business-associate-addendum-restrictions/)
- [_Salesforce Compliance_: HIPAA](https://compliance.salesforce.com/en/hipaa)