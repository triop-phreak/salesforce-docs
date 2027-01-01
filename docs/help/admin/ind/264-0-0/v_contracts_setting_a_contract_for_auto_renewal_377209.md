---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91d9eba614b000bce8c1393df812b8f31a5f340bd67e3db1803238c7ecc4e9a0
title: Setting a Contract For Auto Renewal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_setting_a_contract_for_auto_renewal_377209.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_a_contract_for_auto_renewal_377209.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4c2077a1f202133d8aba0f1a09d9a395fbdb239aae19eab898393dfd1c3c3e0
description: You can save time by setting a contract for auto renewal using a scheduled apex job. The RenewContractBatchJobScheduler job can be initiated towards the end of a contract's current term to automatically extend the term. An email notification is sent to the customer based on the renewal notification setting.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Setting a Contract For Auto Renewal

You can save time by setting a contract for auto renewal using a scheduled apex job. The RenewContractBatchJobScheduler job can be initiated towards the end of a contract's current term to automatically extend the term. An email notification is sent to the customer based on the renewal notification setting.

For the RenewContractBatchJobScheduler apex job to run successfully, you need to ensure that the required contract fields have values set, and that two custom settings are configured.

1. Set a Contract for Auto Renewal.
    
    Ensure that the following contract values are filled:
    
    - **Contract Start Date**
    - **Contract Term**
    - **Renewal Notification Object**
        
        Based on this dropdown selection, an Opportunity, Quote, or Order is created after the RenewContractBatchJobScheduler scheduled job is completed.
    - **Renewal Notification Period**
        
        The number of days or months in advance the customer is notified of their new contract's effective date.
    - **Renewal Notification Term**
        
        The renewal notification is set in days or months.
        
        ```sql
        The default query is 'Select Id,AutoRenewObjectCreation_c,SendRenewalNotificationc from Contract where IsAutoRenewc = false AND RenewalStartDate_c < '
        today' AND RenewalStartDate__c > '+lastRunDate;
        ```
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
        
        Important
        
        Don't select the **Auto Renew** check box.
    - **Price Book**
        
        The contract must have an associated Price Book Entry Id with the opportunity/quote/order.
2. Configure Custom Settings for Auto Renewal.
    
    Configure RenewContractBatchJobProcess and RenewContractBatchJobQuery custom settings to make the auto renewal generation work.
    
    1. From Setup, enter Custom Settings in the Quick Find box, then click **Custom Settings**.
    2. Next to Custom Class Implementation, click **Manage**, then click **New**.
    3. Enter the following values:
        
        - Name: RenewContractBatchJobProcess
        - Class Name: DefaultContractRenewalProcess
    4. Click **Save & New**.
    5. Enter the following values:
        
        - Name: RenewContractBatchJobQuery
        - Class Name: DefaultContractRenewalQuery
    6. Click **Save**.
3. Set Up a Scheduled Apex Job for Auto Renewal.
    
    Create a job that references the RenewContractBatchJobScheduler apex class and runs on a schedule that aligns with your renewal dates.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    The RenewContractBatchJobScheduler apex job can only be scheduled once every hour.
    
    1. From Setup, enter Apex Classes in the Quick Find box, then click **Schedule Apex**.
    2. Enter the following values:
        
        - Job Name: Adescriptivejobname
        - Apex Class: RenewContractBatchJobScheduler
        - Schedule Apex Execution: Enter a job schedule based on your renewal date requirement.
    3. Click **Save**. The job gets queued in the Apex Jobs list. When the scheduled Apex job executes, the renewal for the selected contract is created. After the job is completed, the customer receives an email confirming the completion of auto renewal of their contract and a corresponding opportunity, quote, or order is created.