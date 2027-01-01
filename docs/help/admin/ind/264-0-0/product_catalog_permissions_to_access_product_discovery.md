---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4c3cbaf488e2408f86c67f1b547931b7bb77d76fbbbfdbaca27699ec537ac77
title: Assign Product Discovery Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_permissions_to_access_product_discovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_permissions_to_access_product_discovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfb6c7489e73cbb767554e44bc9a5603db271b9e00c39b5d1456089620a1f669
description: To provide users access to Product Discovery data and components, assign the necessary permissions and data access.
products:
  - Revenue Cloud
release: "264"
---
# Assign Product Discovery Permissions

To provide users access to Product Discovery data and components, assign the necessary permissions and data access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

## Permissions for Authenticated Users

Authenticated users means both customers with a portal account, and your internal users who need access to Product Discovery.

For internal Salesforce Lightning Console users, and for customers and partners with Experience Cloud accounts, assign the respective Product Catalog Management permission set. See [Product Catalog Management Permission Set Licenses](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&release=264.0.0&type=5 "Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.").

To provide access to use Guided Product Selection, assign the OmniStudio User permission set in addition to the Product Catalog Management permission set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The permission set is available only after Guided Product Selection is set up. Guided Product Selection is available only to Salesforce Lightning Service Console users.

## Permissions for Guest Users

Guest users are customer portal visitors who don't have an active portal account.

To the guest user profile, provide the necessary administrative permissions, general user permissions, object and field-level permissions, and data access.

- Assign these administrative permissions.
    - Salesforce Pricing: Run time user
    - Context Service Run time user
    - API Enabled
- Assign these general user permissions.
    - Allow access to Product Discovery
    - Grant users access to Industries Interaction Calculation features
    - Run Decision Matrices
    - Run Expression Sets
    - View Product Catalog for Customer Community User
    - View Product Catalog via API for Customer Community User
    - To use Guided Product Selection, select ‘Enables consumers and partners to execute OmniScripts, DRs, Cards through a Community or off platform’
- Assign read access to these standard objects. Then for each of these standard objects, edit field-level security and provide read access to all the fields.
    - Attribute Categories
    - Attribute Category Attributes
    - Attribute Definitions
    - Attribute Picklists
    - Attribute Picklist Excluded Values
    - Attribute Picklist Values
    - Catalogs
    - Categories
    - To use qualification or pricing:
        - Decision Matrices
        - Decision Matrix Columns
        - Decision Matrix Column Ranges
        - Decision Matrix Rows
        - Decision Matrix Versions
        - Expression Sets
        - Expression Set Versions
    - To use pricing, Price Books
    - Products
    - Product Attribute Definitions
    - Product Category Disqualifications
    - Product Category Products
    - Product Category Qualifications
    - Product Classifications
    - Product Classification Attributes
    - Product Component Groups
    - Product Component Group Overrides
    - Product Disqualifications
    - Product Qualifications
    - Product Related Component Overrides
    - Product Relationship Types
    - Product Selling Models
    - Product Specification Record Types
    - Product Specification Type
    - To use ramp deals, Product Ramp Segment
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note The Product Ramp Segment object is available only when you have Revenue Cloud and Ramp Deals enabled.
    - To use usage-based pricing, Unit Of Measure
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note The Unit of Measure object is available only when you have Revenue Cloud and Ramp Deals enabled.