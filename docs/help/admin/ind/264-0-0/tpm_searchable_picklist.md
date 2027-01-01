---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 282a5a8d1cd5ffb54c266f2e77968c90ac67091a037e0cfb32660a3cae1dd388
title: Turn On Picklist Search in Promotion Wizards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_searchable_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_searchable_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a251084347a2ae35de2dba4377a814dc346f63495a4916cbf13efdc6386a028
description: Find values quickly in promotion wizards by enabling picklist search. Search is off by default, but you can turn it on for specific picklists, including standard fields and custom attributes.
products:
  - Consumer Goods
release: "264"
---
# Turn On Picklist Search in Promotion Wizards

Find values quickly in promotion wizards by enabling picklist search. Search is off by default, but you can turn it on for specific picklists, including standard fields and custom attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Consumer Goods Cloud Trade Promotion Management</td></tr></tbody></table>

Searchable picklist configuration applies across promotion wizards, including New Promotion, Copy Promotion, Derive Promotion, Edit Promotion, and custom wizards, for both core fields and custom attributes.

Keep these considerations in mind when configuring search:

- Search applies only to picklist fields, both single-select and multiselect. It doesn't apply to non-picklist fields, such as Duration.
- Search filters options already loaded in the wizard. It doesn't query the server for additional records.
- Search configuration applies only to promotion wizards and doesn't affect other pages, such as Manage Products.
- If you set searchable to `false`, the field remains a standard picklist.

1. From the App Launcher, find and select **Metadata Wizard Configurations**.
2. Open the record that you want to edit, such as New Promotion or Copy Promotion.
3. Find the picklist field, for example Promotion Template, Account, Brand, or Tactic Template.
4. Set `searchable` to true in that picklist definition.
5. Optionally set a custom placeholder text for the empty field.
    
    **Example:**
    
    ```json
    {
          "type": "Picklist",
          "label": "Promotion Template",
          "searchable": true,
          "placeholder": "Search promotion templates"
          }
    ```
6. Save the configuration.
7. Open the wizard and confirm that the picklist shows a search control and filters as you type.

After you turn on search, select the picklist and type to narrow the list. The search isn’t case-sensitive and finds text anywhere in the option name. The search control highlights matched text. Both single-select and multi-select picklists support search.