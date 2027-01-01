---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34ec3da5a8b3908edbda554627d539918bcc6aab7be34ffe9ee4de74461c8cdd
title: addItemChangedBatchEventListener()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_lo_li_add_item_changed_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_lo_li_add_item_changed_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29c2a5fb6f60e58fe79e4fb2e7d8c1b495ffa60738ee1332cea14e755a66a28a
description: There are two ways to instantiate a lightweight list in your code. The approach you choose depends on whether the lightweight list is a pure lightweight list or if it is combined with a standard list.
products:
  - Consumer Goods
release: "264"
---
# addItemChangedBatchEventListener()

There are two ways to instantiate a lightweight list in your code. The approach you choose depends on whether the lightweight list is a pure lightweight list or if it is combined with a standard list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

**Description**

This function registers an event handler and is used when list item changed events should be returned as a batch. This is performed by suspending and resuming the list to return the stored list of events as a batch. Since there can only be one batch listener associated to a list, upon having more than one batch listener for a list, only the latest batch listener is considered.

**Parameters**

- List object name (host reference) : string
- Item change event name : triggered for batch
- Object : host

**Example**

There are two forms:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32444e91">Form</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32444e94">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Form" class="slds-cell-wrap" style="vertical-align:top;" headers="d32444e91 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>me.addItemChangedBatchEventListener('loCheckInPayment',me.onCheckInItemChanged);</code></pre>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32444e94 ">Here, the parameters are: list object name / host reference and Item change event
              name.</td>

          </tr>
          <tr class="">
            <td data-label="Form" class="slds-cell-wrap" style="vertical-align:top;" headers="d32444e91 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>me.get('loCustomerPOSRelation').addItemChangedBatchEventListener(me.onPOSChanged,me, 'loCustomerPOSRelation')</code></pre>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32444e94 ">Here, the get function of a list object is preceding the
              addItemChangedBatchEventListener function call, with the parameters: Item change event name,
              host and host reference/ list object name.</td>

          </tr>
        </tbody>
      </table>