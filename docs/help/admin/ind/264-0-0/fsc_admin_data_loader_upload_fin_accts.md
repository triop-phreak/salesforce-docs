---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90fefb3649a92f63c8d714a8dc9e78485cf49a9af7617186cb15ed6ff9f13aa0
title: Upload Financial Account Data Using Data Loader
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_loader_upload_fin_accts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_loader_upload_fin_accts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5038605cabc37589c4f95c6a027d4685c3553c4367a7f78c3bd67b002e744157
description: Add data about individuals’ financial accounts using Data Loader.
products:
  - Financial Services
release: "264"
---
# Upload Financial Account Data Using Data Loader

Add data about individuals’ financial accounts using Data Loader.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. In Data Loader, export the Charges and Fees object to a CSV file. We recommend that you:
    1. Export the data to a new CSV file.
    2. Use the file name charge\_fee.csv.
    3. Choose **Select all fields** when creating your SOQL query.
2. In the resulting charge\_fee.csv file, delete the Id, IsDeleted, CreatedDate, CreatedById, LastModifiedDate ,LastModifiedById, SystemModStamp, LastActivityDate, LastViewedDate, and LastReferencedDate columns.
3. In the charge\_fee.csv file, enter your data for Charges and Fees records.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note As records are created the value of OwnerID defaults to your user ID. To assign another team member as owner, set the OwnerID to the person’s user ID.
4. In Data Loader, use **Insert** and identify that you are updating the Charges and Fee object with the data from your updated charge\_fee.csv file. Then choose **Create or Edit a Map** and select **Auto-Match Fields to Columns**. Upload your data.
5. In Data Loader, use the **Export** option to download the content or the Charges and Fees object. Call the exported file loaded\_charge\_fee.csv. You use this file to identify the ID of charges and feeds items related to Financial Accounts.
6. In your org, create an initial financial account record for each type of financial account, associated with any client: investment account, bank account, and insurance policy. On one of the financial accounts, designate the client as a joint owner.
7. In Data Loader, export the FinancialAccount object to a CSV file. We recomment that you:
    1. Export the data to a new CSV file.
    2. Use the file name financialaccount.csv.
    3. Choose **Select all fields** when creating your SOQL query.
8. In the resulting financialaccount.csv file, delete the Id, CreatedDate, CreatedById, LastModifiedDate ,LastModifiedById, SystemModStamp, LastActivityDate, LastViewedDate, LastReferencedDate, and FinServHousehold\_\_c columns.
9. In the financialaccount.csv file, enter the rest of your financial account data.
    
    We recommend that you use the loaded\_charge\_fee.csv to determine the ID of Charges and Fees items and add that ID to the `fscwmmain__FinancialAccountChargesAndFees__c` column. In the client\_contact.csv file that you exported during client data upload, copy the values from the `AccountId` column and paste them into the `FinServPrimaryOwner__c` column. For any jointly owned financial account, make sure that you enter the correct `FinServJointOwner__c` value from the `AccountId` column in the client\_contact.csv file. Ensure that you enter the correct value for `FinServOwnership__c`, using the valid ownership values retrieved in your initial export of financial account data.
10. In Data Loader, use **Insert** and identify that you are updating the Financial Accounts object with the data from your updated financialaccount.csv file. Then choose **Create or Edit a Map** and select **Auto-Match Fields to Columns**. Upload your data.
11. In your org, check for the new financial account records to verify your upload.
12. In Data Loader, export the FinancialAccount object to a CSV file. Choose the file name loaded\_financial\_accounts.csv. This export file is used later to relate cards, billing statements, financial account transactions, and financial holdings to financial accounts.
13. If you have card data to upload:
    1. In Data Loader, export the Card object to a CSV file.
    2. Export the data to a new CSV file.
    3. Use the file name card.csv.
    4. Choose **Select all fields** when creating your SOQL query.
    5. In the resulting card.csv file, delete the Id, CreatedById, LastModifiedDate ,LastModifiedById, SystemModStamp, LastActivityDate, LastViewedDate, and LastReferencedDate columns.
    6. In the card.csv file, enter your data for Card records.
        
        To add the relevant references, update `fscwmmain__AccountHolder__c` with the card owner’s accountID, which you can look up in the client\_contact.csv file. Then, update `fscwmmain__FinancialAccount__c` with the financial account’s ID, which you can look up in the loaded\_financial\_accounts.csv file.
    7. In Data Loader, use **Insert** and identify that you are updating the Card object with the data from your updated card.csv file. Then choose **Create or Edit a Map** and select **Auto-Match Fields to Columns**. Upload your data.
    8. In your org, check for the new card records to verify your upload.
14. If you have billing statements to upload:
    1. In Data Loader, export the Billing Statement object to a CSV file.
    2. Export the data to a new CSV file.
    3. Use the file name statement.csv.
    4. Choose **Select all fields** when creating your SOQL query.
    5. In the resulting statement.csv file, delete the Id, IsDeleted, CreatedDate, CreatedById, LastModifiedDate ,LastModifiedById, SystemModStamp, LastActivityDate, LastViewedDate, and LastReferencedDate columns.
    6. In the statement.csv file, enter your data for billing statement records.
        
        To add the relevant references, update fscwmmain\_\_FinancialAccount\_\_c with the financial account’s ID, which you can look up in the loaded\_financial\_accounts.csv file.
    7. In Data Loader, use **Insert** and identify that you are updating the Billing Statement object with the data from your updated statement.csv file. Then choose **Create or Edit a Map** and select **Auto-Match Fields to Columns**. Upload your data.
    8. In your org, check for the statement records to verify your upload.
15. If you have financial account transactions to upload:
    1. In Data Loader, export the Billing Statement object to a new CSV file using the file name loaded\_statements.csv. This export file is used to find the details needed to relate financial account transactions to billing statements.
    2. In Data Loader, export the Financial Account Transaction object to a CSV file.
    3. Export the data to a new CSV file.
    4. Use the file name transactions.csv.
    5. Choose **Select all fields** when creating your SOQL query.
    6. In the resulting transactions.csv file, delete the Id, OwnerID, IsDeleted, CreatedDate, CreatedById, LastModifiedDate ,LastModifiedById, SystemModStamp, LastActivityDate, LastViewedDate, and LastReferencedDate columns.
    7. In the transactions.csv file, enter your data for account transactions records.
        
        To add the relevant references, update `fscwmmain__FinancialAccount__c` with the ID of the financial account the transaction is for and ook up financial account’s ID in the loaded\_financial\_accounts.csv file. Next, update `fscwmmain__BillingStatements__c` with the ID of the statement the transaction appears on and look up the statement ID in the loaded\_statements.csv file. Then, update `OwnerID` with the user ID of the team member who owns the transaction.
    8. In Data Loader, use **Insert** and identify that you are updating the Financial Account Transaction object with the data from your updated transactions.csv file. Then choose **Create or Edit a Map** and select **Auto-Match Fields to Columns**. Upload your data.
    9. In your org, check for the transaction records to verify your upload.