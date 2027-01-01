---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b30c6d8b6311b268f3bb3e974b042bea506c1a5c76f95d0bb245965bfc78ae28
title: Picklist Value Activation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_picklist_value_activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_picklist_value_activation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe7896b4902c7ee7d6d66a1db73ecd5c07fb872155b79614e0ad83478dade056
description: During a package upgrade, picklist values are not normally installed into your org for existing fields. As a result, you must manually add the following picklist values. However, if any picklist values for an object are installed through the CME package and those picklist values are inactive, you must activate them. Also, for several picklist values, you must remove them and either change the Lookup values to text or leave them blank.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Picklist Value Activation

During a package upgrade, picklist values are not normally installed into your org for existing fields. As a result, you must manually add the following picklist values. However, if any picklist values for an object are installed through the CME package and those picklist values are inactive, you must activate them. Also, for several picklist values, you must remove them and either change the Lookup values to `text` or leave them blank.

Ensure the following picklist values are added, activated, or removed:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d233357e44">
              <p style="margin-bottom:0;">Object Label and API Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d233357e50">
              <p style="margin-bottom:0;">Field Label and Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d233357e56">
              <p style="margin-bottom:0;">Picklist Value to Add</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Context
                Scope</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__ContextScope__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Scope
                Type</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__ScopeType__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p style="margin-bottom:0;">Virtual</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Vlocity OmniScript
                Element</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Element__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Type</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Type__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Radio Group</p>
              <p>Delete Action</p>
              <p>Navigate
                Action</p>
              <p>Batch Action</p>
              <p>Cache Block</p>
              <p>Try Catch
                Block</p>
              <p>Conditional Block</p>
              <p>Custom Lightning Web
                Component</p>
              <p style="margin-bottom:0;">Data Mapper Turbo Action</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Vlocity
                OmniScript</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__OmniScript__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Language</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Language__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p style="margin-bottom:0;">Multi-Language</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Product</p>
              <p style="margin-bottom:0;">
                <code>Product2</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Scope</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Scope__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Account</p>
              <p>Order</p>
              <p>Order Item</p>
              <p>Downstream
                Order Item</p>
              <p style="margin-bottom:0;">Top Order Item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Product</p>
              <p style="margin-bottom:0;">
                <code>Product2</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Product Family</p>
              <p style="margin-bottom:0;">
                <code>Family</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Multiplay</p>
              <p>Mobile</p>
              <p>Landline</p>
              <p>Internet</p>
              <p>TV</p>
              <p>Support</p>
              <p>Internet+TV</p>
              <p>Accessories</p>
              <p style="margin-bottom:0;">Device</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Product</p>
              <p style="margin-bottom:0;">
                <code>Product2</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Lifecycle
                Status</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__LifecycleStatus__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Add</p>
              <ul>
                <li>
                  <p>Released</p>
                </li>

                <li>
                  <p>Amendment Pending</p>
                </li>

              </ul>
              <p>Remove</p>
              <ul>
                <li>
                  <p>Completed</p>
                </li>

                <li>
                  <p>Deployed</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Product</p>
              <p style="margin-bottom:0;">
                <code>Product2</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Type</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Type__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Plan</p>
              <p>Service</p>
              <p>SIM Card</p>
              <p>Add
                On</p>
              <p>Fee</p>
              <p>Top Up</p>
              <p style="margin-bottom:0;">Handset</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Product</p>
              <p style="margin-bottom:0;">
                <code>Product2</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Sub Type</p>
              <p style="margin-bottom:0;">vlocity_cmt__SubType__c</p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Postpaid</p>
              <p style="margin-bottom:0;">Prepaid</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Pricing
                Variable</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__PricingVariable__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Scope</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Scope__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Parent</p>
              <p>Parent Rollup</p>
              <p>Group</p>
              <p>Group
                Rollup</p>
              <p>Master</p>
              <p style="margin-bottom:0;">Master Rollup</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Order Product
                Relationship</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__OrderItemRelationship__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Relationship
                Type</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__RelationshipType__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Replacement</p>
              <p>Reassignment</p>
              <p style="margin-bottom:0;">Movement</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Asset
                Relationship</p>
              <p style="margin-bottom:0;">
                <code>AssetRelationship</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Relationship Type</p>
              <p style="margin-bottom:0;">
                <code>RelationshipType</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Replacement</p>
              <p>Reassignment</p>
              <p>Suspend</p>
              <p>Resume</p>
              <p>Movement</p>
              <p style="margin-bottom:0;">Relies
                On</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Order Product</p>
              <p style="margin-bottom:0;">
                <code>OrderItem</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Sub
                Action</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__SubAction__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Replace</p>
              <p style="margin-bottom:0;">Reassign</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Order Product</p>
              <p style="margin-bottom:0;">
                <code>OrderItem</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Fulfillment
                Status</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__FulfilmentStatus__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p style="margin-bottom:0;">Rejected</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Quote Line Item</p>
              <p style="margin-bottom:0;">
                <code>QuoteLineItem</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Action</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Action__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Suspend</p>
              <p style="margin-bottom:0;">Resume</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Quote Line Item</p>
              <p style="margin-bottom:0;">
                <code>QuoteLineItem</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Sub
                Action</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__SubAction__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Replace</p>
              <p style="margin-bottom:0;">Reassign</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>cachedAPIResponse</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__cachedAPIResponse__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Type</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Type__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>ruleSetCombinationResultItem</p>
              <p>catalogCtxQualificationMap</p>
              <p>groupContext</p>
              <p>basketWrapper</p>
              <p>assetReferenceKey</p>
              <p>pleOfferMap</p>
              <p>basketPricing</p>
              <p>bundleWrapper</p>
              <p>promotionWrapper</p>
              <p>offerItem</p>
              <p>containsItem</p>
              <p>versionInfo</p>
              <p>versionInfoList</p>
              <p>timeSlicesList</p>
              <p>timeSliceInfo</p>
              <p>contextDimensionsResultItem</p>
              <p>contextCombinationsResultItem</p>
              <p>offerItem</p>
              <p>containsItem</p>
              <p>ancestors</p>
              <p>compiledPricingData</p>
              <p>compiledOfferHierarchy</p>
              <p>compiledAdvancedRule</p>
              <p>compiledTemporaryData</p>
              <p> compiledCalculationMatrix</p>
              <p>compiledContextRule</p>
              <p>compiledPromotionData</p>
              <p>compiledJobInfo</p>
              <p style="margin-bottom:0;">dataProfileResultitem</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>CachedAPIChange</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__CachedAPIChange__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>ChangeType</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__ChangeType__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>simpleOffer</p>
              <p>availability</p>
              <p>basket</p>
              <p>promotionWrapper</p>
              <p>Ancestors</p>
              <p style="margin-bottom:0;">ContainsItem</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>CachedAPIChange</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__CachedAPIChange__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>CodeType</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__CodeType__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Data</p>
              <p>Offer</p>
              <p style="margin-bottom:0;">Catalog</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Order
                Pricing</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__OrderPriceAdjustment__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Source</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Source__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p style="margin-bottom:0;">Attribute Based Pricing</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Quote
                Pricing</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__QuotePricingAdjustment__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Source</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Source__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p style="margin-bottom:0;">Attribute Based Pricing</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Opportunity
                Pricing</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__OpportunityPriceAdjustment__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Source</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Source__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p style="margin-bottom:0;">Attribute Based Pricing</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Account
                Pricing</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__AccountPriceAdjustment__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Source</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Source__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p style="margin-bottom:0;">Attribute Based Pricing</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Account
                Hold</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__AccountHold__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Hold Type</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__HoldType__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Customer Initiated</p>
              <p>Company
                Initiated</p>
              <p style="margin-bottom:0;">Fraud</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Asset</p>
              <p style="margin-bottom:0;">
                <code>Asset</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Action</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Action__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Suspend</p>
              <p style="margin-bottom:0;">Resume</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Opportunity
                Product</p>
              <p style="margin-bottom:0;">
                <code>OpportunityLineItem</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Action</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Action__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Suspend</p>
              <p style="margin-bottom:0;">Resume</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Opportunity Product
                Relationship</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__OpportunityLineItemRelationship__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Relationship
                Type</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__RelationshipType__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Replacement</p>
              <p>Movement</p>
              <p style="margin-bottom:0;">Reassignment</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Quote Product
                Relationship</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__QuoteLineItemRelationship__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Relationship
                Type</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__RelationshipType__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p style="margin-bottom:0;">Movement</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Offer Migration
                Plan</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__OfferMigrationPlan__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Product
                Family</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__ProductFamily__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Broadband</p>
              <p>Fixed Line</p>
              <p>TV</p>
              <p>Wireless
                Mobile</p>
              <p>Internet</p>
              <p style="margin-bottom:0;">Multiplay</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Product
                Relationship</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__ProductRelationship__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Relationship
                Type</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__RelationshipType__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p style="margin-bottom:0;">Relies On</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Order</p>
              <p style="margin-bottom:0;">
                <code>Order</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Order
                Status</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__OrderStatus__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Amend Requested</p>
              <p>Canceled</p>
              <p>In
                Progress</p>
              <p>Superseded</p>
              <p>Submitted</p>
              <p>Rejected</p>
              <p>Frozen</p>
              <p>Discarded</p>
              <p style="margin-bottom:0;">Available
                In Pool</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Order</p>
              <p style="margin-bottom:0;">
                <code>Order</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Fulfillment
                Status</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__FulfilmentStatus__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Queued</p>
              <p style="margin-bottom:0;">Rejected</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Order</p>
              <p style="margin-bottom:0;">
                <code>Order</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Order Type</p>
              <p style="margin-bottom:0;">
                <code>Type</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Sales</p>
              <p>Suspend Lost or Stolen SIM</p>
              <p>Resume Lost or
                Stolen SIM</p>
              <p>Replace SIM</p>
              <p style="margin-bottom:0;">Change Number</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__OrchestrationScenario_c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Action</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Action_c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>NoChange</p>
              <p>Suspend</p>
              <p style="margin-bottom:0;">Resume</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Vlocity Object or Object
                Type</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__ObjectClass__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Lifecycle
                Status</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__LifecycleStatus__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Add:</p>
              <ul>
                <li>
                  <p>Released</p>
                </li>

              </ul>
              <p>Remove:</p>
              <ul>
                <li>
                  <p>Completed</p>
                </li>

                <li>
                  <p>Deployed</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Vlocity
                Picklist</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Picklist__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Lifecycle
                Status</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__LifecycleStatus__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Add:</p>
              <ul>
                <li>
                  <p>Released</p>
                </li>

              </ul>
              <p>Remove:</p>
              <ul>
                <li>
                  <p>Completed</p>
                </li>

                <li>
                  <p>Deployed</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Project</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Project__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Status</p>
              <p style="margin-bottom:0;">
                <code>vlocity_cmt__Status__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Add:</p>
              <ul>
                <li>
                  <p>In-Review</p>
                </li>

                <li>
                  <p>In-Test</p>
                </li>

                <li>
                  <p>Released</p>
                </li>

                <li>
                  <p>Canceled</p>
                </li>

              </ul>
              <p>Remove:</p>
              <ul>
                <li>
                  <p>Deployed</p>
                </li>

                <li>
                  <p>Completed</p>
                </li>

                <li>
                  <p>Testing</p>
                </li>

                <li>
                  <p>Approved</p>
                </li>

                <li>
                  <p>Rejected</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Asset</p>
              <p style="margin-bottom:0;">
                <code>Asset</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Status</p>
              <p style="margin-bottom:0;">
                <code>Status</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Shipped</p>
              <p>Installed</p>
              <p>Registered</p>
              <p>Obsolete</p>
              <p>Purchased</p>
              <p style="margin-bottom:0;">Subscribed</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Case</p>
              <p style="margin-bottom:0;">
                <code>Case</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Status</p>
              <p style="margin-bottom:0;">
                <code>Status</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>New</p>
              <p>Closed</p>
              <p>Escalated</p>
              <p>Pending</p>
              <p>On
                Hold</p>
              <p>Approved</p>
              <p>Rejected</p>
              <p style="margin-bottom:0;">Applied</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Quote</p>
              <p style="margin-bottom:0;">
                <code>Quote</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Status</p>
              <p style="margin-bottom:0;">
                <code>Status</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p>Draft</p>
              <p>Needs Review</p>
              <p>In
                Review</p>
              <p>Approved</p>
              <p>Rejected</p>
              <p>Presented</p>
              <p>Accepted</p>
              <p style="margin-bottom:0;">Denied</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Label and API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e44 ">
              <p>Vlocity Attribute</p>
              <p style="margin-bottom:0;">
                <code>Attribute__c</code>
              </p>
            </td>

            <td data-label="Field Label and Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e50 ">
              <p>Value Type</p>
              <p style="margin-bottom:0;">
                <code>ValueType__c</code>
              </p>
            </td>

            <td data-label="Picklist Value to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d233357e56 ">
              <p style="margin-bottom:0;">Lookup</p>
            </td>

          </tr>
        </tbody>
      </table>