---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 051e874cc6a59da43444ed28ece5c84cf1209818b037bc1dbc9141c05bd321c0
title: GetNBARecommendations Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getnbarecommendations_method_660693.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getnbarecommendations_method_660693.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e68ceca71db7a83e5cea7b2fac0f7c6d1d65c083dced774464f7296d580f1287
description: A method of the IndustryNBA class used to integrate with Einstein Strategies and Next Best Actions. The method returns NBA Recommendations as a flat JSON structure.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetNBARecommendations Method

A method of the IndustryNBA class used to integrate with Einstein Strategies and Next Best Actions. The method returns NBA Recommendations as a flat JSON structure.

Class: IndustryNBAIndustryNBA Class

## Signature

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49255e38">
              <p style="margin-bottom:0;">Access</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49255e43">
              <p style="margin-bottom:0;">Implementation</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49255e48">
              <p style="margin-bottom:0;">Signature</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d49255e38 ">
              <p style="margin-bottom:0;">global</p>
            </td>
            <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d49255e43 ">
              <p style="margin-bottom:0;">
                VlocityOpenInterface
              </p>
            </td>
            <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49255e48 ">
              <p style="margin-bottom:0;">Object: invokeMethod(String methodName,
                Map<code>&lt;String,Object&gt;</code> inputs,
                Map<code>&lt;String,Object&gt;</code> output,
                Map<code>&lt;String,Object&gt;</code> options)</p>
            </td>
          </tr>
        </tbody>
      </table>

## How it Works

The method runs the specified strategy and returns the recommendations with Vlocity Actions that match the context.

## Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49255e102">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49255e107">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d49255e102 ">
              <p style="margin-bottom:0;">strategyName</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49255e107 ">
              <p style="margin-bottom:0;">Name of Einstein Strategy used</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d49255e102 ">
              <p style="margin-bottom:0;">contextRecordId</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49255e107 ">
              <p style="margin-bottom:0;">SObject Id needed for the Strategy</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d49255e102 ">
              <p style="margin-bottom:0;">maxResults</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49255e107 ">
              <p style="margin-bottom:0;">Integer number of maximum results to fetch from the
                Strategy</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d49255e102 ">
              <p style="margin-bottom:0;">interactionId</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49255e107 ">
              <p style="margin-bottom:0;">optional parameter that represents the Customer Interaction Id. If
                this parameter is present and there is no contextId given then the class
                will use the Account Id from the Customer Interaction.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Output

Returns a flat JSON object.

```
[
   {
      "Name": "Recommendation Name",
      "id": "12378euhe83u",
      "imageUrl": "https://site.com/image.jpg",
      "Description": "",
      "acceptanceLabel": "",
      "rejectionLabel": "",
      "contextId": "",
      "accountId": "",
      "resourceId": "",
      "TargetObjectType": "",
      "TargetObjectKey": ""
   }
]
```