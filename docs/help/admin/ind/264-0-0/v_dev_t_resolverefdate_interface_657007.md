---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 183281e4f23574d8448290888aef0b58b8093c47dafb08e61808c327ede6ef10
title: ResolveRefDate Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_resolverefdate_interface_657007.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_resolverefdate_interface_657007.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de1df1e88829189ad3c0a76204274976b961af8ced9169b7773c0d82ef9016ab
description: Fetches the reference date at runtime with respect to a specified order, opportunity, quote, or line item. The reference date determines the correct version of products to be referenced from the cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ResolveRefDate Interface

Fetches the reference date at runtime with respect to a specified order, opportunity, quote, or line item. The reference date determines the correct version of products to be referenced from the cart.

## Namespace

vlocity\_cmt

## Signature

Loosely typed

```
public Boolean invokeMethod(String methodName, Map < String, Object > input, Map < String, Object > output, Map < String, Object > options)
```

## Default Implementation

DefaultResolveRefDateImplementation Class

## Other Implementations

None

## Usage

When Versioning is enabled, every order, opportunity, quote and line item is assigned a reference date. This reference date determines the correct version of products to be referenced from the cart.

For example, when a certain order is loaded, the selectables for that order must have the correct version as per the reference date of the order. Similarly, when a bundled product is added to a cart, all child items of that product must have the correct reference date with respect to the reference date of the root item.

The DefaultResolveReferenceDateImplementation class returns the reference date for a given order ID, opportunity ID, quote ID, or line item ID. It can also process multiple Order IDs, Opportunity IDs, or Quote IDs by passing the set of IDs in the input parameters.

It is trigged in versioned orgs when any of the cart APIs fetches products at run time.

By default, it uses the references dates as explained in Versioning Reference Dates. You can create a custom implementation to determine the reference date.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note The ResolveRefDate Interface is used regardless of whether the EPC Versioning feature is enabled in an org. In both versioning and non-versioning orgs, the reference date is used to validate the effectiveness of products in line items while generating the hierarchy.

## Methods

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d235481e96">
              <p style="margin-bottom:0;">Method</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d235481e102">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d235481e96 ">
              <p style="margin-bottom:0;">

              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d235481e102 ">
              <p style="margin-bottom:0;">Returns the reference date for the specified cart ID or line item
                ID.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example Implementation

This sample implementation shows how the tetReferenceDate method is used to get the reference date for a specified object.

```
global class SampleResolveRefDateImpl implements vlocity_cmt.VlocityOpenInterface{
    public Boolean invokeMethod(String methodName,
                            Map<String, Object> input,
                            Map<String, Object> output,
                            Map<String, Object> options)
    {
        if(methodName == 'getReferenceDate')
        {
            getReferenceDate(input,output,options);
            return true;
        }
        if(methodName == 'getBulkReferenceDates')
        {
            getBulkReferenceDates(input,output,options);
            return true;
        }
        return false;
    }
 
    private void getReferenceDate(Map<String, Object> input,
                            Map<String, Object> output,
                            Map<String, Object> options)
    {
        Id parentItemId  = Id.valueOf(String.valueOf(input.get('parentItemId')));
        Id parentXliId  = Id.valueOf(String.valueOf(input.get('parentXliId')));
        SobjectType parentSobjectType = (SobjectType)input.get('parentSObjectType');
         
        //write your own logic to fetch reference date
        output.put('referenceDate', referenceDate);
    }

    private void getBulkReferenceDates(Map<String, Object> input,
                            Map<String, Object> output,
                            Map<String, Object> options)
    {
        Set<Id> parentItemIds = (Set<Id>)input.get('parentItemIds');
        SobjectType parentSobjectType = (SobjectType)input.get('parentSObjectType');
        
        //write your own logic to fetch reference date
        output.put('referenceDate', referenceDate);
    }
}
```