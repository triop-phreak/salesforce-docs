---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eee224ebe76d987e1896a7ef4e9d8920537ff5c0be384f4b4225086eeff3c300
title: getMemberTypeList Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_getmembertypelist_method_215637.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_getmembertypelist_method_215637.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98e15d739b9ef3dec47a8bb7614d02f1356bd3de564b0b7532f3e1992d37ee1f
description: Returns a list of CPQ Member Type custom metadata.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# getMemberTypeList Method

Returns a list of CPQ Member Type custom metadata.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d387320e44">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d387320e50">
              <p style="margin-bottom:0;">Required</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d387320e56">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d387320e44 ">
              <p style="margin-bottom:0;">activeOnly</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d387320e50 ">
              <p style="margin-bottom:0;">Optional: Default to true</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d387320e56 ">
              <p>True: Return only active member type records.</p>
              <p style="margin-bottom:0;">False:
                Return all member type records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d387320e44 ">
              <p style="margin-bottom:0;">sortBy</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d387320e50 ">
              <p style="margin-bottom:0;">Optional: Default to Name and ID</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d387320e56 ">
              <p>Sort by field name(s) in a comma-separated
                list.</p>
              <p style="margin-bottom:0;">Example: <code>Name , Id</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d387320e44 ">
              <p style="margin-bottom:0;">sortByDirection</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d387320e50 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d387320e56 ">
              <p style="margin-bottom:0;">ASC (ascending) or DESC (descending).</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d387320e157">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d387320e163">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d387320e157 ">
              <p style="margin-bottom:0;">result</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d387320e163 ">
              <p style="margin-bottom:0;">Returns array of CPQ Member Type records</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example Input Data

```
tbd
```

## Example Output Data

```
{"result":[{"attributes":{"type":"vlocity_cmt__CpqMemberType__mdt","url":"/services/data/v51.0/sobjects/vlocity_cmt__CpqMemberType__mdt/m055g000000c1DOAAY"},"vlocity_cmt__OrderFieldName__c":"vlocity_cmt__DefaultServicePointId__c","MasterLabel":"Service Point","vlocity_cmt__OrderItemFieldName__c":"vlocity_cmt__ServicePointId__c","vlocity_cmt__QuoteFieldName__c":"vlocity_cmt__DefaultServicePointId__c","Id":"m055g000000c1DOAAY","vlocity_cmt__DisplaySequence__c":1.0,"vlocity_cmt__IsActive__c":true,"vlocity_cmt__QuoteLineItemFieldName__c":"vlocity_cmt__ServicePointId__c","Language":"en_US","vlocity_cmt__QuoteMemberFieldName__c":"vlocity_cmt__ServicePointId__c","Label":"Service Point","DeveloperName":"ServicePoint","QualifiedApiName":"vlocity_cmt__ServicePoint","vlocity_cmt__MemberObjectName__c":"vlocity_cmt__ServicePoint__c","NamespacePrefix":"cme_232","vlocity_cmt__OrderMemberFieldName__c":"vlocity_cmt__ServicePointId__c"}],"error":"OK"}
```