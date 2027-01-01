---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17f34d67cfc3bf01cb51587e02e5b46174fb8a148a2040b01e3b60f0616730fb
title: Sync Constraint Models with Product Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_sync_cml_and_pcm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_sync_cml_and_pcm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dcea534cd4318219bc09f3595cfb9bc5ff7ae4d3fa89bbc82d11a828c9b0591
description: Sync product definition changes from Product Catalog Management (PCM) to the constraint modeling language (CML) for a constraint model, to make sure that the CML reflects the latest product definition.
products:
  - Revenue Cloud
release: "264"
---
# Sync Constraint Models with Product Definitions

Sync product definition changes from Product Catalog Management (PCM) to the constraint modeling language (CML) for a constraint model, to make sure that the CML reflects the latest product definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

In Constraint Builder, use the Sync button to update the product’s CML. Syncing updates data for product components, attributes, and attribute values. This table shows configuration changes in PCM and the result in the constraint model CML when you sync the changes.

 
| Change in Product Catalog Management | Result in Constraint Model CML |
| --- | --- |
| **Product Component Changes** |   |
| Delete a child product from a bundle | Relation and associations for the relation for the child product are removed from the bundle |
| Change product cardinality | Cardinality for the product is changed |
| Set product as required | Cardinality for the product is updated |
| **Attribute Changes** |   |
| Delete a product attribute | Attribute variable is removed |
| Set attribute to inactive | Attribute variable is removed from the attribute domain |
| **Attribute Value Changes** |   |
| Delete attribute value | Attribute value is removed |
| Create attribute value | Attribute value is added to the attribute domain |
| Update default attribute value | If the default value annotation exists in the CML, the default value is updated |
| Set attribute value to inactive | Attribute value is removed from the attribute domain |
| Default attribute value added | Default attribute value is added to the attribute domain. |
| Default attribute value removed | Default attribute is removed from the attribute domain |

These changes in PCM don’t sync to the constraint model CML.

- Constraint, require, or exclude keywords that contain outdated attribute or product usage
- An attribute inside a parent type
- Relations inside a virtual container
- Product component groups
- A product added to or removed from a product class
- Changes to attributes or attribute values defined under a product class
- Product context tags and their values
- Newly added components or attributes