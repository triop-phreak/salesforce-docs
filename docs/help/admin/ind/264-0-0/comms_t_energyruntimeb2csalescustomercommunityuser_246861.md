---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e004e9a81f8d5ecc5b56e65a2fb213c26262d6864c94d97a54add94c3fe1bc7
title: EnergyRuntimeB2CSalesCustomerCommunityUser
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_energyruntimeb2csalescustomercommunityuser_246861.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_energyruntimeb2csalescustomercommunityuser_246861.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e5c427fb4303ae840d10a387fcf96f5327e96e1b8fb9b88ef56f553e93d770a
description: Enables the Digital Experience Customer job functions for the Customer Acquisition Management application.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# EnergyRuntimeB2CSalesCustomerCommunityUser

Enables the Digital Experience Customer job functions for the Customer Acquisition Management application.

## Object Level Access

The table lists the recommended level of access for the objects that are part of the EnergyRuntimeB2CSalesCustomerCommunityUser permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105455e40">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105455e46">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e40 ">
              <p style="margin-bottom:0;">Object</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e40 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e40 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e40 ">
              <p style="margin-bottom:0;">Document</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__Catalog__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__PicklistValue__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__Picklist__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__Premises__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__ServicePoint__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__VlocityAttachment__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d105455e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
        </tbody>
      </table>

## Other Access

In addition to object-level access, users require access to these components:

- Apex Pages:
    
    - vlocity\_cmt\_\_CustomLabelTranslation
    - vlocity\_cmt\_\_SessionPage
    - vlocity\_cmt\_\_UserCustomLabels
    - vlocity\_cmt\_\_picklistTranslationPage
- Record Type:
    
    - Account.vlocity\_cmt\_\_Consumer
    - Account.vlocity\_cmt\_\_Service
- Apex Class Permissions Required at the Profile level:
    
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