---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 311977e3f91484597741a071f941ecebec8b9fd6c7b84330ce63cd005d4cc5e0
title: Default Object CRUD Permissions for B2B Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_crud_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_crud_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17cc631af1b8dd035655f39c0ab69c2fa9cce1aa6f81d9e7f0da8e12b4d96732
description: You can perform Create, Read, Update, and Delete (CRUD) operations on objects in your org depending on your permissions. Users assigned to preconfigured permission sets receive CRUD permissions according to their persona’s required functionality.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Default Object CRUD Permissions for B2B Commerce

You can perform Create, Read, Update, and Delete (CRUD) operations on objects in your org depending on your permissions. Users assigned to preconfigured permission sets receive CRUD permissions according to their persona’s required functionality.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

You can customize permission sets by cloning them and modifying the object settings. However, the CRUD permissions that are editable in a cloned permission set can differ from the permissions granted in the preconfigured permission set. In such cases, this table lists both the default and editable CRUD permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.080892608089258%">
          <col style="width:14.923291492329149%">
          <col style="width:15.062761506276152%">
          <col style="width:15.062761506276152%">
          <col style="width:14.923291492329149%">
          <col style="width:13.947001394700138%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75890e72"><strong>Entity</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75890e76"><strong>Buyer (B2B stores only)</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75890e80"><strong>Buyer Manager (B2B stores only)</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75890e84"><strong>Shopper (D2C stores only)</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75890e88"><strong>Merchandiser</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75890e93"><strong>Commerce Admin</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">Account</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">BackgroundOperation</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">
              <ul>
                <li>Default: —</li>

                <li>Editable: R</li>

              </ul>
            </td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">
              <ul>
                <li>Default: —</li>

                <li>Editable: R</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">BuyerAccount</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">BuyerGroup</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">BuyerGroupPricebook</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">CardPaymentMethod</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">R</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">R</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">CommerceEntitlementPolicy</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">ConsumptionSchedule</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">—</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">Contact</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">RU</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">CRUD</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">RU</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">ContactPointAddress</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">CRUD</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">CRUD</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">CRUD</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">Coupon</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">ElectronicMediaGroup</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">Image</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">—</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">Individual</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">R</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">R</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">Location</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">Order</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">CRUD</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">CRUD</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">R</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">R</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">OrderDeliveryMethod</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">OrderSummary</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">R</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">R</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">PaymentAuthorization</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">R</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">R</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">PaymentGateway</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">PaymentGatewayLog</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">R</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">R</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">PaymentGroup</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">R</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">R</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">PriceAdjustmentSchedule</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">Pricebook2 (Label: Price Books)</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">Product2 (Label: Products)</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">ProductCatalog (Label: Catalogs)</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">ProductCategory (Label: Categories)</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">ProductCategoryProduct</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">Promotion</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">PromotionMarketSegment</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">PromotionQualifier</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">PromotionSegment</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">PromotionTarget</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">PromotionTier</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">UserExternalCredential</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">CRUD</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">
              <ul>
                <li>Default: —</li>

                <li>Editable: CRUD</li>

              </ul>
            </td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">
              <ul>
                <li>Default: —</li>

                <li>Editable: CRUD</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">WebCart (Label: Carts)</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">CRUD</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">CRUD</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">R</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">R</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">WebStore (Label: Stores)</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">RU</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">WebStoreBuyerGroup (Label: Store Buyer Groups)</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">WebStoreCatalog (Label: Store Catalogs)</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">R</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">R</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">R</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">WebStorePricebook (Label: Store Pricebooks)</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">—</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">—</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">—</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e72 ">Wishlist</td>

            <td data-label="Buyer (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e76 ">CRUD</td>

            <td data-label="Buyer Manager (B2B stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e80 ">CRUD</td>

            <td data-label="Shopper (D2C stores only)" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e84 ">CRUD</td>

            <td data-label="Merchandiser" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e88 ">CRUD</td>

            <td data-label="Commerce Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d75890e93 ">CRUD</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [B2B Commerce Permission Sets](https://help.salesforce.com/s/articleView?id=commerce.comm_perm_sets.htm&release=264.0.0&type=5 "Permissions determine the information users can access and the actions they can take when configuring or shopping at a store. Salesforce provides preconfigured permission sets, which define multiple permissions for internal and external users.")
- [Preconfigured Permission Sets for B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_preconfigured_perm_sets.htm&release=264.0.0&type=5 "Preconfigured permission sets provide B2B users, from customers to admins, with access to required features and functionality. An admin can customize a preconfigured permission set by cloning it and then modifying the individual permissions in the permission set.")