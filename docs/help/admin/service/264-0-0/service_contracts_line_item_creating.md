---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 090fccce0abaf4ebfc83376fbeffdddf50fd4f8db5f3fe98f411b82f53550659
title: Guidelines for Working with Contract Line Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_contracts_line_item_creating.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_contracts_line_item_creating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed2c5c6dcb4c6ff903c8b73f33ffc4f668f95346d7ab6053870775007dbb27a6
description: Contract line items are products covered by a service contract. Learn how to perform basic actions on contract line items.
products:
  - Service Cloud
release: "264"
---
# Guidelines for Working with Contract Line Items

Contract line items are products covered by a service contract. Learn how to perform basic actions on contract line items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d175875e58">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175875e58 ">To add contract line items to service contracts:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175875e58 ">
            <p>Edit on service contracts </p>
            <p>AND</p>
            <p style="margin-bottom:0;">Create on
              contract line items and Read on products and price books</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175875e58 ">To view contract line items:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175875e58 ">Read on contract line items AND Read on products and price books</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175875e58 ">To edit contract line items:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175875e58 ">Edit on contract line items AND Read on products and price books</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175875e58 ">To delete contract line items:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175875e58 ">Delete on contract line items AND Read on products and price books</td>

        </tr>
      </tbody>
    </table>

Viewing Contract Line Items

To view a contract line item, navigate to the service contract that covers it. The Contract Line Items related list shows all the line items associated with a service contract. Click the contract line item to view its associated entitlements, history, and more.

In the Salesforce app, contract line items can be edited and deleted, but not created.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note You can’t create custom list views for contract line items.

Digital Experience:

To view the Contract line item related list on the Service contract, give Profile access to the Contract line item object to your Experience Cloud Site Members. You can clone the existing standard Experience Cloud Site profile, give the access to the object Contract Line Items, and associate the cloned profile to the Experience Cloud Site. Then your users can access the Contract line item related list in the community.

Profiles:

- Customer Community Plus
- Customer Community Plus Login
- LimitedCustomerPortalMgrStandard
- LimitedCustomerPortalMgrCustom
- CustomerPortalUser
- CustomerPortalManager
- CustomerPortalManagerStandard
- CustomerPortalManagerCustom
- OverageCustomerPortalStandard
- OverageCustomerPortalCustom
- HighVolumePortal

Adding Contract Line Items to a Service Contract

You can add line items to a service contract from the Contract Line Items related list on the service contract’s detail page. In Lightning Experience, you can add or edit multiple line items at once.

1. In the Contract Line Items related list, click **Add Line Item** in Salesforce Classic or **Add Line Items** in Lightning Experience.
2. Select a price book if prompted. If only the standard price book is activated, it’s automatically assigned to the service contract.
3. Select one or more products from the list or search for a product and then click the product name.
4. Enter the attributes for each product. Your admin can customize the fields for your business.
5. Enter the Sales Price for each product. The Sales Price defaults to the List Price specified in the price book assigned to the opportunity. If your user permissions allow it, you can override this value. For example, you want to give a discount.
6. Enter the number of products at this price in the Quantity box.
7. Save your changes. A contract line item is created for each selected product.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip To customize the fields that appear in the mass-create and mass-edit windows in Lightning Experience, update the search page layout for price book entries and the multi-line page layout for contract line items in Setup.

Deleting Contract Line Items

You can delete contract line items from the contract line item’s detail page or the Contract Line Items related list on a service contract.

Deleting a contract line item moves it to the Recycle Bin. Any notes, attachments, or activities associated with the contract line item are also deleted. If you undelete the contract line item, the associated items are undeleted.

Sharing Contract Line Items

You can’t share contract line items. Sharing for contract line items is inherited from service contract sharing. For example, users with Read permission on service contracts inherit Read permission on contract line items.

#### See Also

- [Contract Line Item Fields](https://help.salesforce.com/s/articleView?id=service.service_contracts_line_item_fields.htm&release=264.0.0&type=5 "Contract line items have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.")
- [Entitlements: Terms to Know](https://help.salesforce.com/s/articleView?id=service.entitlements_terms.htm&release=264.0.0&type=5 "Learn useful terms related to entitlement features in Salesforce.")