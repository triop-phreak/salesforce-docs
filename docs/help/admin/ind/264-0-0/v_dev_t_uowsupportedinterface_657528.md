---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f04d116fc51163ffa497352d6aa4d1840bfa8dfb2a974c25b390c662f06dfedb
title: UOWSupportedInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_uowsupportedinterface_657528.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_uowsupportedinterface_657528.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18d039b5119814a8309a233149ba4cbf85ae73d24eca9065eb4fde0962e15759
description: UOWSupportedInterface supports custom validation and pricing implementations by handling certain Data Manipulation Language (DML) transactions related to sObjects when the UOWMode configuration setting is set to true. It indicates that the custom validation and pricing implementations are compatible with UOWMode.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# UOWSupportedInterface

UOWSupportedInterface supports custom validation and pricing implementations by handling certain Data Manipulation Language (DML) transactions related to sObjects when the UOWMode configuration setting is set to true. It indicates that the custom validation and pricing implementations are compatible with UOWMode.

## Namespace

vlocity\_cmt

## Signature

This is an empty marker interface.

```
global Boolean invokeMethod(String methodName, Map<String,Object> inputMap, Map<String,Object> outputMap, Map<String,Object> options)
```

## Default Implementation

DefaultUOWSupportedImplementation, which is an internal-only implementation that is called using VlocityOpenInterface.

## Other Implementations

None

## Usage

This interface is called by all Cart-Based APIs.

Running pricing and validation triggers this interface to check if implementations used for pricing and validation implement this interface.

## Methods

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d264587e81">
              <p style="margin-bottom:0;">Method</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d264587e86">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d264587e81 ">
              <p style="margin-bottom:0;">invokeMethod</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264587e86 ">
              <p style="margin-bottom:0;">Used to specify a method and any parameters</p>
            </td>
          </tr>
        </tbody>
      </table>