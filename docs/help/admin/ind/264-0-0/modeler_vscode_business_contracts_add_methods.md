---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74e83fb3143a3d454e37fafa6609360e127a236515966eae7440c0cd078d6e67
title: Automate Adding of Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_business_contracts_add_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_contracts_add_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaadbe7765c22272e12d4cdf81272736b3a959eda0aa196dae5330a1963af55e
description: The framework calls some methods automatically when the state of BusinessObjects changes.
products:
  - Consumer Goods
release: "264"
---
# Automate Adding of Methods

The framework calls some methods automatically when the state of BusinessObjects changes.

### Required Editions

These methods are automatically created during the creation of a BusinessObject, a ListObject, or a Lookup when you run the `sf modeler workspace add` command.

- CreateAsync: Creates an instance of a given business object.
- LoadAsync: Loads the simple properties of an object from the database.
- ValidateAsync: Validates the consistency of an object before it is saved.
- SaveAsync: Saves an instance or a list of a given object type that’s declared within a process.
- Initialize: Initializes the attributes of a given object.

These methods are stubs, you can reprogram the methods as needed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75518e79">Contract</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75518e82">Automatically created methods</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Contract" class="slds-cell-wrap" style="vertical-align:top;" headers="d75518e79 ">Business Object</td>

          <td data-label="Automatically created methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d75518e82 ">
            <ul>
              <li>afterCreateAsync</li>

              <li>beforeCreateAsync</li>

              <li>afterDoValidateAsync</li>

              <li>beforeDoValidateAsync</li>

              <li>afterInitialize</li>

              <li>beforeInitialize</li>

              <li>afterLoadAsync</li>

              <li>beforeLoadAsync</li>

              <li>afterSaveAsync</li>

              <li>beforeSaveAsync</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Contract" class="slds-cell-wrap" style="vertical-align:top;" headers="d75518e79 ">List Object</td>

          <td data-label="Automatically created methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d75518e82 ">
            <ul>
              <li>afterDoValidateAsync</li>

              <li>beforeDoValidateAsync</li>

              <li>afterLoadAsync</li>

              <li>beforeLoadAsync</li>

              <li>afterSaveAsync</li>

              <li>beforeSaveAsync</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Contract" class="slds-cell-wrap" style="vertical-align:top;" headers="d75518e79 ">Lookup Object</td>

          <td data-label="Automatically created methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d75518e82 ">
            <ul>
              <li>afterLoadAsync</li>

              <li>beforeLoadAsync </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>