---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18adfe4ec32bf564932ea2e5c7d338ec1f717f0d480296dba7716b6351336ed7
title: Reconcile Open Tills in Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_reconcile_open_tills_in_retail_cloud_cms.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_reconcile_open_tills_in_retail_cloud_cms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0dab0ccc6d1963c90e42c04c249f2e3fc1dfc02aaedf1f388a9b58aea8e7b66
description: Resolve open tills and other issues caused by ghost tills directly within Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Reconcile Open Tills in Point of Sale CMS

Resolve open tills and other issues caused by ghost tills directly within Point of Sale CMS.

Ghost Tills occur if an iPad used in offline mode creates a till and goes back online after a store closes. The reconcile page won't show the till from the previous day. Therefore, if a manager attempts to close the store, it will throw the this error: "\*There is a cash register open, can't close the store\*," with the cash register being the Ghost Till. There ‌are other scenarios in which a manager can’t close a store. Previously, they needed to contact the POS team to close the till. Now, with Point of Sale's Reconcile Open Tills feature, merchants can find a till and reconcile it themselves in the CMS.

Ghost Tills occur if an iPad used in offline mode creates a till and goes back online after a store closes. The reconcile page won't show the till from the previous day. Therefore, if a manager attempts to close the store, it will throw the this error: "\*There is a cash register open, can't close the store\*," with the cash register being the Ghost Till.

There ‌are other scenarios in which a manager can’t close a store. Previously, they needed to contact the POS team to close the till. Now, with Point of Sale's Reconcile Open Tills feature, merchants can find a till and reconcile it themselves in the CMS.

Only users with special permissions, such as "CMS Admin," can reconcile tills. If you're unable to reconcile a till, check your permissions or reach out to your manager.

## Accessing Open Tills

1. In CMS, go to Store Management > Reporting and Analytics > Reconcile Open Tills.
2. Under Store, select a store using the dropdown menu.
3. Under Till Status, select "Open" using the dropdown menu.
4. Select SEARCH.

**Field Details of Report**

 
|   |   |
| --- | --- |
| Field | Description |
| Store ID | Unique identifier for the store |
| Associate ID | Unique identifier for the associate |
| Register ID | Unique identifier for the register |
| Till ID | Unique identifier for the till |
| Session ID | Unique identifier for the session |
| Installation ID | Unique identifier for the installation |
| Status | Current status of the till |
| Opening Balance | Initial balance recorded upon opening the till |
| Opening Time | Date and time the till was opened |
| Approved On | Date and time the till was approved |
| Update Time | Date and time the till's information was last updated |
| Is Offline Entry | Indicates whether the till was opened in offline mode |

## Reconciling Open Tills

It isn't recommended to reconcile same-day tills. This is to avoid confusion and reduce reconciliation errors. If you still want to do so, double-check that all information related to the till is correct before reconciling.

1. Select RECONCILE to the right of a till.
2. This will display a window listing the details of the fields of an open till. For a description of each field, refer to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_till_mgmt.htm&release=264.0.0&type=5 "Use the Point of Sale (POS) app to manage tills in-store and reconcile all tills at the same time.").
3. Select Go To Reconcile to continue with the reconciliation process. On the next screen, you'll see the expected amount in the till, and you'll need to count and enter the actual amount.
4. If the entered amount exceeds the expected amount, select a Reason Code for the variance.
5. A two-step verification process is needed to reconcile a till. Type RECONCILE to confirm.
6. Select Reconcile. A notification appears that the reconciliation has succeeded. After completion, Point of Sale applies the same logic used in the POS app to update the Safe fields as described in this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_operations_safe_management.htm&release=264.0.0&type=5 "View safe funds within a store, check the safe balance at any time, and create a suggested bank deposit each day."). Additionally, the till status will change to "Reconciled," and the CMS user who performed the reconciliation will be recorded in the Electronic Journal.

## Frequently Asked Questions

**How are bank deposits impacted?**

If using the Cash Management feature, nothing else is being handled or impacted. Therefore, you will still need to get the closing difference manually.

**If a till is reconciled remotely, how should the cash in the till be handled?**

This feature is only used for stores that can't close due to an open till. If you're reconciling a till remotely, you'll still need to figure out the difference. The feature doesn't have the ability to calculate the till in this situation.