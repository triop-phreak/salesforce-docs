---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d227fcbe9ebb64f197afb2f64257a096c133eb958f8b31fb7ecb5d6d70829dc
title: MultiSiteOrderUtilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_multisiteorderutilities_655264.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_multisiteorderutilities_655264.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcd6be04529f1ef56d14079b9a04e8d5cad54b613dee91dba71d2a632e6c4982
description: Enable multi-site ordering. Using multi-site ordering, one order can include multiple shipping sites.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# MultiSiteOrderUtilities

Enable multi-site ordering. Using multi-site ordering, one order can include multiple shipping sites.

Multisite ordering relies on account hierarchies. The system displays child accounts to which orders can be shipped. There is no limit to adding multiple orders to a single account in a multi-site order. For each site, a new order is created on the child account. You can modify the orders using the **Multi Site Order** button.

Multi-site ordering groups multiple orders across multiple accounts. You cannot add an existing order to a multi-site order. Accounts must be related to one another to create a multi-site order.

**Type**

Strongly typed

**Triggered When**

Clicking the **Multi Site Order** button triggers the MultiSiteOrderUtilities interface.

**Called In**

The MultiSiteOrderUtilities interface is called in MultiSiteOrder.cls.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d305454e86">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d305454e92">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d305454e86 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d305454e92 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">MultiSiteOrder()</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d305454e86 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d305454e92 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">MultiSiteOrder(ApexPages.StandardController controller)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

None. The default behavior is in the class that calls it, MultiSiteOrder.cls. This interface is called but does nothing. You can implement replacement behavior for multi-site orders here.

Multi-site ordering is a series of functions. If any of the functions returns `null`, the default behavior executes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d305454e164">
            <p style="margin-bottom:0;">Function</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d305454e170">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d305454e176">
            <p style="margin-bottom:0;">Return</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d305454e164 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">List&lt;Account&gt; getRelatedAccounts(String acctId);</code></pre>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d305454e170 ">
            <p style="margin-bottom:0;">If <span class="apiname">getRelatedAccounts</span>
              returns null, get the default related Accounts.</p>
          </td>

          <td data-label="Return" class="slds-cell-wrap" style="vertical-align:top;" headers="d305454e176 ">
            <p style="margin-bottom:0;">The list of accounts that are associated with this
              account</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d305454e164 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">List&lt;Order&gt; getRelatedOrders(String orderId);</code></pre>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d305454e170 ">
            <p style="margin-bottom:0;">Get all of the related orders found for this
              order.</p>
          </td>

          <td data-label="Return" class="slds-cell-wrap" style="vertical-align:top;" headers="d305454e176 ">
            <p style="margin-bottom:0;">List of related orders</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d305454e164 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">List&lt;Order&gt; addRelatedOrder(String orderId, String name, String acctId);</code></pre>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d305454e170 ">
            <p style="margin-bottom:0;">Add a new order related to OrderID to the database.
              The order can be a child order or part of a group of orders.</p>
          </td>

          <td data-label="Return" class="slds-cell-wrap" style="vertical-align:top;" headers="d305454e176 ">
            <p style="margin-bottom:0;">The new list of related orders with the new order
              included</p>
          </td>

        </tr>
      </tbody>
    </table>

**Other Implementations**

None

**Input Parameters**

accountId

Type: Id

The account ID, in the function:

```
List<Account> getRelatedAccounts(String acctId);
```

OrderId

Type: Id

The order ID from which to get related orders, in the function:

```
List<Order> getRelatedOrders(String orderId);
```

**Output Parameters**

orderId

Type: Id

The order ID to which to relate the new order, in the function:

```
List<Order> addRelatedOrder(String orderId, String name, String acctId);
```

name

Type: String

The human-friendly name of this order in the function:

```
List<Order> addRelatedOrder(String orderId, String name, String acctId);
```

accountId

Type: Id

The account to which to add the order, in the function:

```
List<Order> addRelatedOrder(String orderId, String name, String acctId);
```

**Sample Implementation**

None