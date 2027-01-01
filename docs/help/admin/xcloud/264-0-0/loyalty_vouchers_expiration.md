---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4056bed4a16645a112d93ec1cf9e154013b1b78af444bec0eb0cd1fb58a2f037
title: Set Voucher Status to Expired with Custom Batch Apex Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_vouchers_expiration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_vouchers_expiration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d28f4e5d3ee98c8fd0aca84e33cbd27ae63b4dc338223ac1674435280cc91a1
description: Loyalty Management automatically changes the status of unredeemed or partially redeemed vouchers to Expired after their expiration date. Each hourly run updates up to about 510,000 vouchers per org, and later hourly runs process any remaining vouchers. To clear a large backlog faster, use a custom batch Apex job. Vouchers past their expiration date can't be redeemed, even if their status hasn't changed to Expired yet.
products:
  - Loyalty Management
release: "264"
---
# Set Voucher Status to Expired with Custom Batch Apex Job

Loyalty Management automatically changes the status of unredeemed or partially redeemed vouchers to Expired after their expiration date. Each hourly run updates up to about 510,000 vouchers per org, and later hourly runs process any remaining vouchers. To clear a large backlog faster, use a custom batch Apex job. Vouchers past their expiration date can't be redeemed, even if their status hasn't changed to Expired yet.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Use Batch Apex to Expire Vouchers

Work with your developers to create a custom batch Apex job that updates voucher status. Run it on demand or on a schedule that meets your business needs.

Here’s a sample Apex class that queries Voucher records with a status of Issued and a past expiration date. It changes their status to Expired and emails a summary to the user who started the job. The user who runs the job needs access to update the Voucher object and its Status field.

```
global inherited sharing class ExpireVouchersBatchScheduler implements Schedulable,Database.Batchable<sObject>, Database.Stateful {
    String expiredVoucherRecordsQuery;
    public Integer vouchersToBeExpired = 0;
    public Boolean hasInvalidAccessError = false;
    String ERROR_INVALID_ACCESS = '\nERROR : The user does not have permission to update Voucher object and/or Status field of Voucher object';
    
    global Database.QueryLocator start(Database.BatchableContext BC)
    {
        return Database.getQueryLocator(this.expiredVoucherRecordsQuery);
    }
    
    global void execute(Database.BatchableContext BC, 
                        List<Voucher> expiredVoucherRecords)
    {
        vouchersToBeExpired += expiredVoucherRecords.size();
        
        //Set 'Expired' Status all queried expired Vouchers
        for (Voucher expiredVoucher : expiredVoucherRecords) {
            System.debug(String.valueOf(expiredVoucher));
            expiredVoucher.Status = 'Expired';
        }
        
        //Check for Accessibility && Also check whether object is updatetable or not
        DescribeSObjectResult describeVoucherObject = Voucher.sObjectType.getDescribe();
        DescribeFieldResult describeVoucherStatusField = Schema.SObjectType.Voucher.fields.Status;  
        if(describeVoucherObject.isUpdateable() && describeVoucherStatusField.isUpdateable()) {
            update expiredVoucherRecords;
        } else {
            this.hasInvalidAccessError = true;
            throw new VoucherExpirationBatchApexException(this.ERROR_INVALID_ACCESS);
        } 
    }
    
    global void finish(Database.BatchableContext BC)
    {
        // Query the AsyncApexJob object to retrieve the current job's information.
        AsyncApexJob job = [ SELECT Id, Status, NumberOfErrors, JobItemsProcessed, TotalJobItems, CreatedBy.Email
                            FROM AsyncApexJob
                            WHERE Id = :BC.getJobId()
                            WITH USER_MODE];
        
        Messaging.SingleEmailMessage mail = new Messaging.SingleEmailMessage();
        String[] toAddresses = new List<String>{ job.CreatedBy.Email };
            mail.setToAddresses(toAddresses);
        mail.setSenderDisplayName('Voucher Expiration Batch Processing Status');
        mail.setSubject('Voucher Expiration Apex Batch Process Completed');
        String mailTextBody = 'Batch Process has completed.' + 
            '\nVouchers to be Expired : ' + vouchersToBeExpired +
            '\nThe batch Apex job processed ' + job.TotalJobItems + ' batches with ' + job.NumberOfErrors + ' batch failures.';
        if ( hasInvalidAccessError) { mailTextBody += this.ERROR_INVALID_ACCESS; }
        mail.setPlainTextBody(mailTextBody);
        
        Messaging.sendEmail(new List<Messaging.SingleEmailMessage>{ mail });
    }

    global void execute(SchedulableContext sc) {
        //Query for all Expired Voucher
        this.expiredVoucherRecordsQuery =
            'SELECT Id, Status, ExpirationDate ' +
            'FROM Voucher ' +
            'WHERE ExpirationDate < TODAY AND Status = \'Issued\' WITH USER_MODE';
        
        //Parameters of ExecuteBatch(context,BatchSize)
        Database.executeBatch(this);
    }
    
    //Custom Exception class to show execution errors of Apex Batch Scheduling for Voucher Expiration
    private class VoucherExpirationBatchApexException extends Exception {}
}
```