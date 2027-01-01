---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3221c51bdbb7f97c54ac2ca40c2f60b8b79bf21e66fb8016b8942c6a218f260b
title: What’s Imported for Campaign Members?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/for_campaign_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.for_campaign_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ad4786b6b083c5f665fa93394cc2af26d2837784e2dbdf39ba61616191c5c7c
description: You can use the Data Import Wizard to update the statuses of campaign members.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# What’s Imported for Campaign Members?

You can use the Data Import Wizard to update the statuses of campaign members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

You can also import campaign members. For each contact, lead, or person account in your import file, the Data Import Wizard:

- Imports the record
- Associates the record with the specified campaign, making the contact, lead, or person account a campaign member
- Inserts a Member Status value for the campaign member

If your import file has duplicate records, the Data Import Wizard doesn’t merge them. If an imported record matches an existing record, the Data Import Wizard doesn’t merge the duplicate data into one record.

## Matching by External ID

An external ID is a custom field that has the External ID attribute, meaning that it contains unique record identifiers from a system outside of Salesforce. When you select this option, the Data Import Wizard detects existing records in Salesforce with external IDs that match those values in the import file.

- This operation isn’t case-sensitive. For example, “ABC” is matched with “abc”. However, if the external ID field also has the case-sensitive Unique attribute, matching by external ID does not consider uppercase and lowercase letters identical.
- External IDs can be of type text, number, email, or auto-number. If the external ID type is auto-number, it isn’t available for matching, but you can use it to look up the parent record if it contains the external ID.
- Standardize External ID values before performing the import to prevent unintended matches.
- Multiple records with the same External ID within a file aren’t uploaded.
- Multiple external ID fields can find matching records in Salesforce when you use the Data Import Wizard.
- Only unique External ID fields are available to match by.

#### See Also

- [Data Import Wizard](https://help.salesforce.com/s/articleView?id=xcloud.data_import_wizard.htm&release=264.0.0&type=5 "You can use the Data Import Wizard to import accounts, contacts, leads, solutions, campaign members, person accounts, and custom objects. You can import up to 50,000 records at a time.")