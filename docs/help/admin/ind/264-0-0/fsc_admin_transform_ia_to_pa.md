---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5f258c80ccabe6ebffa8d4d5aef6e8b03b3ba15fbe8cf894e5bea5b3bb8803c
title: Convert Individual Model Account and Contact Records to Person Account Records in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_transform_ia_to_pa.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_transform_ia_to_pa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 974d14f21eb028a391696724c568036a229d091ddcaf5045ce1d7b146ae7e7d7
description: Complete these steps to transform the individual data model to person accounts in Financial Services Cloud.
products:
  - Financial Services
release: "264"
---
# Convert Individual Model Account and Contact Records to Person Account Records in Financial Services Cloud

Complete these steps to transform the individual data model to person accounts in Financial Services Cloud.

Enable and configure person accounts in Financial Services Cloud before completing these steps.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important You can’t disable person accounts after they’ve been enabled for your org. Before completing these steps, create a sandbox to preview how person accounts affect your technical architecture and customizations.

1. [Enable person accounts in your org](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US).
2. Perform a data backup.
3. Enable person accounts in Financial Services Cloud with the Use Person Accounts custom setting.
4. Configure your Person Account record types in the Individual Record Type Mapper.
5. Validate and modify your data to meet these requirements before proceeding.
    - Only individual accounts with single direct ACR can successfully convert to person accounts. For each person account, the account record can have only 1 contact record.
    - The Account and Contact must have the same record owner.
    - The Account and Contact must use the same currency value (if applicable).
    - Both the Parent Account field on the account and the Reports To field of the contact must be blank.
    - The account can’t be the parent account of any other account records.
    - No other contact records can report to the contact.
6. When converting, the contact name is mapped to person accounts. If you’ve used a middle name, salutation, and suffix, they are included in the name of your person account.

#### See Also

- [Person Accounts](https://help.salesforce.com/articleView?id=account_person.htm&type=0&language=en_US)
- [Considerations for Using Person Accounts](https://help.salesforce.com/articleView?id=account_person_behavior.htm&type=0&language=en_US)
- [Person Accounts Implementation Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/impl_person_accounts.pdf)

## Export Individuals

Export all individuals that you want to transform to person accounts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Perform these steps in a sandbox org first. Transforming the individual data model to person accounts in your org is irreversible.

1. Using Data Loader, export the IDs of all individual accounts. For example, you can use this query: `Select Id from Account where recordtype.name = ‘%Individual%’`
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If you have multiple record types that you want to retain, export accounts by record type and perform the following steps for each record type. Export only the IDs of these accounts to a CSV file.
2. In the exported CSV file, add a column and title it PersonRecordTypeId. Add the Person Account Record Type ID in this column for all records.
    1. From Setup, open **Object Manager** and click **Person Account**.
    2. Open **Record Types** and click the **Person Account** record type.
    3. In your browser address bar, copy the ID and paste it into the CSV file. Repeat for all records.
3. Using Data Loader, update the account records.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Use the update operation only. To prevent duplication, do not use the insert operation.
    
    1. Map Id to Id.
    2. Map PersonRecordTypeId to RecordTypeId.
    3. Update accounts using Data Loader. These individuals are now converted to person accounts.

## Validate Records

After you have completed the transformation, validate that the records were converted.

1. Export all records to ensure that they have successfully converted to person accounts.
2. Open a converted record, and view all tabs (such as Relationships) to confirm that your data and relationships are unchanged.