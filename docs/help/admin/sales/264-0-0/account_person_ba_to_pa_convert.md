---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e5b4d7dd99004963eafba7cc04aae81affc990bcf92c6b6ab72f43641b1e8a0
title: Convert Business Accounts to Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_person_ba_to_pa_convert.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_person_ba_to_pa_convert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b9fa950ba12d1172f3020c715a3075c709c1342a4ff61bd073bbbcdabb41312
description: Convert business accounts and associated contacts to person accounts using data export and import tools.
products:
  - Sales Cloud
release: "264"
---
# Convert Business Accounts to Person Accounts

Convert business accounts and associated contacts to person accounts using data export and import tools.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_tip.png)

Tip We strongly recommend testing your conversion in a sandbox before importing altered data into your production organization. For more information on sandboxes, visit [Sandbox Overview](https://help.salesforce.com/HTViewHelpDoc?id=platform.create_test_instance.htm&language=en_US) in the Salesforce online help.

1. Review the [considerations for converting business accounts to person accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_ba_to_pa_consdierations.htm&release=264.0.0&type=5 "Keep these considerations in mind before you convert business accounts to person accounts.").
2. Back up your data.
3. Ensure that all accounts and contacts to be converted meet the prerequisites listed in [Prepare Business Accounts to Be Converted to Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_ba_to_pa_prereqs.htm&release=264.0.0&type=5 "Review the required conditions to convert accounts or contacts to person accounts.").
4. Get the Record ID for the Person Account Record Type that you want to use for the converted records.
5. Using the Data Loader, export the account records you want to convert.
6. Open the export file using a tool such as Microsoft Excel ©.
7. In the export file, delete all records that you _don’t_ want included in the conversion.
8. In the export file, create a column for Record Type. Then insert the applicable Record ID for the Person Account Record Type for each account you want to convert.
9. If you want to preserve values for the fields that are deleted during conversion, create custom fields for each original field you want to retain.
    
    The custom field can be on the Account or Contact object, but the Contact object is recommended.
10. Use the Save As function of your editing tool to the export file as a .csv (comma separated value) file.
11. Import the file using the Data Loader.
    
    If you created custom fields to preserve the deleted field values, map the deleted fields to your custom fields.