---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d34029c35bf815a13f4f8b8c99d876d5f00ea7d71347d46ef84972d2f070f9b0
title: Collections and Recovery Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 336b5127470940e5eb7b4b15c3268e5c3ddfeff5c7951c749b9c3f9d137adc11
description: The Collections data model includes Collection Plan and related objects that facilitate the record creation for collection activities.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Collections and Recovery Data Model

The Collections data model includes Collection Plan and related objects that facilitate the record creation for collection activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

Banks or financial institutions can configure their systems to insert ‌collection-related details into the Collection Plan and related object records. They can easily import large volumes of Collections data from CSV files into Collection Plan and related objects. They can also automate Collections data import processes, ensuring data consistency and integrity by using the Composite Graph API. Using a single Composite Graph API request, they can create collection plans, collection plan items, contacts, and other related object records in one go.

- Collection Plan: Stores the details about the outstanding amounts linked to financial accounts, billing accounts, contacts, or accounts associated with individuals or an organization.
- Collection Plan Item: Represents an instance of a collection plan. Stores the delinquency details for an invoice or a financial account statement.
- Collection Plan Reason: Stores the reason for initiating the collection process, including non-payment of bills, bankruptcy, outstanding invoices, and deceased account holders.

Here’s the Collections data model.

![Collections Data Model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-collections-264-0-0-production-enus/c873fa26-14f1-4013-9662-5777288f330f/collections/images/collections_data_model_help_docs.png)

#### See Also

- [_Salesforce Developer Documentation_: Collections and Recovery Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/collections_standard_objects.htm)