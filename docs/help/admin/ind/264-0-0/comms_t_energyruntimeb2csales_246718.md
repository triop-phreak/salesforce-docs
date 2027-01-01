---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb239b54e637ef561a39d154bd86baec4e218cd5b9e3ed0e782b28d947666adf
title: EnergyRuntimeB2CSales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_energyruntimeb2csales_246718.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_energyruntimeb2csales_246718.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9965f00e7530a9fd96ed618563d295a71030950bf8d9154423389a46f46222e2
description: Allows the guest user to access the Customer Acquisition Management application and perform operations such as creating orders.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# EnergyRuntimeB2CSales

Allows the guest user to access the Customer Acquisition Management application and perform operations such as creating orders.

## Object Level Access

Recommended level of access for the objects that are part of the EnergyRuntimeB2CSales permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d306407e40">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d306407e46">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e40 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e40 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e40 ">
              <p style="margin-bottom:0;">Document</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__Catalog__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__PicklistValue__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__Picklist__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__Premises__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__ServicePoint__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__VlocityAttachment__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d306407e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
        </tbody>
      </table>

## Other Access

In addition to object-level access, users require access to these components:

- Apex Classes:
    
    - vlocity\_cmt\_\_ActionDisplayController
    - vlocity\_cmt\_\_BusinessProcessController
    - vlocity\_cmt\_\_BusinessProcessDisplayController
    - vlocity\_cmt\_\_ComponentController
    - vlocity\_cmt\_\_DefaultDROmniScriptIntegration
    - vlocity\_cmt\_\_FlexCardController
    - vlocity\_cmt\_\_FlexRuntime
    - vlocity\_cmt\_\_ITrigger
    - vlocity\_cmt\_\_IntegrationProcedureService
    - vlocity\_cmt\_\_LWCCardController
    - vlocity\_cmt\_\_LWCDatasource
    - vlocity\_cmt\_\_LWCDesignerController
    - vlocity\_cmt\_\_NewportUtilities
    - vlocity\_cmt\_\_PlatformObjectMappings
- Apex Pages:
    
    - vlocity\_cmt\_\_CustomLabelTranslation
    - vlocity\_cmt\_\_SessionPage
    - vlocity\_cmt\_\_UserCustomLabels
    - vlocity\_cmt\_\_picklistTranslationPage
- Record Type:
    
    - Account.vlocity\_cmt\_\_Consumer
    - Account.vlocity\_cmt\_\_Service