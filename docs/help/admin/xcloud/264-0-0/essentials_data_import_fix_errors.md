---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff2be159b2ae444cdde2af289abdb2b379ae76fe53e913e86154eeba4a0c5672
title: Fix Data Import Errors in Salesforce Essentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/essentials_data_import_fix_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.essentials_data_import_fix_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdaeea6e91ad918b8c72947a3ff2cf76b4e7eb0a31431b7319751574698f12a1
description: If there are errors during your data import, we tell you in the attachment in the summary email. See some of the most common errors and our best tips for fixing them.
products:
  - Cross Cloud
release: "264"
---
# Fix Data Import Errors in Salesforce Essentials

If there are errors during your data import, we tell you in the attachment in the summary email. See some of the most common errors and our best tips for fixing them.

In the error file you receive from us, there’s an extra field that describes errors for each item in detail.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-essentials-264-0-0-production-enus/f9b97e2b-6d09-4132-976f-7358e2a80593/images/icon_note.png)

Note

The .csv file contains only the data that didn’t import into Salesforce. For example, if you have an invalid email address for a contact, the account information gets imported, but the contact information doesn’t.

## Tips for Fixing Import Errors

Follow these tips to get your import finished quickly and correctly.

 
| Tip | Details |
| --- | --- |
| Use the error file as your import file | Fix the errors in the error file, then use the error file (not your original file) when you run your import again. Your import processes faster when there are fewer items in the .csv file. |
| Use the update option to avoid duplicates | When you run your next import, select the option to update the existing information in your org. The setting tells us to look for a matching record to update before we create a new one, so you don’t end up with duplicates. For example, to fix errors in your accounts using the Data Import Wizard, select **Update Existing Account Information**. |
| Use the added fields during your next import | The .csv you receive from us often contains new fields. When you run your import again, map the added field to the related field in Salesforce. For example, if you have an invalid email address for a contact, the error file contains an added field called AccountId. Map the AccountID field to Contact: Account ID during the next import. |
| Know how to delete and start over | Sometimes, the best course of action is to delete the items you imported and try again. To delete lots of data at once, go to **Setup** | **Data** | **Mass Delete Records**. |

## Common Import Errors

Let’s look at the most common import errors and how to fix them.

 
| Error | Details |
| --- | --- |
| Required fields are missing | Items in your spreadsheet don’t have values for at least one required field. Include a value, or if possible, make the field not required. Required fields are set on an object’s page layout from **Setup** | **Object Manager**. |
| The new owner must have read permission | Items in your spreadsheet are getting reassigned to someone who doesn’t have permission to view them. If you haven’t set owner IDs on your spreadsheet, items could be reassigned to you because you’re performing the import. Ensure that record owners have read permissions activated on their profile in **Setup** | **Users**. |
| Enter an email address that matches the format myemail@company.com | Fix the email addresses listed in the error message, including any typos. |

## Always Check Your Work

After you run any import, look for your new data in Salesforce. Verify that your information is mapped correctly.