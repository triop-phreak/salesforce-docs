---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30319b5d5a2f99c432223c047476671bf7bb20c68c231176b3a5bfa2b50f2434
title: EnergyRuntimeB2CSalesAgent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_energyruntimeb2csalesagent__246402.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_energyruntimeb2csalesagent__246402.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0c9c616f6fa390f18d0d0dcb7cc46d29544c5dbaeb8e7524e0b15993ee71706
description: Enables the sales agent user job functions for the Customer Acquisition Management application.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# EnergyRuntimeB2CSalesAgent

Enables the sales agent user job functions for the Customer Acquisition Management application.

## Object Level Access

The table lists the recommended level of access for the objects that are part of the EnergyRuntimeB2CSalesAgent permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156014e40">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156014e46">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e40 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e46 ">
              <p style="margin-bottom:0;">Read, Create, Update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e40 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e46 ">
              <p style="margin-bottom:0;">Read, Create, Update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e40 ">
              <p style="margin-bottom:0;">Document</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__Catalog__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__PicklistValue__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__Picklist__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__Premises__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e46 ">
              <p style="margin-bottom:0;">Read, Create, Update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__ServicePoint__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e46 ">
              <p style="margin-bottom:0;">Read, Create, Update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__VlocityAttachment__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e40 ">
              <p style="margin-bottom:0;">Order</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d156014e46 ">
              <p style="margin-bottom:0;">Read, Create, Update</p>
            </td>

          </tr>
        </tbody>
      </table>

## Other Access

In addition to object-level access, the following component access is required:

- Apex Pages:
    
    - vlocity\_cmt\_\_CustomLabelTranslation
    - vlocity\_cmt\_\_SessionPage
    - vlocity\_cmt\_\_UserCustomLabels
    - vlocity\_cmt\_\_picklistTranslationPage
- Record Type:
    
    - Account.vlocity\_cmt\_\_Consumer
    - Account.vlocity\_cmt\_\_Service
- System Permissions: Lightning Experience User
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