---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5fea9eeea4501fd642a8c26442b7dc235e76fdc4090141dadfe115d8b383d9d
title: What Is Imported for Person Accounts?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/importing_what_person_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.importing_what_person_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 936931c91f51ccc95608ce84bf2c119f7773c4375b3772762d669b15345bd1c8
description: "The Data Import Wizard prevents creating duplicate person accounts by matching records according to one of the following fields: Account Name, Salesforce ID, Email, or an external ID field. In your import file, include a column for the field that you’re using for record matching."
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# What Is Imported for Person Accounts?

The Data Import Wizard prevents creating duplicate person accounts by matching records according to one of the following fields: Account Name, Salesforce ID, Email, or an external ID field. In your import file, include a column for the field that you’re using for record matching.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Data Import Wizard available in both Salesforce Classic and Lightning
            Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Data Import Wizard available in <strong>All</strong> Editions except Database.com</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Person accounts available in: both Salesforce Classic and Lightning
              Experience</p>
            <p style="margin-bottom:0;">Person accounts available in <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Your administrator could have renamed “person account” to another term. If so, the Data Import Wizard refers to the new name.

## Matching by Name

When you select this option, the Data Import Wizard detects existing records in Salesforce that have the same name. This type of matching is case-sensitive. If necessary, scan and standardize your record names before performing the import to prevent unintended matches.

## Matching by Salesforce ID

A Salesforce ID is a system-generated, case-sensitive string of 15 or 18 letters and numbers that uniquely identifies each Salesforce record. When you select this option, the Data Import Wizard detects existing records in Salesforce that have the same Salesforce ID. You can obtain Salesforce IDs by running reports that include the ID field of the record.

## Matching by Email

This option matches records in your import file with existing records in Salesforce according to the exact value in the Email field.

## Matching by External ID

An external ID is a custom field that has the External ID attribute, meaning that it contains unique record identifiers from a system outside of Salesforce. When you select this option, the Data Import Wizard detects existing records in Salesforce with external IDs that match those values in the import file.

- This operation isn’t case-sensitive. For example, “ABC” is matched with “abc”. However, if the external ID field also has the case-sensitive Unique attribute, matching by external ID does not consider uppercase and lowercase letters identical.
- External IDs can be of type text, number, email, or auto-number. If the external ID type is auto-number, it isn’t available for matching, but you can use it to look up the parent record if it contains the external ID.
- Standardize External ID values before performing the import to prevent unintended matches.
- Multiple records with the same External ID within a file aren’t uploaded.
- Multiple external ID fields can find matching records in Salesforce when you use the Data Import Wizard.
- Only unique External ID fields are available to match by.

## Ignoring or Updating Matching Records

When the Data Import Wizard detects existing records in Salesforce that match according to your chosen field, you can choose one of these actions.

- **Add new records**—If records in your file are new and don’t match existing records, insert them into Salesforce. Ignore records in your file that match existing records, and do nothing to the existing records.
- **Update existing records**—If records in your file match existing records, update the existing records. Ignore records in your file that don’t match existing records, and don’t insert them as new records.
- **Add new and update existing records**—If records in your file are new and don’t match existing records, insert them into Salesforce. If records in your file match existing records, update the existing records.