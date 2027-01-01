---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db76eddd74f173e9bbecda798e87111037c1101d1c6422a303d076374e8adb06
title: Undoing an Import
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/import_undo.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.import_undo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6606d18878be82432072f4fd800cf4e320c407c7f6b0ff3da3757f6f38b7216
description: If you import accounts, contacts, leads, or solutions by mistake, your administrator can delete the items you mistakenly imported.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Undoing an Import

If you import accounts, contacts, leads, or solutions by mistake, your administrator can delete the items you mistakenly imported.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To mass delete data: | Modify All Data |

1. As the administrator, enter Mass Delete Records in the Quick Find box from Setup,
2. Select **Mass Delete Records** to delete the items were mistakenly imported.

The Mass Delete Records tools do not support custom objects. If you import custom objects by mistake in Enterprise, Unlimited, Performance, or Developer Edition, your administrator can use the Data Loader to mass delete the mistakenly imported records.

#### See Also

- [Data Import Wizard](https://help.salesforce.com/s/articleView?id=xcloud.data_import_wizard.htm&release=264.0.0&type=5 "You can use the Data Import Wizard to import accounts, contacts, leads, solutions, campaign members, person accounts, and custom objects. You can import up to 50,000 records at a time.")
- [Salesforce Data Import](https://help.salesforce.com/s/articleView?id=xcloud.importing.htm&release=264.0.0&type=5 "Salesforce offers several ways to import your data. You can import up to 50,000 records into Salesforce.")