---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 579bedc5ca61d403ebf1d28475cb79361bc1cd5b93f0735df691d0b3e62e1baf
title: Point Balance Calculation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/point_balance_calculation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.point_balance_calculation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcb65576f770d543ee0a6c878e8c35aeaa755bcfb6c35c53e4853631ee36e07b
description: The point balance calculation job calculates and updates a member’s point balance by aggregating the points for all qualifying and non-qualifying currencies credited to the member since the job was last run.
products:
  - Loyalty Management
release: "264"
---
# Point Balance Calculation

The point balance calculation job calculates and updates a member’s point balance by aggregating the points for all qualifying and non-qualifying currencies credited to the member since the job was last run.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

The out-of-the-box jobs for point balance calculation in Data Processing Engine are:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note The out-of-the-box Data Processing Engine definitions assume that only they update member point balances in batches. If your org is customized to update member point balances in real time, ensure that these definitions ignore the Ledger records that were already processed.

- Credit Non-Qualifying Points to Members
- Credit Qualifying Points to Members

- **[Credit Non-Qualifying Points to Members](https://help.salesforce.com/s/articleView?id=xcloud.credit_non_qualifying_points_to_members.htm&release=264.0.0&type=5)**  
    The Credit Non-Qualifying Points to Members job calculates and updates a member’s points balance. This process aggregates the points for all non-qualifying currencies credited to the member since it was last run.
- **[Credit Qualifying Points to Members](https://help.salesforce.com/s/articleView?id=xcloud.credit_qualifying_points_to_members.htm&release=264.0.0&type=5)**  
    A Credit Qualifying Points to Members job calculates and credits qualifying points to members. This process credits points awarded to the member since it was last run.