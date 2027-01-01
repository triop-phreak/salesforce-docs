---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61a4d1da9fa8aedb8473ed97fd95308088caa4c954bd325322ae512a76930ac2
title: Data Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_flow_data_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_data_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c933f8cb86faf6bd08cc9e6198fefb0650af4692397b7f9ac0959295fa20a1b3
description: Data Manager is the state management and orchestration component for Product Configurator. This component stores product data and uses flow events to propagate the data to other components on the flow screen.
products:
  - Revenue Cloud
release: "264"
---
# Data Manager

Data Manager is the state management and orchestration component for Product Configurator. This component stores product data and uses flow events to propagate the data to other components on the flow screen.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Data Manager Responsibilities

- Maintain the transaction context and configuration state
- Invoke the Configurator API and process responses
- Process Lightning Message Service (LMS) events from UI components
- Provide data to UI and expose reactive properties to child components
- Support saving and loading favorite configurations

## Data Manager API Name

S01\_DataManager

## Data Manager Input Properties

Data Manager accepts data from parent or flow component properties set by users.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.571428571428577%">
          <col style="width:16.589861751152075%">
          <col style="width:15.360983102918588%">
          <col style="width:39.477726574500764%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251984e121"><strong>Property</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251984e125"><strong>Type</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251984e129"><strong>Required</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251984e133"><strong>Description</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e121 ">transactionLineId</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e125 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e129 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e133 ">Root product or transaction line ID</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e121 ">currentTransactionLineId</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e125 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e129 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e133 ">Current line being viewed</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e121 ">transactionId</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e125 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e129 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e133 ">Sales Transaction ID (Quote, Order, and so on)</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e121 ">parentName</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e125 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e129 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e133 ">Name or title of the parent transaction that the configuration pertains
              to.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e121 ">origin</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e125 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e129 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e133 ">Name of the transaction record's parent object. Example: 'Opportunity',
              'Quote', 'Order', 'Asset', and so on. This identifies which Salesforce object type
              launches the configuration. Used for navigation, UI label and so on.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e121 ">addedNodes</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e125 ">Array</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e129 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e133 ">Flow resource that contains a collection of Apex
              ProductConfig__SalesTransactionItem records associated with the parent record
              transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e121 ">isNonBlockingEnabled</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e125 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e129 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e133 ">Turn on non-blocking mode. When turned on, this allows users to continue
              interacting with the UI while API calls are processing in the background. Changes
              are queued and processed asynchronously without blocking the UI. When turned off,
              the UI is locked during API calls.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e121 ">areMessagesFixed</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e125 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e129 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e133 ">Whether messages component has a fixed position. When true, the messages
              component stays fixed at the top of the screen and remains visible while scrolling
              (sticky positioning). When false, the messages component scrolls with the page
              content (relative positioning). Useful for keeping validation errors/warnings always
              visible during configuration</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e121 ">contextId</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e125 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e129 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e133 ">ID of the transaction context specified for Product Configurator</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e121 ">enableARCValidation</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e125 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e129 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e133 ">Indicates whether ARC (Asset Renewal Configuration) validation runs during
              product configuration</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e121 ">transactionLineGroupId</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e125 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e129 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e133 ">
              <p>ID of the group that contains the current transaction line being configured.
                For Quotes, this is the Quote Line Group ID. For Orders, this is the Order Item
                Group ID.</p>
              <p style="margin-bottom:0;">If Ramp Deals for Groups in Quotes and Orders is enabled in your org,
                set this field to configuratorContext.transactionLineGroupId. Attribute changes to
                ramped segments rely on this value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e121 ">explainabilityEnabled</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e125 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e129 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e133 ">When Explainability is enabled, Product Configurator provides detailed
              explanations for why products are hidden, disabled, or recommended. Shows rule
              execution details and business logic reasoning to help users understand
              configuration constraints.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e121 ">userContext</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e125 ">Object</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e129 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e133 ">
              <p>API name of a flow variable that contains user qualification data. This variable
                is of type ProductConfig__UserContext and determines product eligibility based on
                user-specific attributes.</p>
              <p>1. In Flow Builder, create a variable API name, for example, userContextData.</p>
              <p>2. Use an Assignment or Get Records element to populate the variable, and set
                fields such as role, region, accountType, and so on. For example,
                {!userContextData.role} = {!$User.UserRole.Name}</p>
              <p>3. In Data Manager, for User Context, select {!userContextData}. The Configurator
                API uses this data to evaluate qualification rules and filter which products are
                available. For example, if you have rules like "Show Enterprise Products only to
                Enterprise Sales reps", the API checks the user's role from this context.</p>
              <p style="margin-bottom:0;">Select a user context only if you have product qualification rules that depend on
                user-specific attributes like role, territory, and so on. If all products are
                available to all users, leave this field empty.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e121 ">instantPricing</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e125 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e129 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e133 ">A boolean value that indicates whether instant pricing is turned on by
              default.</td>

          </tr>
        </tbody>
      </table>

