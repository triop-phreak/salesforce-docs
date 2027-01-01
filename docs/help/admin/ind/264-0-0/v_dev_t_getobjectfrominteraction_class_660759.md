---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c1365d2bc6ab47d74fc83c683981cadb518266b9ea18bd064a0a27447cbd7a2
title: GetObjectFromInteraction Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getobjectfrominteraction_class_660759.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getobjectfrominteraction_class_660759.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7f5bb82050ce5557d9444075fd42b998bd63d875b29d530400f4b8b2062758b
description: Get Account and Contact information from the Customer Interaction record and return it as a flat JSON structure.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetObjectFromInteraction Class

Get Account and Contact information from the Customer Interaction record and return it as a flat JSON structure.

## Interface

VlocityOpenInterface2

## Usage

Implement from any Vlocity UI Component or Integration Procedure.

Vlocity uses the `GetObjectFromInteraction` class in the Profile Card LWC in our Service Console implementation.

Fieldsets used within the class:

- Account : `InteractionFieldList`
- Contact : `InteractionFieldList`

## Methods

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96235e75">
              <p style="margin-bottom:0;">Method</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96235e80">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d96235e75 ">
              <p style="margin-bottom:0;">
                getObjectIdFromInteractionObjectGetObjectIdFromInteractionObject Method
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96235e80 ">
              <p style="margin-bottom:0;">Returns a flat JSON structure of the Account and Contact records
                related to the Customer Interaction.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Example

```
Type t = Type.forName(‘nsPrefix’, ‘getObjectFromInteraction’);
VlocityOpenInterface2 myInstance = (VlocityOpenInterface2)t.newInstance();
myInstance.invokeMethod(inputMap, outputMap,optionsMap)
```