---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48f5687c164337e9f82852c0d4dee2c1bdc8b7fa8c267fcc976e6ecda5a1967d
title: getGroupMembers Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_getgroupmembers_method_215536.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_getgroupmembers_method_215536.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ab12440e66ef128063f01f0a9ddc450e39e3ce83b622191191e2fec865ea126
description: Returns a set of paginated member-records within a group.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# getGroupMembers Method

Returns a set of paginated member-records within a group.

## Class

## Input Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123114e44">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123114e50">
              <p style="margin-bottom:0;">Required</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123114e56">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e44 ">
              <p style="margin-bottom:0;">parentId</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e50 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e56 ">
              <p style="margin-bottom:0;">Opportunity ID.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e44 ">
              <p style="margin-bottom:0;">contextId</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e50 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e56 ">
              <p style="margin-bottom:0;">Parent cart Id (Master/Enterprise Quote/Order Id)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e44 ">
              <p style="margin-bottom:0;">groupId</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e50 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e56 ">
              <p style="margin-bottom:0;">Group Id</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e44 ">
              <p style="margin-bottom:0;">pageSize</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e50 ">
              <p style="margin-bottom:0;">Optional: Defaults to 20</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e56 ">
              <p style="margin-bottom:0;">Page size for pagination.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e44 ">
              <p style="margin-bottom:0;">offset</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e50 ">
              <p style="margin-bottom:0;">Optional: Defaults to 0</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e56 ">
              <p style="margin-bottom:0;">Offset for pagination</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e44 ">
              <p style="margin-bottom:0;">cartType</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e50 ">
              <p style="margin-bottom:0;">Optional: Defaults to Quote</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e56 ">
              <p style="margin-bottom:0;">Quote or Order</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e44 ">
              <p style="margin-bottom:0;">filters</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e50 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e56 ">
              <p style="margin-bottom:0;">Consists of Field to search on and the sub-string value to search
                against, separated by colon(:). Supports multiple such sets, separated
                by comma(,). Example:
                "vlocity_cmt__LoadProfile__c:SMB%20Low,vlocity_cmt__IsKeyAtPremises__c:true"</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e44 ">
              <p style="margin-bottom:0;">sortBy</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e50 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e56 ">
              <p style="margin-bottom:0;">Field to sort on along with the sort order. Example:
                “vlocity_cmt__PremisesId__r.vlocity_cmt__StreetAddress__c
                ASC”</p>
            </td>

          </tr>
        </tbody>
      </table>

## Output Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123114e254">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123114e260">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e254 ">
              <p style="margin-bottom:0;">result</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123114e260 ">
              <p style="margin-bottom:0;">JSONResult containing member records.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example Input Data

```
{"offset":0,"pageSize":20,"contextId":"0Q00b000000znTYCAY","parentId":"0060b00000vGbYbAAK","groupId":"a4M0b000002CWMaEAO","cartType":"Quote"}
```

## Example Output Data

```
{"totalSize":1,"records":[{"displaySequence":-1,"h_cpq_ecomm__ServicePointId__r":{"Name":"May06_Acc01-Premise - ServicePoint - 4","h_cpq_ecomm__PremisesId__r":{"h_cpq_ecomm__PostalCode__c":"30080","h_cpq_ecomm__City__c":"San Francisco","h_cpq_ecomm__StreetAddress__c":"lone Street","Name":"May06_Acc01-Premise"},"h_cpq_ecomm__IsKeyAtPremises__c":false,"h_cpq_ecomm__LoadProfile__c":"SMB Low","h_cpq_ecomm__MarketIdentifier__c":"Identifier - 38.79059592238243 - 4","h_cpq_ecomm__ActivationDate__c":"2020-05-09","h_cpq_ecomm__UtilityProvider__c":"Other","h_cpq_ecomm__VoltageLevel__c":"Low","h_cpq_ecomm__AverageMonthlyUsage__c":6364,"h_cpq_ecomm__OperationArea__c":null,"Id":"a3h0b00000CwSUFAA3"},"Id":{"value":"a4o0b000000VN98AAG","previousValue":null,"originalValue":null,"messages":[],"label":null,"hidden":null,"fieldName":null,"editable":null,"dataType":null,"alternateValues":null,"actions":{}},"h_cpq_ecomm__MemberType__c":{"value":"ServicePoint","previousValue":null,"originalValue":null,"messages":[],"label":null,"hidden":null,"fieldName":null,"editable":null,"dataType":null,"alternateValues":null,"actions":{}},"h_cpq_ecomm__LockedBy__c":{"value":null,"previousValue":null,"originalValue":null,"messages":[],"label":null,"hidden":null,"fieldName":null,"editable":null,"dataType":null,"alternateValues":null,"actions":{}},"h_cpq_ecomm__LockedFor__c":{"value":null,"previousValue":null,"originalValue":null,"messages":[],"label":null,"hidden":null,"fieldName":null,"editable":null,"dataType":null,"alternateValues":null,"actions":{}},"h_cpq_ecomm__AsyncOperation__c":{"value":null,"previousValue":null,"originalValue":null,"messages":[],"label":null,"hidden":null,"fieldName":null,"editable":null,"dataType":null,"alternateValues":null,"actions":{}},"h_cpq_ecomm__QuoteGroupId__c":{"value":"a4M0b000002CWMaEAO","previousValue":null,"originalValue":null,"messages":[],"label":null,"hidden":null,"fieldName":null,"editable":null,"dataType":null,"alternateValues":null,"actions":{}},"h_cpq_ecomm__ServicePointId__c":{"value":"a3h0b00000CwSUFAA3","previousValue":null,"originalValue":null,"messages":[],"label":null,"hidden":null,"fieldName":null,"editable":null,"dataType":null,"alternateValues":null,"actions":{}}}]}
```