## Data Manager Output Properties

Data Manager writes output properties that customers can read. An internal method generates data, and the `FlowAttributeChangeEvent` dispatches the data to the relevant property, as shown in this example.

```
this.dispatchEvent(
   new FlowAttributeChangeEvent(FLOW_REACTIVITY_MESSAGES, messages)
);
```

This table shows what data Data Manager provides to other components. The Data Source column identifies the internal process that generates the data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30.615384615384617%">
          <col style="width:15.384615384615385%">
          <col style="width:20.923076923076923%">
          <col style="width:33.07692307692307%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251984e408"><strong>Property</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251984e412"><strong>Data Type</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251984e416"><strong>Description</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251984e420"><strong>Data Source</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">header</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Object</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Current product header information</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">mergeContexts()</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">messages</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Array</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Validation/error messages</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">API response + rules</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">optionGroups</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Array</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Product component groups (options)</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">mergeContexts()</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">attributeCategories</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Array</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Product attribute categories</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">mergeContexts()</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">summary</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Object</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Configuration summary (merged transaction tree)</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">mergeContexts()</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">navigationRoute</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Array</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Current navigation path, or breadcrumbs</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">buildNavigationInfo()</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">searchInfo</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Array</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Search data for product catalog</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">buildSearchInfo()</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">tabs</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Array</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Available tabs for multi-root bundles</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">buildTabs()</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">currencyCode</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">String</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Currency code for pricing</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">API response</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">transactionRecord</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Object</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Transaction record details</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 "><u>populateTransactionRecord()</u></td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">headerTitle</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">String</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Header title text</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">generateHeaderTitle()</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">isInstantPricingToggleEnabled</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Boolean</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Whether instant pricing toggle is shown</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 "><u>setToggleStates()</u></td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">isInstantPricingEnabled</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Boolean</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Current instant pricing state</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">Toggle/API</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">isProductValidationEnabled</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Boolean</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Current validation state</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">Toggle/API</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">showPrices</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Boolean</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Whether to show prices</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">State logic</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">showSummaryTotalSection</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Boolean</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Whether to show summary total section</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">Insurance override</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">favoriteData</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">
              <p style="margin-bottom:0;">String (JSON)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Configuration data for favorites</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">getFavoriteData()</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">isConfiguratorDisabled</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Boolean</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Whether configurator is disabled</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">UI state</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">isApiInProgress</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Boolean</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Whether API call is in progress</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">API lifecycle</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">isPriceRampEnabled</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Boolean</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Whether price ramps are enabled</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">Context check</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">isGroupRampEnabled</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Boolean</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Whether group ramps are enabled</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">Group calculation</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">salesTransactionItems</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Array</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">All transaction items</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">API response</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">layoutMode</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">String</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Layout mode (standard or compact)</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">Toggle</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">searchResultOptionId</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">String</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Selected search result option ID</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">Search navigation</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">rootProductId</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">String</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Root product ID</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">Catalog data</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">currentGroupName</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">String</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Current group name</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 "><u>getCurrentGroupName()</u></td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">contextMetadata</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Object</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Context metadata for customizable Sales Transaction Item attributes. Contains
              field definitions (labels, data types, picklist values) for custom attributes that
              can be displayed in the UI.</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">Context parsing</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e408 ">eligiblePromotions</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e412 ">Array</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e416 ">Eligible promotions list</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e420 ">Promotion API</td>

          </tr>
        </tbody>
      </table>

