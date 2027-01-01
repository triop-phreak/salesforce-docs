---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69867c40aa0eea0425358497720deea0420f67ff39cdfc8c41146295d2dc36bf
title: Manage the Lifecycle of a Sales Agreement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa65b98918521144a5b829f5e7a2a031e8cd989a16087ec4785b57b57b421256
description: Track the planned and actual values of agreement terms across the lifecycle of sales agreements—from inception to renewal.
products:
  - Manufacturing
release: "264"
---
# Manage the Lifecycle of a Sales Agreement

Track the planned and actual values of agreement terms across the lifecycle of sales agreements—from inception to renewal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[What Are the Stages in a Sales Agreement’s Lifecycle?](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_lifecycle_reference.htm&release=264.0.0&type=5)**  
    The status of a sales agreement represents the stage of a sales agreement. The status of a sales agreement determines agreement term values that users can edit and if users can add products or categories to the sales agreement. If your admin set up an approval process for sales agreements, get a sales agreement approved during the agreement’s inception and when its agreement terms are updated.
- **[Approve a Sales Agreement](https://help.salesforce.com/s/articleView?id=ind.sa_user_approvesa_task.htm&release=264.0.0&type=5)**  
    After you create a sales agreement, you must get it approved before its start date, or it won’t be activated. You must also get a sales agreement approved when you update its terms. If your admin has set up an approval process for sales agreements, you must submit sales agreements for approval. If an approval process isn’t set up, you can self-approve sales agreements.
- **[Activate a Sales Agreement](https://help.salesforce.com/s/articleView?id=ind.sa_user_activesa_task.htm&release=264.0.0&type=5)**  
    An approved sales agreement gets activated automatically on its start date after the daily process runs at 1:00 AM. If a sales agreement isn’t approved by the start date, the daily automated process doesn’t select the sales agreement for activation. If the activation process fails, you must manually activate the sales agreement.
- **[Cancel a Sales Agreement](https://help.salesforce.com/s/articleView?id=ind.sa_user_cancelsa_task.htm&release=264.0.0&type=5)**  
    You can cancel an approved or activated sales agreement. After a sales agreement is cancelled, it can’t be edited. Actuals for a sales agreement are recalculated after it’s cancelled.
- **[Expire a Sales Agreement](https://help.salesforce.com/s/articleView?id=ind.sa_user_expiresa_task.htm&release=264.0.0&type=5)**  
    An active sales agreement automatically expires on its end date. You can’t edit an expired sales agreement. The status of the sales agreement updates to Expired on the end date after the daily system job runs at 1:00 AM. If the expiration process fails, you can manually change the status of the sales agreement to Expired. You can't expire an agreement before the end date.
- **[Renew a Sales Agreement](https://help.salesforce.com/s/articleView?id=ind.sa_user_renew_task.htm&release=264.0.0&type=5)**  
    Renew a sales agreement to create another sales agreement with the same products and attributes. You can renew a sales agreement when it’s active, under revision, or expired. When you renew a sales agreement, all products along with their initial planned quantities are copied into the new sales agreement. You can renew sales agreements based on the renewal period defined by your Salesforce admin.
- **[Delete a Sales Agreement](https://help.salesforce.com/s/articleView?id=ind.sa_user_delete_task.htm&release=264.0.0&type=5)**  
    You can delete an active, approved, canceled, or expired sales agreement that contains products or categories. You can't delete a sales agreement if it has an order or a contract associated with it.

#### See Also

- [Define the Stages in the Sales Agreement Lifecycle](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_status.htm&release=264.0.0&type=5 "The Status and Status Code fields on a sales agreement record determine the stages of the sales agreement. The predefined status code values help you maintain a consistent classification to manage the standard lifecycle of sales agreements. Add stages to the lifecycle by creating statuses and mapping the new statuses to the predefined status codes. To customize the sales agreement lifecycle further, rename, reorder, and delete statuses.")
- [Choose How Sales Agreements Are Approved](https://help.salesforce.com/s/articleView?id=ind.sa_admin_approvalprocess_task.htm&release=264.0.0&type=5 "Key account managers can self-approve sales agreements, submit sales agreements to be approved through an approval process, or both. To prevent key account managers from self-approving sales agreements, enable Approval Process in the Sales Agreement settings in Setup.")