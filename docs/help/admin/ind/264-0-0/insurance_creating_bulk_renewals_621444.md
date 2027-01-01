---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1b31e1cbb4b740f57666847ce21efc7c80bf7e44eced715831d4b021dc3349e
title: Creating Bulk Renewals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_creating_bulk_renewals_621444.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_creating_bulk_renewals_621444.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96e38a7549c12a4c65b7f9ff56f37424ee4c15f2edf9bb47c4d6e92f4a479180
description: The renewal business process begins once a customer (individual or group) is sold. But plan designs often change, so renewals must take into account when benefit plans are retired and what new plans take their place.
products:
  - Insurance
release: "264"
---
# Creating Bulk Renewals

The renewal business process begins once a customer (individual or group) is sold. But plan designs often change, so renewals must take into account when benefit plans are retired and what new plans take their place.

Renewal management is the art and science of creating new renewal packages, which include opportunities, quotes, and quote line items. Renewal packages come from the previous year’s contracted benefits, which consist of contract and contract lines items (plans), before a customer’s renewal date. Renewal dates are usually 90 days before the in-force plan expires.

Renewals happen throughout the year, with certain peak months requiring most of the work. Some renewals require approvals from underwriters before they can be seen by brokers and customers. Customers are usually notified of their new plans 30-60 days prior to their new plan's effective date. Customers and their brokers can then view and decide to keep the renewal plan or not. Customers can accept the plan as-is, add to it with new benefits, or shop for alternative plans.

You can save time by creating renewals in bulk.

1. [Set Up a Scheduled Apex Job for Bulk Renewals](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_a_scheduled_apex_job_for_bulk_renewals.htm&release=264.0.0&type=5 "Create a job that references the RenewContractBatchJobScheduler Apex class and runs on a schedule that aligns with your renewal dates.")
    
    Create a job that references the RenewContractBatchJobScheduler Apex class and runs on a schedule that aligns with your renewal dates.
2. [Configure Custom Settings for Bulk Renewals](https://help.salesforce.com/s/articleView?id=ind.insurance_creating_bulk_renewals_621444.htm&release=264.0.0&type=5)
    
    You need to configure two custom settings to make batch renewal generation work: RenewContractBatchJobProcess and RenewContractBatchJobQuery.
3. [Tag Contracts for Renewal](https://help.salesforce.com/s/articleView?id=ind.insurance_creating_bulk_renewals_621444.htm&release=264.0.0&type=5)
    
    Tag contracts up for renewal so that your scheduled Apex job can renew them in bulk.

## Configure Custom Settings for Bulk Renewals

You need to configure two custom settings to make batch renewal generation work: RenewContractBatchJobProcess and RenewContractBatchJobQuery.

1. From Setup, enter Custom Settings in the Quick Find box, then click **Custom Setting**.
2. Next to Custom Class Implementation, click **Manage**, then click **New**.
3. Enter the following values:
    
    - Name: RenewContractBatchJobProcess
    - Class Name: HealthInsuranceContractRenewalProcess
4. Click **Save & New**.
5. Enter the following values:
    
    - Name: RenewContractBatchJobQuery
    - Class Name: HealthInsuranceContractRenewalQuery

## Tag Contracts for Renewal

Tag contracts up for renewal so that your scheduled Apex job can renew them in bulk.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The Contract Name field cannot be empty on any contract that's tagged for automatic batch renewal generation.

1. On the Contracts page, choose **All Contracts** in the list view dropdown.
2. Check all the contracts you want to renew.
3. Click **Tag for Renewal** at the top right of the page.

![Illustrates the Contract UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/bulkrenewal_800.png)

When the scheduled Apex job executes, the renewals that correspond to the selected contracts are created. To see them, go to the Opportunities page and choose the All Renewals view.

- **[Set Up a Scheduled Apex Job for Bulk Renewals](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_a_scheduled_apex_job_for_bulk_renewals.htm&release=264.0.0&type=5)**  
    Create a job that references the RenewContractBatchJobScheduler Apex class and runs on a schedule that aligns with your renewal dates.