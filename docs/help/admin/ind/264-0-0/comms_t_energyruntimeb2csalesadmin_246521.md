---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2728cb4ef2e55fca13ab829f98a094adb436e94e834bf2a72d79c1ce53f8319b
title: EnergyRuntimeB2CSalesAdmin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_energyruntimeb2csalesadmin_246521.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_energyruntimeb2csalesadmin_246521.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9d1a91b0a3caf5cedda25c00acc9ceb7652a6fce0a7224618c37e92da026ab5
description: Enables the Sales Administrator user job functions, such as executing cache jobs for Customer Acquisition Management application.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# EnergyRuntimeB2CSalesAdmin

Enables the Sales Administrator user job functions, such as executing cache jobs for Customer Acquisition Management application.

## Object Level Access

The table lists the recommended level of access for the objects that are part of the EnergyRuntimeB2CSalesAdmin permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249036e40">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249036e46">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">Document</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Tab </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__Catalog__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Tab</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__PicklistValue__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__Picklist__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Tab</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__Premises__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Tab</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__ServicePoint__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Tab</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__VlocityAttachment__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__VlocityScheduledJob__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Tab</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">vlocity_cmt__InterfaceImplementation__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Tab</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">Calculation Procedure </p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Tab</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">Calculation Matrix</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Tab</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">Product2</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">Price Book</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">Price List</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Tab</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">Pricing Plan</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Tab</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">Attribute Category</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Tab</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e40 ">
              <p style="margin-bottom:0;">Object and Object Types</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d249036e46 ">
              <p style="margin-bottom:0;">Read, Create, Update</p>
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
    - vlocity\_cmt\_\_CalculationProcedure\_\_c.Declarative
    - vlocity\_cmt\_\_CalculationMatrix\_\_c.Standard
    - Product2.Product
- System Permissions:
    
    - Lightning Experience Permissions
    - Customize Application
    - Author Apex
    - View Setup and Configuration
    - API Enabled
    - Access Experience Management
    - Create and Set Up Experiences
    - Manage Custom Permissions
    - Modify Metadata Through Metadata API Functions
    - View Roles and Role Hierarchy
- Apex Class Permissions Required at the Profile level:
    
    - vlocity\_cmt\_\_APIUserCustomLabelsV1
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
- System Permissions Required at Profile Level: View All Data
- Sharing Rules: Vlocity Scheduled Job Sharing Rules -- Read/Write