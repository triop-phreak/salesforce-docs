---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13cfbc5d49bf0a147ceb87ef6d017b192aba5bff45d8e9365965abbb847332ad
title: Configure Order Revision Grid for Media Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_configure_order_rev_grid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_configure_order_rev_grid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38edc56a90e546e71085e93673ec1ecc4f38c4e8181ba9126ef9f4dd75607ae2
description: Customize the order revision grid to enable users to update media plan quote line items even after an order is created. Control the fields and actions on the grid by setting specific fields to be editable or read-only, and manage access to custom actions to meet flexible business requirements.
products:
  - Media
release: "264"
---
# Configure Order Revision Grid for Media Plans

Customize the order revision grid to enable users to update media plan quote line items even after an order is created. Control the fields and actions on the grid by setting specific fields to be editable or read-only, and manage access to custom actions to meet flexible business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

- **[Learn About Configuring Order Revision Grid for Media Plans](https://help.salesforce.com/s/articleView?id=ind.media_asm_configure_order_rev_grid_learn.htm&release=264.0.0&type=5)**  
    A decision matrix table, which determines read-only fields and actions based on input parameters, determines the nature of fields and actions on the order revision grid. The items on the grid are displayed based on the data added to ‌the decision matrix. Available custom actions on the grid are accessible to ‌users by default.
- **[Get Flexcard Attribute Values for Updating Decision Matrix](https://help.salesforce.com/s/articleView?id=ind.media_asm_configure_order_rev_grid_obt_flexcard_attr.htm&release=264.0.0&type=5)**  
    To update the decision matrix to configure the grid, obtain the required attribute values from the Flexcard relevant to the media type.
- **[Update Decision Matrix](https://help.salesforce.com/s/articleView?id=ind.media_asm_configure_order_rev_grid_update_decision_matrix.htm&release=264.0.0&type=5)**  
    Update the decision matrix to align input values with the order grid rows.
- **[Update Attribute Order in Flexcards](https://help.salesforce.com/s/articleView?id=ind.media_asm_configure_order_rev_grid_update_fc_attr_order.htm&release=264.0.0&type=5)**  
    The Flexcards for the media types use mediaType and osname as information for the sfiAdsDataGrid part of the Flexcard's pagination grid, which customizes the appearance and behavior of the order grid. Make sure that the mediaType attribute is placed at the end or after the osname attribute in the list of attributes in the Flexcard properties.
- **[Update Integration Procedure](https://help.salesforce.com/s/articleView?id=ind.media_asm_configure_order_rev_grid_update_int_procedure.htm&release=264.0.0&type=5)**  
    To reflect the changes that you made to the decision matrix, update the sfiAds\_FetchMediaPlanGridConfiguration integration procedure with the details that you added to the decision matrix.