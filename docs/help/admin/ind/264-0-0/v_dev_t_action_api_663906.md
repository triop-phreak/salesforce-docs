---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07e9e3011e62e2754c37fb2bc63a66d64f4f2efc708868d988d203cfa853fb46
title: Action API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_action_api_663906.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_action_api_663906.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44984072ba4e56b969c9e5979f6df868f9bb21b98c00a69be6971b616bc163d9
description: Return a list of actions of type VlocityAction__c.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Action API

Return a list of actions of type `VlocityAction__c`.

```
GET action/actions?objType={objType}&sFilterContextId={sFilterContextId}&sDisplayOn={sDisplayOn}&sLinkType={sLinkType}
```

Vlocity Actions are dynamically constructed URLs used to open web pages, external applications, and other Vlocity components. They are most commonly used to launch Vlocity OmniScript or Vlocity Cards layouts. Vlocity Actions are typically specific to a given object type, such as Account, Contact, Policy, or Asset.

The Vlocity Action API returns all the Actions associated with an object. The display text, icons, and links can then be presented to the user to invoke the Action within the object context.

**Package**

- Communication (vlocity\_cmt)
- Vlocity Health (vlocity\_ins)
- Insurance (vlocity\_ins)
- Government (vlocity\_ps)

**Version**

v1

**PARAMETERS**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97898e94">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97898e100">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97898e106">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97898e112">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e94 ">
            <p style="margin-bottom:0;">objType</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e100 ">
            <p style="margin-bottom:0;">Application object type. This matches the
              <code>ApplicableType__c</code> field in the <code>VlocityAction__c</code>
              object to retrieve.
            </p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e106 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e112 ">
            <p style="margin-bottom:0;">
              <code>Account</code>, <code>Contact</code>,
              <code>Policy</code>, <code>All</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e94 ">
            <p style="margin-bottom:0;">sFilterContextId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e100 ">
            <p style="margin-bottom:0;">The object ID. This confirms whether the application
              object type does have instances that satisfy the condition in the filter
              field.</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e106 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e112 ">
            <p>
              <code>Account ID</code> if objType is
              <code>Account</code>
            </p>
            <p>
              <code>Contact ID</code>
              if objType is <code>Contact</code>
            </p>
            <p style="margin-bottom:0;">
              <code>Policy
                          ID</code> if objType is <code>Policy</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e94 ">
            <p style="margin-bottom:0;">sDisplayOn</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e100 ">
            <p style="margin-bottom:0;">The device or display type that can execute the
              action. This matches the <code>DisplayOn__c</code> field of the
              <code>VlocityAction__c</code> object to retrieve.
            </p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e106 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e112 ">
            <p style="margin-bottom:0;">
              <code>Mobile</code> (only), <code>Web Client</code>
              (only), <code>All</code> (both Mobile and Web Client can execute the
              action)
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e94 ">
            <p style="margin-bottom:0;">sLinkType</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e100 ">
            <p style="margin-bottom:0;">The type of action to execute. This matches the
              <code>DisplayOn__c</code> field of the <code>VlocityAction__c</code>
              object to retrieve.
            </p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e106 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e112 ">
            <p style="margin-bottom:0;">
              <code>OmniScript</code>,
              <code>Others</code>
            </p>
          </td>

        </tr>
      </tbody>
    </table>

**Resource Information**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97898e317">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97898e323">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e317 ">
            <p style="margin-bottom:0;">Resource
              URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d97898e323 ">
            <p style="margin-bottom:0;">GET
              services/apexrest/{namespace}/v1/action/actions?objType={objType}&amp;sFilterContextId={sFilterContextId}&amp;sDisplayOn={sDisplayOn}&amp;sLinkType={sLinkType}</p>
          </td>

        </tr>
      </tbody>
    </table>

**EXAMPLE REQUEST**

```
GET 
services/apexrest/vlocity_insdev/v1/action/actions?objType=Policy__c&sFilterContextId=a1Q1a000000MKnE&sDisplayOn=Mobile&sLinkType=OmniScript
```

**EXAMPLE RESULT**

```
[{
 "vlocityIcon": "icon-v-document1-line",
 "url": "/apex/OmniScriptUniversalPage?id=00337000007eqgD#/OmniScriptType/Policy Servicing/OmniScriptSubType/Payment/OmniScriptLang/English/ContextId/
 00337000007 eqgD / PrefillDataRaptorBundle //false","openUrlIn": "New Tab / Window",
 "name": "Policy-Pay Premium",
 "imageRef": null,
 "id": "a1337000000OYVrAAO",
 "displayName": "Policy-Pay Premium"
 },{
 "vlocityIcon": "icon-v-document1-line",
 "url": "/apex/OmniScriptUniversalPage?id=00337000007eqgD#/OmniScriptType/
 Licensing & Permitting / OmniScriptSubType / Birth Certificate / OmniScriptLang / 
 English / ContextId / 00337000007 eqgD / PrefillDataRaptorBundle //false",
 "openUrlIn": "New Tab / Window",
 "name": "Account",
 "imageRef": null,
 "id": "a1337000000OYpnAAG",
 "displayName": "Account"
}]
```