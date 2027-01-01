---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ff8ce5d313f0b53ba45f95d3baf5196609e464b325a991c18a11aa21b1dbb4a
title: Naming Conventions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_business_logic_edit_access_naming_connventions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_logic_edit_access_naming_connventions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0356098835ad8149ccb816b6621066f0b11a599b6150d84ad65cefd37f25269d
description: Asynchronous methods and constants for business objects follow specific naming conventions.
products:
  - Consumer Goods
release: "264"
---
# Naming Conventions

Asynchronous methods and constants for business objects follow specific naming conventions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Asynchronous Method Naming Convention

Add the async suffix to all asynchronous methods so that developers know what kind of returned object to expect from the method. For example, loadAsync, saveAsync, and createAsync.

## Object Constants Naming Convention

The generator provides constants for business objects that you can use in your JavaScript business logic code. The table lists the formats for the constants.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8755e69">Object Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8755e72">Naming Convention for Constant</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8755e69 ">Business Object </td>

            <td data-label="Naming Convention for Constant" class="slds-cell-wrap" style="vertical-align:top;" headers="d8755e72 ">BO_&lt;business_object_name&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8755e69 ">Lookup</td>

            <td data-label="Naming Convention for Constant" class="slds-cell-wrap" style="vertical-align:top;" headers="d8755e72 ">LU_&lt;lookup_name&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8755e69 ">List Object</td>

            <td data-label="Naming Convention for Constant" class="slds-cell-wrap" style="vertical-align:top;" headers="d8755e72 ">
              <p>LO_&lt;list_object_name&gt;</p>
              <p style="margin-bottom:0;">This name also works for the new objects provided
                by the generator.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8755e69 ">List Item </td>

            <td data-label="Naming Convention for Constant" class="slds-cell-wrap" style="vertical-align:top;" headers="d8755e72 "> LI_&lt;list_item_name&gt;</td>

          </tr>
        </tbody>
      </table>

The advantage of using these constants is that if you enter a typo for a constant, then you get an undefined variable error. If you enter a typo for the name of a business object, you don’t get a specific error message.

## Sample Code for BoCustomer.loadAsync

```
var promise = Facade.getObjectAsync(BO_CUSTOMER, jsonQuery).then(
  function (selfJson) {
    if (Utils.isDefined(selfJson)) {
      me.setProperties(selfJson);
      var jsonParams = me.prepareLookupsLoadParams(selfJson);
      return Facade.loadLookupsAsync(jsonParams);
    } 
  }).then( function (lookups) {
     if (Utils.isDefined(lookups)) {  
     me.assignLookups(lookups);
    }
    return BoFactory.loadObjectByParamsAsync(BO_BPAMETA, me.getQueryBy("pKey", me.getBpaMetaPKey()));
  }).then( function (boBpaMeta) {
      me.setBoBpaMeta(boBpaMeta);
    return BoFactory.loadListAsync(LO_BPAADDRESS, me.getQueryBy("referencePKey", me.getPKey()));
  }).then( function (loBpaAddressJson) {
      me.setLoCustomerAddress(loBpaAddressJson);
      me.getLoCustomerAddress().orderBy({"city":"ASC"},{"street":"ASC"});
```