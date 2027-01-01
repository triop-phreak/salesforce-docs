---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bb9430b5792c314064b7885681f7aad085d5881a900812eec87e161d10ca4cd
title: IndustryNBA Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_industrynba_class_661014.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_industrynba_class_661014.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87a3ae25c9359f2e2ed61702dec1c69b1be9f5ccf091983ff9b161238d5a0545
description: Use to integrate with Einstein Strategies and Next Best Actions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# IndustryNBA Class

Use to integrate with Einstein Strategies and Next Best Actions.

## Interface

VlocityOpenInterface

## Usage

Implement from any Vlocity UI Component or Integration Procedure.

## Methods

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350416e48">
              <p style="margin-bottom:0;">Method</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350416e53">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d350416e48 ">
              <p style="margin-bottom:0;">
                getNBARecommendationsGetNBARecommendations Method
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d350416e53 ">
              <p style="margin-bottom:0;">Runs the specified strategy and returns the recommendations with
                Vlocity Actions that match the context.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Example

```
Type t = Type.forName(‘nsPrefix’, ‘IndustryNBA’);
VlocityOpenInterface myInstance = (VlocityOpenInterface)t.newInstance();
myInstance.invokeMethod(inputMap, outputMap,optionsMap)
```