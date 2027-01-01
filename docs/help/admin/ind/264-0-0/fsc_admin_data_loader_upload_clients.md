---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 727fa2852555c2cc967a63c584013b8e789f9dfb183de5ca44b19d8381fa4fce
title: Upload Data for Individuals Using Data Loader
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_loader_upload_clients.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_loader_upload_clients.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f99712bceec5b2656dbc0f2a8cbc729c8de026e9b11dc33f2d3522053514776
description: Start by uploading data about individuals using Data Loader. First upload Account data, then, if your org uses the individual model, Contact data. You can then add identification documents, employment, and education details that you hold for individuals.
products:
  - Financial Services
release: "264"
---
# Upload Data for Individuals Using Data Loader

Start by uploading data about individuals using Data Loader. First upload Account data, then, if your org uses the individual model, Contact data. You can then add identification documents, employment, and education details that you hold for individuals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Before you start, we recommend that you:

- Ensure that you’ve identified all the picklist values in use for each object so that you load valid values for picklist or multi-select picklist fields.
- Run the latest version of Data Loader, which is always available in Salesforce.

1. In Developer Console, look up the Id for the Account object record type.
    
    When using the individual object model, use the `IndustriesIndividual` Account object record type. When using the person accounts, use `PersonAccount`
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If you created custom record types, use your values rather than the ones above. If you are using multiple record types, remember to look up their IDs too and assign users the correct record type ID.
    
    1. From the Salesforce header, open Developer Console.
    2. Select Query Editor.
    3. Enter this SOQL query: `SELECT DeveloperName, Id, SobjectType FROM RecordType Where SobjectType='Account' AND DeveloperName='<record type ID>'`.
        
        ![SOQL query in Query Editor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/data_loader/fsc_dev_console_query_builder_soql_account_id.png)
    4. **Execute** the query.
    5. From the query results, copy the Id from the record.
        
        ![SOQL query results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/data_loader/fsc_dev_console_query_builder_soql_account_id_results.png)
2. In Data Loader, after you’ve logged in, export the Account object to a CSV file.
    1. Export the data to a new CSV file. Use the file name account.csv.
    2. Choose **Select all fields** when creating your SOQL query.
3. In the resulting account.csv file, paste the Id value that you copied from your earlier query into the RecordTypeId field for every record that you upload.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important Every record must have this same RecordTypeId value. The FinServ\_\_IndividualType\_\_c field also shows the value, Individual, which confirms that the record is for an individual.
4. In the account.csv file, enter the rest of your individuals’ data to upload data for the account part of each individual.
    
    Remember these guidelines.
    
    - As records are created, the value of OwnerID defaults to your user ID. To assign another team member as owner, set the OwnerID to the person’s user ID.
    - Ensure that dates are formatted to match the date format specified for your org.
    - When entering data for an org using the person account model.
        - Used the FirstName and LastName columns instead of the Name column.
        - To import a custom Contact field, use the column <Namespace\_FieldName>\_\_pc. For example, to add data for the contact field <Namespace>\_\_Citizenship\_\_c add data to the <Namespace>\_\_Citizenship\_\_pc column
        - To import data a standard Contact field, use the Person<FieldName>. For example, to add a contact’s Birthdate field use the PersonBirthdate column.
5. In the Data Loader, use Insert and identify that you are uploading data to the Account object with the data from your updated account.csv file. Then choose **Create or Edit a Map** and select **Auto-Match Fields to Columns**. Upload your data.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)
    
    Tip For every Account record that has the individual RecordTypeId, Salesforce automatically creates a primary Contact record for each Account record. In a later step, you perform another data upload to update these Contact records.