## Events Data Manager Listens To

Data Manager listens to Lightning Message Service (LMS) events and wire adapters.

To listen to LMS events, Data Manager subscribes to the message channel and receives LMS events that other components published there. This table shows LMS event actions, their handler methods, and what the actions do.

  
| **Event Action** | **Handler Method** | **What it does** |
| --- | --- | --- |
| valueChange | setState() | Updates configuration state (selections, quantities, attributes) |
| navigate | navigate() | Navigates through bundle hierarchy |
| closePreview | closePreview() | Closes preview window |
| toggleInstantPricing | setInstantPricing() | Toggles instant pricing on/off |
| toggleExplainability | setExplainability() | Toggles explainability on/off |
| toggleRulesValidation | setProductValidation() | Toggles validation on/off |
| updatePrices | updatePrices() | Manually triggers pricing |
| validateProduct | validateProduct() | Manually triggers validation |
| cloneItems | cloneItems() | Clones transaction items |
| toggleCompactLayout | setLayoutModeOnToggle() | Toggles layout mode |
| contextDefinitionChanged | setContextDefinition() | Updates context definition |
| saveFavConfiguration | handleSaveConfiguration() | Saves configuration as favorite |
| loadFavorite | handleLoadFavorite() | Loads favorite configuration |

Wire adapters automatically listen for data changes from the Salesforce Platform, and pass the data changes to Data Manager. This table shows the wire adapter events Data Manager listens to.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:29.92895204262877%">
          <col style="width:8.880994671403196%">
          <col style="width:16.252220248667847%">
          <col style="width:29.04085257548845%">
          <col style="width:15.896980461811722%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251984e1091"><strong>Wire Adapter</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251984e1095"><strong>Source</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251984e1099"><strong>What it listens for</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251984e1103"><strong>Handler Method</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251984e1107"><strong>Purpose</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Wire Adapter" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e1091 "><code>MessageContext</code></td>

            <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e1095 ">lightning/messageService</td>

            <td data-label="What it listens for" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e1099 ">Message context for LMS</td>

            <td data-label="Handler Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e1103 ">
              <p style="margin-bottom:0;">Not applicable (provides context)</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e1107 ">Enables LMS communication</td>

          </tr>
          <tr class="">
            <td data-label="Wire Adapter" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e1091 "><code>getContextServiceDefinition</code></td>

            <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e1095 ">lightning/industriesContextApi</td>

            <td data-label="What it listens for" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e1099 ">Context definition changes</td>

            <td data-label="Handler Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e1103 ">
              <p style="margin-bottom:0;">gotContextDefinition()</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e1107 ">Listens for context definition data</td>

          </tr>
          <tr class="">
            <td data-label="Wire Adapter" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e1091 "><code>getObjectInfos (2nd)</code></td>

            <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e1095 ">lightning/uiObjectInfoApi</td>

            <td data-label="What it listens for" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e1099 ">Transaction item object info</td>

            <td data-label="Handler Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e1103 ">getObjectInfos()</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d251984e1107 ">Listens for transaction item metadata</td>

          </tr>
        </tbody>
      </table>

## Events Data Manager Fires

Data Manager fires custom events, toast events, and flow attribute change events.

This table shows custom events Data Manager fires, including bubbling and composed events.

    
| **Event Name** | **Bubbles** | **Composed** | **When it Fires** | **Purpose** |
| --- | --- | --- | --- | --- |
| loading | Yes | Yes | During initial load | Notify parent of loading state |
| proceed | Yes | Yes | Cancel at root OR close window | Close configurator without saving |
| save | Yes | Yes | Save and exit navigation | Save configuration and exit |
| close\_modal | Yes | Yes | Close preview | Close preview window |
| showConflictToast | Yes | Yes | Non-blocking API conflicts detected | Show conflict warning toast |

This table shows the toast event Data Manager fires.

  
| **Event Name** | **When is it Fired** | **Purpose** |
| --- | --- | --- |
| ShowToastEvent | After loading favorite successfully | Notify user of successful favorite load |

Data Manager dispatches FlowAttributeChange events for all reactive properties on every UI update.