---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32fa434237798e86f4bdd9fb44b2310fc758c8020f2c3097c187e3998316cb78
title: Pre-Import Checklist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/essentials_import_checklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.essentials_import_checklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66df9326313fe492b22f590f47c55e73fd2aaa2d1395ba183c20ad04b41b959e
description: Before you import your data, run through this checklist to make sure that you’re well prepared. We guide you through getting an overview of the import process, fixing up what’s already in Salesforce, and preparing your spreadsheet for a smooth import.
products:
  - Cross Cloud
release: "264"
---
# Pre-Import Checklist

Before you import your data, run through this checklist to make sure that you’re well prepared. We guide you through getting an overview of the import process, fixing up what’s already in Salesforce, and preparing your spreadsheet for a smooth import.

Salesforce comes to life when you import your data. Fix up what’s in Salesforce and tidy your spreadsheets to facilitate this process.

## See How It Works

 
| Action | Details |
| --- | --- |
| Watch setup videos | Our data import series has a lot of useful information to help you get started. For tips and tricks for how to create a clean import file, start with Clean Your Import File and Best Practices for Importing Data. |
| Take a hands-on workshop | Learn how to clean and import your data into Salesforce with our live and on-demand hands-on workshop. Follow the data import process from the beginning for a smooth data import journey. |

## Fix What’s Already in Salesforce

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2577e93">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2577e96">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d2577e93 ">Fix incomplete information in Salesforce</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d2577e96 ">If you already have some information in Salesforce, make sure that it’s all filled in.
              Complete and accurate records help us prevent duplicates and errors when you import more
              information. For every Salesforce record, include first and last names, email addresses,
              phone numbers, company names, job titles, and whatever else you use to distinguish your
              contacts, deals, and accounts.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d2577e93 ">Check for required fields</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d2577e96 ">
              <p>Required fields are in place to make sure that your data is organized correctly. To
                avoid errors, verify that they’re included in your spreadsheet.</p>
              <p>The following fields are
                required for accounts, contacts, and leads:</p>
              <ul>
                <li>Required fields for Accounts: name</li>
                <li>Required fields for Contacts: last name</li>
                <li>Required fields for Leads: last name, company name</li>
              </ul>
              <p style="margin-bottom:0;">The required field names are listed in red during the import process, but you can
                look at what’s required before you start. For example, create an opportunity and see which
                fields are marked as required. You can also click <strong class="uicontrol">Save</strong> before
                entering any information to highlight the required fields.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d2577e93 ">Customize fields</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d2577e96 ">Create the custom fields you need in Salesforce before importing data. When you
              include the names of your custom fields in your spreadsheet, your information has somewhere
              to go in Salesforce. To create custom fields, go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Object Manager</strong></span>.</td>

          </tr>
        </tbody>
      </table>

## Get Your Spreadsheet in Tip-Top Shape

When you clean up your spreadsheet, your import goes much more smoothly because every bit of information has its place in Salesforce.

![Clean CSV File](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-essentials-264-0-0-production-enus/f9b97e2b-6d09-4132-976f-7358e2a80593/essentials/images/essentials_clean_csv_file.png)

 
| Action | Details |
| --- | --- |
| Keep accounts and contacts in the same place | Save time and import contacts and accounts together by including both in your .csv file. If you prefer, you can import them separately using dataloader.io instead of the Data Import Wizard in Salesforce. |
| Delete any duplicates | Make sure that your file doesn’t contain duplicate entries. You can have multiple contacts for one account, but avoid entering the same contact twice or importing the same person as both a contact and a lead. |
| Format properly | Clearly separate fields in your spreadsheet. For example, if you include addresses, make sure that there are separate columns for street, city, state, and zip. |
| Include email addresses with names | You have two options to match your data: either by name or by email. Emails are more unique than names, so it’s best practice to keep your contacts and accounts matched by email. |
| Edit the record owners | When you import new data, include an Owner Full Name column to keep items assigned properly. If you don’t include owners, you’re made the owner of everything that’s created during the import. When you update existing data, use record owner IDs to link your records to an owner in Salesforce. |
| Triple-check the spelling | You can edit the spelling after your data is imported, but it’s difficult to find what you’re looking for if a name or company is misspelled. You can also end up with duplicates if you have two different spellings of the same name. |

After you clean up your data in Salesforce and in your spreadsheet, you’re ready to start your import. Export your spreadsheet as a .csv file, then start the data import process in Salesforce.

#### See Also

- [On-Demand Workshop: Importing Your Contacts in Essentials](https://essentials.salesforce.com/workshops/?video=data)
- [Create Custom Fields](https://help.salesforce.com/articleView?id=adding_fields.htm&language=en_US)
- [Delete Multiple Records and Reports](https://help.salesforce.com/articleView?id=admin_massdelete.htm&language=en_US)