6. In your org, check for the records for individuals to verify the upload of Account data.
7. When using the individual object model, import the contact records corresponding to the imported account records.
    1. In Data Loader, export the Contact object to a CSV file.
    2. Export the data to a new CSV file. Use the file name client\_contact.csv.
    3. Choose **Select all fields** when creating your SOQL query. Specify the condition that the `FinServ__IndividualType__c field = Individual`.
    4. In the client\_contact.csv file, enter the data for the contact part of each individual, such as mailing address and email.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
        
        Important Do not edit these fields as they uniquely identify each Contact record and its relationship with the Account record for the individual.
        
        - RecordTypeId
        - Id
        - FinServ\_\_IndividualId\_\_c
        - FinServ\_\_IndividualType\_\_c
        - AccountId
    5. In Data Loader, use Update and identify that you are updating the Contact object with the data from your updated client\_contact.csv file. Then choose **Create or Edit a Map** and select **Auto-Match Fields to Columns**. Upload your data.
    6. In your org, check for the updated individual records to verify your upload of Contact data.
8. If you have identification documents to upload:
    1. In Data Loader, export the Identification Document object to a CSV file.
        
        We recommend that you:
        
        - Export the data to a new CSV file.
        - Use the file name id\_docs.csv.
        - Choose **Select all fields** when creating your SOQL query.
    2. In the resulting id\_docs.csv file, delete these columns:
        
        - Id
        - IsDeleted
        - CreatedDate
        - CreatedById
        - LastModifiedDate
        - LastModifiedById
        - SystemModStamp
        - LastActivityDate
        - LastViewedDate
        - LastReferencedDate
    3. In the id\_docs.csv file, enter your data for identification documents.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note If you haven’t done so already, in Data Loader, export the Contact object to a CSV file. In the downloaded CSV file, look up the AccountId for each record and add it to `FinServ__Account__c`.
    4. In Data Loader, use Insert and identify that you are updating the Identification Documents object with the data from your updated id\_docs.csv file. Then choose **Create or Edit a Map** and select **Auto-Match Fields to Columns**. Upload your data.
    5. In your org, check for the identify document for individuals to verify the load.
9. If you have employment data to upload:
    1. In the Data Loader, export the Employment object to a CSV file.
        
        We recommend that you:
        
        - Export the data to a new CSV file.
        - Use the file name employment.csv.
        - Choose **Select all fields** when creating your SOQL query.
    2. In the resulting employment.csv file, delete these columns:
        
        - Id
        - IsDeleted
        - CreatedDate
        - CreatedById
        - LastModifiedDate
        - LastModifiedById
        - SystemModStamp
        - LastActivityDate
        - LastViewedDate
        - LastReferencedDate
        - `FinServ__LengthOfEmployment__c`
    3. In the employment.csv file, enter your data for employment records.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note If you haven’t done so already, in Data Loader, export the Contact object to a CSV file. In the downloaded CSV file, look up the Contact ID for each record and add it to `FinServ__Contact__c`
    4. In Data Loader, use **Insert** and identify that you are updating the Employment object with the data from your updated employment.csv file. Then choose **Create or Edit a Map** and select **Auto-Match Fields to Columns**. Upload your data.
    5. In your org, check for the employment records for individuals to verify the load.
10. If you have education data to upload:
    1. In Data Loader, export the Education object to a CSV file.
        
        We recommend that you:
        
        - Export the data to a new CSV file.
        - Use the file name education.csv.
        - Choose **Select** all fields when creating your SOQL query.
    2. In the resulting employment.csv file, delete these columns:
        
        - Id
        - IsDeleted
        - CreatedDate
        - CreatedById
        - LastModifiedDate
        - LastModifiedById
        - SystemModStamp
        - LastActivityDate
        - LastViewedDate
        - LastReferencedDate
    3. In the **education.csv** file, enter your data for education records.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note If you haven’t done so already, in Data Loader, export the Contact object to a CSV file. In the downloaded CSV file, look up the Contact ID for each record and add it to `FinServ__Contact__c`.
    4. In Data Loader, use **Insert** and identify that you are updating the Education object with the data from your updated education.csv file. Then choose **Create or Edit a Map** and select **Auto-Match Fields to Columns**. Upload your data.
    5. In your org, check for the education records for individuals to verify the load.