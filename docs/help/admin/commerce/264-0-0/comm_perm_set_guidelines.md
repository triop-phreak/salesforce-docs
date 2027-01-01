---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 046bd75cbff9947e9f4283376c29123c2a7dad3cdbd6af48a645ebaccf50e689
title: Guidelines for Assigning Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_perm_set_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_perm_set_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebd7f83bb8c3f8d90752fc33fc1d664013f869525130785db629da2a8fe13d0a
description: We recommend that you assign permission sets to users that grant them only the required permissions to carry out their jobs.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Guidelines for Assigning Permission Sets

We recommend that you assign permission sets to users that grant them only the required permissions to carry out their jobs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Follow these guidelines when assigning permission sets to users.

- To limit access to top-level functionality, restrict the number of users assigned to Administrator and Commerce Administrator permission sets.
- Users assigned to Commerce Administrator and Administrator require no other permission sets.
- Buyer, Buyer Manager, and Shopper permission sets allow external users to view and purchase products on your storefront. You can set up guest browsing during store configuration so that external users can view and purchase products without registering.
- Follow task-based assignments for your internal users, including Merchandisers and Administrators. Use the permission set descriptions to match users with the personas that meet their required capabilities.

#### See Also

- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)
- [View Permission Set Overviews](https://help.salesforce.com/s/articleView?id=commerce.comm_perm_set_overviews.htm&release=264.0.0&type=5 "The permission set overview page gives detailed information about permission set functionality. From there, view settings such as Object Settings, Flow Access, and System Permissions.")
- [Preconfigured Permission Sets for B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_preconfigured_perm_sets.htm&release=264.0.0&type=5 "Preconfigured permission sets provide B2B users, from customers to admins, with access to required features and functionality. An admin can customize a preconfigured permission set by cloning it and then modifying the individual permissions in the permission set.")
- [Commerce Personas and Permissions](https://help.salesforce.com/s/articleView?id=commerce.comm_personas.htm&release=264.0.0&type=5 "A typical B2B implementation involves several task-based personas, such as commerce administrator, merchandiser, developer, and shopper.")