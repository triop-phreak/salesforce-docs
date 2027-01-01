---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4d6c92349be11c1a053604eedde5fb88baa20f54380d63d9f3a1e3fc5c33aa8
title: Contract Naming Conventions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_model_app_contract_naming_convention.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_model_app_contract_naming_convention.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa2b115ef3b17204452169f99f43b1ebfba2932a57684bfd9d0f80773bc68c17
description: When you create contracts, use the naming convention specified for the contract files.
products:
  - Consumer Goods
release: "264"
---
# Contract Naming Conventions

When you create contracts, use the naming convention specified for the contract files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The table lists the naming conventions applicable to the different core contracts in VS Code based Modeler.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:36.952380952380956%">
        <col style="width:29.714285714285715%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7875e66">Contract Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7875e69">Naming Convention (ID)</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7875e72">Example</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Contract Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e66 ">Business object</td>

          <td data-label="Naming Convention (ID)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e69 ">BO_&lt;BusinessObjectName&gt;</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e72 ">BO_Call</td>

        </tr>
        <tr class="">
          <td data-label="Contract Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e66 ">Validation messages </td>

          <td data-label="Naming Convention (ID)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e69 ">BO_&lt;BusinessObjectName&gt;_ValidationMessages</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e72 ">BO_Call_ValidationMessages</td>

        </tr>
        <tr class="">
          <td data-label="Contract Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e66 ">Business logic (including validations)</td>

          <td data-label="Naming Convention (ID)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e69 "> BO_&lt;Business object name&gt;_BL_&lt;Function name&gt; LO_&lt;List object
            name&gt;_BL_&lt;Function name&gt; BO_&lt;Business object name&gt;_BL_Validate&lt;Function name&gt; </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e72 ">LO_UsrNotificationOverview_BL_SetOnlyUnreadFilter </td>

        </tr>
        <tr class="">
          <td data-label="Contract Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e66 ">Data source</td>

          <td data-label="Naming Convention (ID)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e69 "> &lt;Business object name&gt;_DS &lt;List object name&gt;_DS</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e72 ">BOUsrNotification_DS</td>

        </tr>
        <tr class="">
          <td data-label="Contract Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e66 ">Process</td>

          <td data-label="Naming Convention (ID)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e69 ">&lt;Module name&gt;_&lt;Process name&gt;_PR</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e72 ">Call_AgendaOverview_PR</td>

        </tr>
        <tr class="">
          <td data-label="Contract Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e66 ">User interface </td>

          <td data-label="Naming Convention (ID)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e69 ">&lt;Module name&gt;_&lt;UI screen name&gt;_UI </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e72 ">
            <ul>
              <li>Call_AgendaOverview_UI</li>

              <li>Call_Complete_Tab_UI</li>

              <li>Call_CreateNewWizard_UI</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Contract Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e66 ">List item</td>

          <td data-label="Naming Convention (ID)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e69 ">LI_&lt;List object name&gt;</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e72 ">LI_AgendaOverview</td>

        </tr>
        <tr class="">
          <td data-label="Contract Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e66 ">List object</td>

          <td data-label="Naming Convention (ID)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e69 ">LO_&lt;List object name&gt;</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e72 ">LO_AgendaOverview</td>

        </tr>
        <tr class="">
          <td data-label="Contract Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e66 ">Lookup object</td>

          <td data-label="Naming Convention (ID)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e69 ">LU_&lt;Lookup object name&gt;</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e72 ">LU_CallOrderInfo</td>

        </tr>
        <tr class="">
          <td data-label="Contract Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e66 ">Domain</td>

          <td data-label="Naming Convention (ID)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e69 ">-</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e72 ">Domains</td>

        </tr>
        <tr class="">
          <td data-label="Contract Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e66 ">Actors</td>

          <td data-label="Naming Convention (ID)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e69 ">-</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e72 ">Actors</td>

        </tr>
        <tr class="">
          <td data-label="Contract Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e66 ">Image</td>

          <td data-label="Naming Convention (ID)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e69 ">&lt;ImageName&gt;</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e72 ">Approve24</td>

        </tr>
        <tr class="">
          <td data-label="Contract Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e66 ">Locale</td>

          <td data-label="Naming Convention (ID)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e69 ">Locale_&lt;language code&gt;</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e72 ">Locale_en</td>

        </tr>
      </tbody>
    </table>

## Naming Conventions for Contract Elements

The table lists the naming convention and notation for contract elements. This information applies to all contract types, although the attribute value examples are specific to the context of a process contract.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7875e274">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7875e277">Style</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7875e280">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e274 ">Tag names</td>

            <td data-label="Style" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e277 ">
              <p style="margin-bottom:0;">Capitalized camel case</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e280 ">Process, DataSource</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e274 ">Attribute names</td>

            <td data-label="Style" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e277 ">
              <p style="margin-bottom:0;">Camel case</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e280 ">name, defaultAction</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e274 ">Attribute value: Class name</td>

            <td data-label="Style" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e277 ">
              <p style="margin-bottom:0;">Capitalized camel case</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e280 ">BoCall, List</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e274 ">Attribute value: Method name</td>

            <td data-label="Style" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e277 ">
              <p style="margin-bottom:0;">Camel case</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e280 ">getNavigationTitle, getSurveyList</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e274 ">Attribute value: Method parameter</td>

            <td data-label="Style" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e277 ">
              <p style="margin-bottom:0;">Camel case</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e280 ">pKey, status</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e274 ">Attribute value: Event name</td>

            <td data-label="Style" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e277 ">
              <p style="margin-bottom:0;">Capitalized camel case</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e280 ">ItemSelected, SetFacings</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e274 ">Attribute value: Action types</td>

            <td data-label="Style" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e277 ">
              <p style="margin-bottom:0;">Capitalized </p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d7875e280 ">LOGIC, PROCESS, VIEW</td>

          </tr>
        </tbody>
      </table>

Namespaces are separated by using double colons (::). Method calls are separated by using dots (.).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example ProcessContext::Call.getNavigationTitle means that there’s a Call object in the current context of a process, and that the method getNavigationTitle can be called on this object.