---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8688fc5bc2787ffcfb0ce0df2991453dd058f82cdc376077054d08b9cf10168
title: What Is Imported for Business Accounts and Contacts?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/for_accounts_and_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.for_accounts_and_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 084995a533afeab7634b6bcd6684e9afdde8fe4c74698b59981687c27c388121
description: The Data Import Wizard allows you to match records in multiple ways to prevent duplicates. You can match contacts by Salesforce ID, name, email, or external ID. You can match business accounts by Salesforce ID, external ID, or by name and site. Matching by Salesforce ID is inclusive of both contacts and business accounts. If you match one by Salesforce ID, the other is also matched by Salesforce ID.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# What Is Imported for Business Accounts and Contacts?

The Data Import Wizard allows you to match records in multiple ways to prevent duplicates. You can match contacts by Salesforce ID, name, email, or external ID. You can match business accounts by Salesforce ID, external ID, or by name and site. Matching by Salesforce ID is inclusive of both contacts and business accounts. If you match one by Salesforce ID, the other is also matched by Salesforce ID.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning
            Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>All</strong> Editions, except
              <strong>Database.com</strong>
            </p>
            <p style="margin-bottom:0;">Org import not available in: <strong>Personal</strong>
              Edition, <strong>Database.com</strong></p>
          </td>

        </tr>
      </tbody>
    </table>

## Matching by Name and Site

If you are matching contacts by name and business accounts by name and site (which are the recommended options), the Data Import Wizard creates a business account for each unique business account name and site in the import file. It also creates a separate contact for each contact name listed in the file. The contacts are then associated with the appropriate business accounts.

If the business account or contact exists in the system, and you have read/write access to the record, the wizard adds your import data to the existing data in Salesforce.

## Matching by Salesforce ID

You can also choose to match contacts and business accounts by Salesforce ID. With this option, the Salesforce ID is the criteria for de-duplication. That is, if you are matching by ID and a record in your source file has the same ID as a record in Salesforce, that record is updated in Salesforce. Record IDs are case-sensitive and must match exactly.

## Matching by External ID

An external ID is a custom field that has the External ID attribute, meaning that it contains unique record identifiers from a system outside of Salesforce. When you select this option, the Data Import Wizard detects existing records in Salesforce with external IDs that match those values in the import file.

- This operation isn’t case-sensitive. For example, “ABC” is matched with “abc”. However, if the external ID field also has the case-sensitive Unique attribute, matching by external ID does not consider uppercase and lowercase letters identical.
- External IDs can be of type text, number, email, or auto-number. If the external ID type is auto-number, it isn’t available for matching, but you can use it to look up the parent record if it contains the external ID.
- Standardize External ID values before performing the import to prevent unintended matches.
- Multiple records with the same External ID within a file aren’t uploaded.
- Multiple external ID fields can find matching records in Salesforce when you use the Data Import Wizard.
- Only unique External ID fields are available to match by.

## Overwriting Existing Account Values

The wizard never overwrites your existing business account fields unless you select **Overwrite existing account values**. This option lets you insert or update existing business account fields with new data. However, you cannot use this option to update existing field data with blank values. If you do not select this option, the wizard updates the empty business account fields, but does not touch fields with data.

If you do not have read/write access to an existing business account or contact, the wizards create a new business account or contact owned by you. In addition, the wizards create new business accounts and contacts based on specific fields in your import file.

In Professional, Enterprise, Unlimited, Performance, and Developer Edition orgs, the import wizards can also import new business account and contact notes. The wizards do not import notes that are exact duplicates of existing contact or business account notes.

To import account or contact notes, make the owner field in the imported file the Salesforce ID.

#### See Also

- [Data Import Wizard](https://help.salesforce.com/s/articleView?id=xcloud.data_import_wizard.htm&release=264.0.0&type=5 "You can use the Data Import Wizard to import accounts, contacts, leads, solutions, campaign members, person accounts, and custom objects. You can import up to 50,000 records at a time.")
- [Choosing a Method for Importing Data](https://help.salesforce.com/s/articleView?id=xcloud.import_which_data_import_tool.htm&release=264.0.0&type=5 "Learn about your options for importing data into Salesforce.")
- [Salesforce Data Import](https://help.salesforce.com/s/articleView?id=xcloud.importing.htm&release=264.0.0&type=5 "Salesforce offers several ways to import your data. You can import up to 50,000 records into Salesforce.")