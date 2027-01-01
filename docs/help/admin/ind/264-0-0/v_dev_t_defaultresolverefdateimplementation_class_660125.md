---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f223ddd8459220417c1b4423dd3930b44cf04650405771fa283d1b3fe9abe5f
title: DefaultResolveRefDateImplementation Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultresolverefdateimplementation_class_660125.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultresolverefdateimplementation_class_660125.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db4769457b2baca21633706530cb954157954b1631388275fefdfd2bccc3f12d
description: Fetches the reference date at runtime with respect to a specified order, opportunity, quote, or line item. The reference date determines the correct version of products to be referenced from the cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultResolveRefDateImplementation Class

Fetches the reference date at runtime with respect to a specified order, opportunity, quote, or line item. The reference date determines the correct version of products to be referenced from the cart.

## Namespace

vlocity\_cmt

## Interface

ResolveRefDate Interface

## Related Implementations

None

## Usage

When Versioning is enabled, every order, opportunity, quote and line item is assigned a reference date. This reference date determines the correct version of products to be referenced from the cart.

For example, when a certain order is loaded, the selectables for that order must have the correct version as per the reference date of the order. Similarly, when a bundled product is added to a cart, all child items of that product must have the correct reference date with respect to the reference date of the root item.

The DefaultResolveReferenceDateImplementation class returns the reference date for a given order ID, opportunity ID, quote ID or line item ID. It can also process multiple Order IDs, Opportunity IDs, or Quote IDs by passing the set of IDs in the input parameters.

It is trigged in versioned orgs when any of the cart APIs fetches products at run time.

## Methods

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151514e76">
              <p style="margin-bottom:0;">Method</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151514e82">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d151514e76 ">
              <p style="margin-bottom:0;">

              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d151514e82 ">
              <p style="margin-bottom:0;">Returns the reference date for the specified cart ID or line item
                ID.</p>
            </td>

          </tr>
        </tbody>
      </table>