---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8bc4c3f23c6c12f712c12fa7bb0392ad8af976dce73d4a381123286b2bf5aa1
title: Vlocity Order Management REST APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_vlocity_order_management_rest_apis_666373.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_vlocity_order_management_rest_apis_666373.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2772fb55a19fbf8e85e4c3806fd877c7ba99a0813271ef3c9e01347f9a6cab61
description: The following is a list of REST APIs usable for automated testing. Most controller methods in Salesforce are annotated with @RemoteAction, allowing JavaScript to call these methods from their respective classes, instead of the typical REST controllers commonly seen in RESTful applications.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Vlocity Order Management REST APIs

The following is a list of REST APIs usable for automated testing. Most controller methods in Salesforce are annotated with @RemoteAction, allowing JavaScript to call these methods from their respective classes, instead of the typical REST controllers commonly seen in RESTful applications.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

As of the Winter '20 release, you should not use these APIs. Instead, use CPQ APIs to submit orders to Order Management: [Cart-Based APIs for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_cart_based_apis_for_industries_cpq.htm&language=en_US)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d402419e55">
            <p style="margin-bottom:0;">Class</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d402419e61">
            <p style="margin-bottom:0;">Method</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d402419e67">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d402419e73">
            <p style="margin-bottom:0;">Original Controller Class</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d402419e79">
            <p style="margin-bottom:0;">HTTP Method</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d402419e86">
            <p style="margin-bottom:0;">REST URL</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d402419e92">
            <p style="margin-bottom:0;">Example Request Body</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e55 ">
            <p style="margin-bottom:0;">XOMDecompositionREST</p>
          </td>

          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e61 ">
            <p style="margin-bottom:0;">isSfdcDecomposedOrder</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e67 ">
            <p style="margin-bottom:0;">Returns boolean</p>
          </td>

          <td data-label="Original Controller Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e73 ">
            <p style="margin-bottom:0;">SimpleDecompositionController</p>
          </td>

          <td data-label="HTTP Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e79 ">
            <p style="margin-bottom:0;">GET</p>
          </td>

          <td data-label="REST URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e86 ">
            <p>/services/apexrest/{namespacePrefix}/Decomposition/</p>
            <p style="margin-bottom:0;">isSfdcDecomposedOrder?orderId={orderId}</p>
          </td>

          <td data-label="Example Request Body" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e92 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Class" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d402419e55 ">&nbsp;</td>

          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e61 ">
            <p style="margin-bottom:0;">decompose</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e67 ">
            <p style="margin-bottom:0;">Returns string (OK/exception)</p>
          </td>

          <td data-label="Original Controller Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e73 ">&nbsp;</td>

          <td data-label="HTTP Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e79 ">
            <p style="margin-bottom:0;">POST</p>
          </td>

          <td data-label="REST URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e86 ">
            <p>/services/apexrest/{namespacePrefix}/Decomposition/</p>
            <p style="margin-bottom:0;">decompose?orderId={orderId}</p>
          </td>

          <td data-label="Example Request Body" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e92 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e61 ">
            <p style="margin-bottom:0;">decomposeAndCreatePlan</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e67 ">
            <p style="margin-bottom:0;">Returns String (in json format)</p>
          </td>

          <td data-label="Original Controller Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e73 ">&nbsp;</td>

          <td data-label="HTTP Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e79 ">
            <p style="margin-bottom:0;">POST</p>
          </td>

          <td data-label="REST URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e86 ">
            <p>/services/apexrest/{namespacePrefix}/Decomposition/</p>
            <p style="margin-bottom:0;">decomposeAndCreatePlan?orderId={orderId}</p>
          </td>

          <td data-label="Example Request Body" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e92 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e61 ">
            <p style="margin-bottom:0;">viewDecomposition</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e67 ">
            <p style="margin-bottom:0;">Returns String(OK/exception)</p>
          </td>

          <td data-label="Original Controller Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e73 ">&nbsp;</td>

          <td data-label="HTTP Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e79 ">
            <p style="margin-bottom:0;">GET</p>
          </td>

          <td data-label="REST URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e86 ">
            <p>/services/apexrest/{namespacePrefix}/Decomposition/</p>
            <p style="margin-bottom:0;">viewDecomposition?orderId={orderId}</p>
          </td>

          <td data-label="Example Request Body" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e92 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e61 ">
            <p style="margin-bottom:0;">viewDecomposedOrder</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e67 ">
            <p style="margin-bottom:0;">returns JSON</p>
          </td>

          <td data-label="Original Controller Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e73 ">&nbsp;</td>

          <td data-label="HTTP Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e79 ">
            <p style="margin-bottom:0;">GET</p>
          </td>

          <td data-label="REST URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e86 ">
            <p>/services/apexrest/{namespacePrefix}/Decomposition/</p>
            <p style="margin-bottom:0;">viewDecomposedOrder?orderId={orderId}</p>
          </td>

          <td data-label="Example Request Body" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e92 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e61 ">
            <p style="margin-bottom:0;">getSourceOrderAssetInfo</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e67 ">&nbsp;</td>

          <td data-label="Original Controller Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e73 ">&nbsp;</td>

          <td data-label="HTTP Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e79 ">
            <p style="margin-bottom:0;">GET</p>
          </td>

          <td data-label="REST URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e86 ">
            <p>/services/apexrest/{namespacePrefix}/Decomposition/</p>
            <p style="margin-bottom:0;">getSourceOrderAssetInfo?orderId={orderId}</p>
          </td>

          <td data-label="Example Request Body" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e92 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e61 ">
            <p style="margin-bottom:0;">getMappingDetails</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e67 ">&nbsp;</td>

          <td data-label="Original Controller Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e73 ">&nbsp;</td>

          <td data-label="HTTP Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e79 ">
            <p style="margin-bottom:0;">POST</p>
          </td>

          <td data-label="REST URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e86 ">
            <p>/services/apexrest/{namespacePrefix}/Decomposition/</p>
            <p style="margin-bottom:0;">getMappingDetails?offPlatformMode={true/false}</p>
          </td>

          <td data-label="Example Request Body" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e92 ">
            <p>List of comma separated specIds, for
              example:</p>
            <p style="margin-bottom:0;">01t6A000002SZm2QAG, 01t6A000002SZlxQAG</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e61 ">
            <p style="margin-bottom:0;">thorInfo</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e67 ">&nbsp;</td>

          <td data-label="Original Controller Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e73 ">&nbsp;</td>

          <td data-label="HTTP Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e79 ">
            <p style="margin-bottom:0;">POST</p>
          </td>

          <td data-label="REST URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e86 ">
            <p style="margin-bottom:0;">/services/apexrest/{namespacePrefix}/Decomposition/thorInfo?orderId={orderId}&amp;offPlatformMode={true/false}</p>
          </td>

          <td data-label="Example Request Body" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e92 ">
            <p style="margin-bottom:0;">JSON Order</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e61 ">
            <p style="margin-bottom:0;">isOffPlatform</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e67 ">&nbsp;</td>

          <td data-label="Original Controller Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e73 ">&nbsp;</td>

          <td data-label="HTTP Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e79 ">
            <p style="margin-bottom:0;">GET</p>
          </td>

          <td data-label="REST URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e86 ">
            <p style="margin-bottom:0;">/services/apexrest/{namespacePrefix}/Decomposition/isOffPlatform</p>
          </td>

          <td data-label="Example Request Body" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e92 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e55 ">
            <p style="margin-bottom:0;">RestAccountResource</p>
          </td>

          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e61 ">
            <p style="margin-bottom:0;">inventoryitems</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e67 ">

          </td>

          <td data-label="Original Controller Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e73 ">
            <p style="margin-bottom:0;">XOMFRLineAndInventoryItemController</p>
          </td>

          <td data-label="HTTP Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e79 ">
            <p style="margin-bottom:0;">GET</p>
          </td>

          <td data-label="REST URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e86 ">
            <p style="margin-bottom:0;">/services/apexrest/{namespacePrefix}/v1/accounts/{accountId}</p>
          </td>

          <td data-label="Example Request Body" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e92 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e55 ">
            <p style="margin-bottom:0;">XOMOrchestrationScenarioREST</p>
          </td>

          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e61 ">
            <p style="margin-bottom:0;">getOrchestrationPlanId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e67 ">
            <p style="margin-bottom:0;">Returns planId string</p>
          </td>

          <td data-label="Original Controller Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e73 ">
            <p style="margin-bottom:0;">OrchestrationPlanViewController</p>
          </td>

          <td data-label="HTTP Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e79 ">
            <p style="margin-bottom:0;">GET</p>
          </td>

          <td data-label="REST URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e86 ">
            <p>/services/apexrest/{namespacePrefix}/Orchestration/</p>
            <p style="margin-bottom:0;">getOrchestrationPlanId?orderId={orderId}</p>
          </td>

          <td data-label="Example Request Body" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e92 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Class" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d402419e55 ">&nbsp;</td>

          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e61 ">
            <p style="margin-bottom:0;">getOrchestrationPlan</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e67 ">
            <p style="margin-bottom:0;">Returns OrchestrationPlanView</p>
          </td>

          <td data-label="Original Controller Class" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d402419e73 ">
            <p style="margin-bottom:0;">OrchestrationPlanControllerExtension</p>
          </td>

          <td data-label="HTTP Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e79 ">
            <p style="margin-bottom:0;">GET</p>
          </td>

          <td data-label="REST URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e86 ">
            <p>/services/apexrest/{namespacePrefix}/Orchestration/</p>
            <p style="margin-bottom:0;">getOrchestrationPlan?planId={planId}</p>
          </td>

          <td data-label="Example Request Body" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e92 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e61 ">
            <p style="margin-bottom:0;">getOrchestrationPlanItem</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e67 ">
            <p style="margin-bottom:0;">Returns OrchestrationItemView</p>
          </td>

          <td data-label="HTTP Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e79 ">
            <p style="margin-bottom:0;">GET</p>
          </td>

          <td data-label="REST URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e86 ">
            <p>/services/apexrest/{namespacePrefix}/Orchestration/</p>
            <p style="margin-bottom:0;">getOrchestrationItem?itemId={itemId}</p>
          </td>

          <td data-label="Example Request Body" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e92 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e61 ">
            <p style="margin-bottom:0;">executeTask</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e67 ">
            <p style="margin-bottom:0;">Returns a map&lt;input string, output String&gt;</p>
          </td>

          <td data-label="Original Controller Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e73 ">
            <p style="margin-bottom:0;">ManualTaskExecutionController</p>
          </td>

          <td data-label="HTTP Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e79 ">
            <p style="margin-bottom:0;">POST</p>
          </td>

          <td data-label="REST URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e86 ">
            <p>/services/apexrest/{namespacePrefix}/</p>
            <p style="margin-bottom:0;">Orchestration/executeTask</p>
          </td>

          <td data-label="Example Request Body" class="slds-cell-wrap" style="vertical-align:top;" headers="d402419e92 ">
            <p>{</p>
            <p>"loggedUserId" :
              "{loggedUserId}",</p>
            <p>"AssignedToUser" :
              "{AssignedToUser}",</p>
            <p>"ContextId" :
              "{ContextId}",</p>
            <p>"toBeTaskState" :
              "{toBeTaskState}",</p>
            <p>"userSelectedAction" :
              "{userSelectedAction}"</p>
            <p style="margin-bottom:0;">}</p>
          </td>

        </tr>
      </tbody>
    </table>