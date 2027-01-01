---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c2e0d55bc035e455db49e818c0e933aafac4286ac71700ee8db9e6375f04f9d
title: DefaultResolveRefDateImplementation:getReferenceDate Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultresolverefdateimplementation_getreferencedate_method_660168.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultresolverefdateimplementation_getreferencedate_method_660168.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d00cc572f6a61399f58ce852b3907359272ef25fa9287a69ac092227e6918ec
description: Fetches the reference date at runtime with respect to a specified order, opportunity, quote, or line item. The reference date determines the correct version of products to be referenced from the cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultResolveRefDateImplementation:getReferenceDate Method

Fetches the reference date at runtime with respect to a specified order, opportunity, quote, or line item. The reference date determines the correct version of products to be referenced from the cart.

## Interface

ResolveRefDate Interface

## Class

DefaultResolveRefDateImplementation Class

## Signature

```
public Boolean invokeMethod(String methodName, Map<String, Object> input, Map<String, Object> output, Map<String, Object> options)
```

## Usage

When Versioning is enabled, every order, opportunity, quote and line item is assigned a reference date. This reference date determines the correct version of products to be referenced from the cart.

For example, when a certain order is loaded, the selectables for that order must have the correct version as per the reference date of the order. Similarly, when a bundled product is added to a cart, all child items of that product must have the correct reference date with respect to the reference date of the root item.

The DefaultResolveReferenceDateImplementation returns the reference date for a given order ID, opportunity ID, quote ID or line item ID. It can also process multiple Order IDs, Opportunity IDs, or Quote IDs by passing the set of IDs in the input parameters.

It is trigged in versioned orgs when any of the cart APIs fetches products at run time.

By default, it uses the references dates as explained in Versioning Reference Dates. You can create a custom implementation to determine the reference date.

## Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74430e84">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74430e89">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74430e94">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e84 ">
              <p style="margin-bottom:0;">input</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e89 ">
              <p style="margin-bottom:0;">Map</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e94 ">
              <p style="margin-bottom:0;">Map &lt;String, Object&gt; of the required input parameters for the method.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e84 ">
              <p style="margin-bottom:0;">output</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e89 ">
              <p style="margin-bottom:0;">Map</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e94 ">
              <p style="margin-bottom:0;">Map &lt;String, Object&gt; to store the result value.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e84 ">
              <p style="margin-bottom:0;">options</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e89 ">
              <p style="margin-bottom:0;">Map</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e94 ">
              <p style="margin-bottom:0;">Map &lt;String, Object&gt; of the optional input parameters for the method.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e84 ">
              <p style="margin-bottom:0;">methodName</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e89 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e94 ">
              <p style="margin-bottom:0;">The name of the method that you want to use. In this case: getReferenceDate</p>
            </td>
          </tr>
        </tbody>
      </table>

## Input Data

The input data could vary depending upon the methodName parameter.

- getReferenceDate — Used for cases where individual IDs are processed for reference date.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74430e189">
                  <p style="margin-bottom:0;">input Data Key</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74430e194">
                  <p style="margin-bottom:0;">Data Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74430e199">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="input Data Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e189 ">
                  <p style="margin-bottom:0;">parentSObjectType</p>
                </td>
                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e194 ">
                  <p style="margin-bottom:0;">SObjectType</p>
                </td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e199 ">
                  <p style="margin-bottom:0;">SObjectType of the cart: Order, Opportunity, or Quote</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="input Data Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e189 ">
                  <p style="margin-bottom:0;">parentItemId</p>
                </td>
                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e194 ">
                  <p style="margin-bottom:0;">ID</p>
                </td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e199 ">
                  <p style="margin-bottom:0;">Id of cart: Order, Opportunity, or Quote</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="input Data Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e189 ">
                  <p style="margin-bottom:0;">parentXliId</p>
                </td>
                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e194 ">
                  <p style="margin-bottom:0;">ID</p>
                </td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e199 ">
                  <p style="margin-bottom:0;">Id of line item: OrderItem, OpportunityLineItem, or QuoteLineItem</p>
                </td>
              </tr>
            </tbody>
          </table>
- getBulkReferenceDates — Used for cases where a set of IDs of the same object are processed.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74430e269">
                  <p style="margin-bottom:0;">input Data Key</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74430e274">
                  <p style="margin-bottom:0;">Data Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74430e279">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="input Data Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e269 ">
                  <p style="margin-bottom:0;">parentItemIds</p>
                </td>
                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e274 ">
                  <p style="margin-bottom:0;">Set&lt;Id&gt;</p>
                </td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e279 ">
                  <p style="margin-bottom:0;">Set of IDs of the carts: Orders, Opportunities, or Quotes</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="input Data Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e269 ">
                  <p style="margin-bottom:0;">parentSObjectType</p>
                </td>
                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e274 ">
                  <p style="margin-bottom:0;">SObjectType</p>
                </td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e279 ">

                </td>
              </tr>
            </tbody>
          </table>

```
{
	"parentItemId": "8016g000008hVAZAA2",
	"parentXliId": "8026g000000UJV7CAO",
	"parentSObjectType": "Order"
}
```

## Output Data

This method returns the reference date for the specified cart ID or line item ID.

Output Data for getReferenceDate

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74430e337">
              <p style="margin-bottom:0;">Output Data Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74430e342">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74430e347">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Data Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e337 ">
              <p style="margin-bottom:0;">referenceDate</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e342 ">
              <p style="margin-bottom:0;">Datetime</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e347 ">
              <p style="margin-bottom:0;">Reference Date of the passed cart ID or line item ID.</p>
            </td>
          </tr>
        </tbody>
      </table>

Output Data for getBulkReferenceDates

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74430e381">
              <p style="margin-bottom:0;">Output Data Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74430e386">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74430e391">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Data Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e381 ">
              <p style="margin-bottom:0;">referenceDate</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e386 ">
              <p style="margin-bottom:0;">Map&lt;Id, Datetime&gt;</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74430e391 ">
              <p style="margin-bottom:0;">Map of cart ID (Order ID, Quote ID, Opportunity ID) to Reference Date of the corresponding cart ID</p>
            </td>
          </tr>
        </tbody>
      </table>

## Example

Here's a sample implementation that uses this method.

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
}global class SampleResolveRefDateImpl implements vlocity_cmt.VlocityOpenInterface {
	public Boolean invokeMethod(String methodName,
		Map < String, Object > input,
		Map < String, Object > output,
		Map < String, Object > options) {
		if (methodName == 'getReferenceDate') {
			getReferenceDate(input, output, options);
			return true;
		}
		return false;
	}

	private void getReferenceDate(Map < String, Object > input,
		Map < String, Object > output,
		Map < String, Object > options) {
		Id parentItemId = Id.valueOf(String.valueOf(input.get('parentItemId')));
		Id parentXliId = Id.valueOf(String.valueOf(input.get('parentXliId')));
		SobjectType parentSobjectType = (SobjectType) input.get('parentSObjectType');

		//write your own logic to fetch reference date
		output.put('referenceDate', referenceDate);
	}
}
```