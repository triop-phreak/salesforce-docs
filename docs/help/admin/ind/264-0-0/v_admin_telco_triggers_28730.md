---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e55aab0493403e36c5094f66cd61e07b7650e9e2149db8f5b1061958eea13276
title: Telco Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_telco_triggers_28730.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_telco_triggers_28730.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae4bcf6ce48b06c8d154a9e20328da3ead9abec4b33e73248242689ee3d1fac7
description: ​Salesforce Industries Communications, Media, and Energy provides a set of Telco triggers.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Telco Triggers

​Salesforce Industries Communications, Media, and Energy provides a set of Telco triggers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d211731e33">
            <p style="margin-bottom:0;">Object</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d211731e39">
            <p style="margin-bottom:0;">Trigger Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d211731e45">
            <p style="margin-bottom:0;">Trigger Handler Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d211731e51">
            <p style="margin-bottom:0;">Result when Trigger is disabled</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">Account</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">TelcoAccount</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">TelcoAccountTriggerHandler.DT</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p style="margin-bottom:0;">Type and RootAccountId__c can be empty.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">Asset</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">TelcoAsset</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">TelcoAssetTriggerHandler.DT</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p style="margin-bottom:0;">Child assets will not be removed.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">Case</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">TelcoCase</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">TelcoCaseTriggerHandler.DT</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p style="margin-bottom:0;">Case.StatementId__c is not forced to be the same as StatementId__c on the
              StatementLineItemId__c.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">InterfaceImplementationDetail__c</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">InterfaceImplementationDetail</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">InterfaceImplDetailTriggerHandler.DT</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p style="margin-bottom:0;">Multiple interface implementations can be active.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">Opportunity</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">TelcoOpportunity</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">TelcoOpptyTriggerHandler.DT</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p style="margin-bottom:0;">Default opportunity price book will not be set.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">OpportunityLineItem</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">TelcoOpportunityLineItem</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">TelcoOpptyItemTriggerHandler.DT</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p>ParentItemId__c and RootItemId__c can be null.</p>
            <p style="margin-bottom:0;">If
              ProvisioningStatus__c is deleted, the effective price can be incorrect in an
              opportunity.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">Order</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">TelcoOrder</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">TelcoOrderTriggerHandler.DT</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p style="margin-bottom:0;">Default order price book will not be set.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">OrderItem</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">TelcoOrderItem</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">TelcoOrderItemTriggerHandler.DT</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p style="margin-bottom:0;">ProvisioningStatus__c will not change to
              <code>changed</code>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">PaymentMethod__c</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">PaymentMethod</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">PaymentMethodTriggerHandler.DT</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p style="margin-bottom:0;">Multiple payment methods can be active.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">Pricebook2</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">TelcoPriceBook</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">TelcoPriceBookTriggerHandler.DT</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p style="margin-bottom:0;">Multiple price books can have IsDefault__c set to True.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">Product</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">TelcoProduct</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">TelcoProductTriggerHandler.DT</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p style="margin-bottom:0;">If cache is enabled for Product, the cache can be outdated.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">ProductChildItem__c</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">ProductChildItem</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">ProductChildItemTriggerHandler.DT</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p style="margin-bottom:0;">Product child items can be self referenced, duplicated, and child products
              can be mapped to different price books.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">ProductRelationship__c</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">TelcoProductRelationship</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">TelcoProductRelationshipTriggerHandler.DT</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p style="margin-bottom:0;">Errors will not appear if a product relationship fails.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">Project</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">TelcoProject</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">ProjectAllowNonOwnerUpdate</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p style="margin-bottom:0;">Enables you to run an approval process on this object using the projects
              functionality.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">Quote</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">TelcoQuote</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">TelcoQuoteTriggerHandler.DT</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p style="margin-bottom:0;">Default quote price book will not be set.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e33 ">
            <p style="margin-bottom:0;">QuoteLineItem</p>
          </td>

          <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e39 ">
            <p style="margin-bottom:0;">TelcoQuoteLineItem</p>
          </td>

          <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e45 ">
            <p style="margin-bottom:0;">TelcoQuoteLineItemTriggerHandler.DT</p>
          </td>

          <td data-label="Result when Trigger is disabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d211731e51 ">
            <p style="margin-bottom:0;">ProvisioningStatus__c will not change to
              <code>changed</code>.
            </p>
          </td>

        </tr>
      </tbody>
    </table>