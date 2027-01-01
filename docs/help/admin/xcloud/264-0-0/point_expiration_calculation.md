---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17bd5195842db385e6c322fe77e3b25d1d8f05cff1821f194a537ef9a20c4796
title: Point Expiration Calculation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/point_expiration_calculation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.point_expiration_calculation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27b6ea1ed2382442ec1c0e388d55724bad252dc364dc1be7a7f2ff5de6783a5a
description: The point expiration calculation job quantifies and expires non-qualifying points for members based on the expiration date on the ledger or the member’s last activity date.
products:
  - Loyalty Management
release: "264"
---
# Point Expiration Calculation

The point expiration calculation job quantifies and expires non-qualifying points for members based on the expiration date on the ledger or the member’s last activity date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

Non-qualifying points in a loyalty program expire according to the expiry model defined in the Loyalty Program Currency:

- **Fixed Duration:** In this model, every time points are earned, transactions are updated with an expiry date based on an expiry duration that is defined for the point type.
- **Activity Based:** In this model, points don’t expire as long as the member remains active in the program with regular accruals, redemptions, or both. If the member becomes inactive for a time, then all the member’s points expire. The **Last Activity Date** field in the Loyalty Program member is used to calculate the duration of inactivity.

The out-of-the-box jobs for the point expiration calculation are:

- Expire Fixed Non-Qualifying Points
- Expire Activity Based Non-Qualifying Points

- **[Expire Fixed Non-Qualifying Points](https://help.salesforce.com/s/articleView?id=xcloud.expire_fixed_non_qualifying_points.htm&release=264.0.0&type=5)**  
    The Expire Fixed Non-Qualifying Points job calculates and expires non-qualifying points for members based on the expiration date on the ledger.
- **[Expire Activity Based Non-Qualifying Points](https://help.salesforce.com/s/articleView?id=xcloud.expire_activity_based__non_qualifying_points.htm&release=264.0.0&type=5)**  
    An Expire Activity Based Non-Qualifying Points calculates and expires non-qualifying points based on the member’s last activity date.