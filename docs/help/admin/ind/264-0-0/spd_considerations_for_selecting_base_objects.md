---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cddbbc0717dbbc0d4eee8424edaf56a17b323097ecc825567c92f50f002be6b
title: Considerations for Selecting Base Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/spd_considerations_for_selecting_base_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.spd_considerations_for_selecting_base_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d653cfba67167a1d1da9d11025911c1164dbe88a27ed32a8b91e2348e50cc198
description: Before you select a base object, we recommend that you review these considerations.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations for Selecting Base Objects

Before you select a base object, we recommend that you review these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions with the Industry Service Excellence licenses</td></tr></tbody></table>

## Considerations for Selecting a Base Object Other than Service Catalog Request

When creating data attributes of type Base for an object other than the Service Catalog Request object, create a lookup relationship between the base object and either the Case or Service Catalog Request object. To establish this relationship, create a base-type data attribute on the base object and select a field that’s a lookup to either Case or Service Catalog Request. If such a field doesn’t exist, create a custom field using the Object Manager. After you’ve selected the field, select the **Derive attribute value at runtime** checkbox and select an appropriate Reference Object.

For example, to create a lookup relationship between Dispute and Case objects, define a data attribute CaseId with these details.

 
| Parameter | Value |
| --- | --- |
| Attribute Type | Base |
| Base Object | Dispute |
| Field Identifier | Case ID |
| Derive attribute value at runtime | TRUE |
| Reference Object | Case |

![selecting a base object other than service catalog request](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/select_base_object_consideration_1.png)

## Considerations for Selecting More than One Base Object

You can define data attributes of type Base for up to two base objects that have a relationship between them. Additionally, one of these base objects must be related to either the Case or Service Catalog Request object.

Here’s an example of a set of base-type data attributes defined for a transaction dispute service process. The attributes are defined across two base objects—Dispute and Dispute Item. The Dispute object is connected to the Case object through the Case Id base attribute, while the Dispute Item object is connected to the Dispute object through the Dispute Id base attribute. When a case is created for the service process request with these attributes, the values for Case Id and Dispute Id attributes are derived automatically from the corresponding reference objects. However, the Account Id attribute’s value must be explicitly passed in the service process definition API payload for creating a case.

      
| Attribute Name | Attribute Type | Data Type | Base Object | Field Identifier | Derive Attribute Value at Runtime | Reference Object |
| --- | --- | --- | --- | --- | --- | --- |
| Description | Base | Text | Dispute | Description | FALSE | — |
| Status | Base | Text | Dispute | Status | FALSE | — |
| Dispute Type | Base | Text | Dispute | Dispute Type | FALSE | — |
| Dispute Subtype | Base | Text | Dispute | Dispute Subtype | FALSE | — |
| Case Id | Base | Lookup | Dispute | Case ID | TRUE | Case |
| Disputed Amount | Base | Currency | Dispute | Disputed Amount | FALSE | — |
| Approved Amount | Base | Currency | Dispute | Approved Amount | FALSE | — |
| Account Id | Base | Lookup | Dispute | Account ID | FALSE | — |
| Dispute Id | Base | Lookup | Dispute Item | Dispute ID | TRUE | Dispute |
| Status | Base | Text | Dispute Item | Status | FALSE | — |
| Transaction Amount | Base | Currency | Dispute Item | Transaction Amount | FALSE | — |
| Transaction Date | Base | Date | Dispute Item | Transaction Date | FALSE | — |