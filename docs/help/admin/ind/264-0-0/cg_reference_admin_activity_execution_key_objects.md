---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e45eb11b3c37f865a7cbdece9c01cbbcfe49ff0adaca75d0d51983c25f5980ac
title: Activity Execution Key Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_activity_execution_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_activity_execution_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a413ffdcaa0fad24a0c4aa402ee341090b6e8e474527c2a602a8a82e51408f76
description: Familiarize yourself with the available objects for enabling activity execution during retail visits.
products:
  - Consumer Goods
release: "264"
---
# Activity Execution Key Objects

Familiarize yourself with the available objects for enabling activity execution during retail visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The image shows the objects that you use for activity execution.

![Objects under Activity Execution](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_activityexecution_keyobjects.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78533e74">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78533e77">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78533e80">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e74 ">Activity</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e77 ">cgcloud__Job_Definition_List__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e80 ">List of questions and surveys to answer during a visit.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e74 ">Account</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e77 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e80 ">Information on customers with whom you conduct business. An account can
              be a retailer, distributor, wholesaler, or consumer.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e74 ">Data Type Option</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e77 ">cgcloud__Data_Type_Option__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e80 ">Holds the picklist item of a flexible data type.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e74 ">Job Definition Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e77 ">cgcloud__Job_Definition_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e80 ">
              <p>The information that you gather for a store or products,
                and configure as job definition templates or jobs. Jobs can be a question— to gather
                store-related information, such as:</p>
              <ul>
                <li>Does the store have advertising materials?</li>
                <li>How many shelves are available at a store?</li>
              </ul>
              <p>Or, jobs can be a survey question— to gather product-related information, such as:</p>
              <ul>
                <li>Has the store properly placed the products on shelves?</li>
                <li>Does the store offer the product at a promotional price?</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e74 ">Job List</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e77 ">cgcloud__Job_List__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e80 ">Associates an activity with a visit template for a particular customer. You
              create job lists mainly for event-driven activities and add the lists to the
              visits.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e74 ">POS</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e77 ">cgcloud__POS__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e80 ">Location (other than primary shelf) within the retail store where users place
              products for promotion or to increase sales. For example: shelf, sales counter, freezer, or
              vending machine.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e74 ">Product</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e77 ">Product2</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e80 ">Product details and related information, such as product parts, product
              conditions, unit of measure, product managers, and warehouses.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e74 ">Promotion</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e77 ">Advanced Promotion</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e80 ">Agreements between a manufacturer and a customer to increase
              revenue and market share by using temporary price reductions or in-store displays.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e74 ">Question</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e77 ">cgcloud__Job_DL_Job_Definition_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e80 ">
              <p>Helps you gather store-related information, such as:</p>
              <ul>
                <li>Does the store include advertising materials?</li>
                <li>How many shelves are available at a store?</li>
              </ul>
              <p>You can create questions for point-of-sale (POS) or stores. Questions can apply to a
                store and all points-of-sale of the store, or to a POS type. For an ongoing promotion,
                questions can help to record temporary observations and ensure success for the
                promotion.</p>
              <p style="margin-bottom:0;">You can use the data from the answers to build a base for customer
                segmentation processes.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e74 ">User</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e77 ">User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e80 ">Specific business roles for a sales org. Users conduct retail activities
              based on the defined role (for example: sales rep or supervisor).</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e74 ">Visit</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e77 ">Visit</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e80 ">Information on tasks or operations a field rep carries out during a store
              visit. A visit can be a standard scheduled visit or an ad-hoc visit. You plan ad-hoc visits
              for inventory issues, or to promote or upsell a product.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e74 ">Visit Job</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e77 ">cgcloud__Visit_Job__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e80 ">Responses to questions or survey questions during visit execution.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e74 ">Visit Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e77 ">cgcloud__Visit_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78533e80 ">Template to create customer visit types. For example, sales visit,
              training, delivery visit, or phone call.</td>

          </tr>
        </tbody>
      </table>