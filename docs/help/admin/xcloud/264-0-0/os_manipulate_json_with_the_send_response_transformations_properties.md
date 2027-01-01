---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edb1a000b81bf7d61cad911d536491b8ecb408d49e318b5b7c46da286d2e98b1
title: Manipulate JSON with the Send/Response Transformations Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_manipulate_json_with_the_send_response_transformations_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_manipulate_json_with_the_send_response_transformations_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c710699f829204ff6694f9c6d366efa863bde65b9ed78c53f871049d4142505
description: For the managed package runtime, specify and transform the input and output JSON of Omniscripts or Integration Procedures with the Send and Response Transformation properties. The Send properties transform the input; the Response properties transform the output.
products:
  - Omnistudio
release: "264"
---
# Manipulate JSON with the Send/Response Transformations Properties (Managed Package)

For the managed package runtime, specify and transform the input and output JSON of Omniscripts or Integration Procedures with the Send and Response Transformation properties. The Send properties transform the input; the Response properties transform the output.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The following table outlines the different transformation options:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59170e53">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Purpose</strong>
              </p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59170e62">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Send/Response JSON Path</strong>
              </p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59170e71">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Send/Response JSON Node</strong>
              </p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59170e80">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Example Path</strong>
              </p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59170e89">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Example Result</strong>
              </p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e53 ">
              <p style="margin-bottom:0;">Reparenting the node</p>
            </td>

            <td data-label="Send/Response JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e62 ">
              <p style="margin-bottom:0;">path</p>
            </td>

            <td data-label="Send/Response JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e71 ">
              <p style="margin-bottom:0;">node</p>
            </td>

            <td data-label="Example Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e80 ">
              <p style="margin-bottom:0;">{path:{a:b}}</p>
            </td>

            <td data-label="Example Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e89 ">
              <p style="margin-bottom:0;">{node: {a:b}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e53 ">
              <p style="margin-bottom:0;">Reparenting the node and adding a nested node</p>
            </td>

            <td data-label="Send/Response JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e62 ">
              <p style="margin-bottom:0;">path</p>
            </td>

            <td data-label="Send/Response JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e71 ">
              <p style="margin-bottom:0;">node1:node2</p>
            </td>

            <td data-label="Example Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e80 ">
              <p style="margin-bottom:0;">{path:{a:b}}</p>
            </td>

            <td data-label="Example Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e89 ">
              <p style="margin-bottom:0;">{node1:{node2:{a:b}}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e53 ">
              <p>Reparenting the node dynamically using merge field syntax</p>
              <p style="margin-bottom:0;">(In Summer '19 and later releases)</p>
            </td>

            <td data-label="Send/Response JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e62 ">
              <p style="margin-bottom:0;">path</p>
            </td>

            <td data-label="Send/Response JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e71 ">
              <p>%nodename%</p>
              <p style="margin-bottom:0;">where the value of nodename is node</p>
            </td>

            <td data-label="Example Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e80 ">
              <p style="margin-bottom:0;">{path:{a:b}}</p>
            </td>

            <td data-label="Example Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e89 ">
              <p style="margin-bottom:0;">{node: {a:b}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e53 ">
              <p style="margin-bottom:0;">Removing the parent node of an object</p>
            </td>

            <td data-label="Send/Response JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e62 ">
              <p style="margin-bottom:0;">path</p>
            </td>

            <td data-label="Send/Response JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e71 ">
              <p>VlocityNoRootNode</p>
              <p style="margin-bottom:0;">(Not supported in Integration Procedures)</p>
            </td>

            <td data-label="Example Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e80 ">
              <p style="margin-bottom:0;">{path:{a:b}}</p>
            </td>

            <td data-label="Example Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e89 ">
              <p style="margin-bottom:0;">{a:b}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e53 ">
              <p style="margin-bottom:0;">Specifying the root node to drill down on instead of sending the entire JSON</p>
            </td>

            <td data-label="Send/Response JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e62 ">
              <p style="margin-bottom:0;">path</p>
            </td>

            <td data-label="Send/Response JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e71 ">&nbsp;</td>

            <td data-label="Example Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e80 ">
              <p style="margin-bottom:0;">{path:{a:b}}</p>
            </td>

            <td data-label="Example Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d59170e89 ">
              <p style="margin-bottom:0;">{path:{a:b}}</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To reparent the node of a JSON object:
    1. Set the **Path** to the node you are drilling down on.
    2. Enter the new node name into the **JSON Node** field.
2. To reparent the node and add a nested node:
    1. Set the **Path** to the node you are drilling down on.
    2. Enter the new node name into the **JSON Node** field, and enter a colon (:).
    3. After the colon, without leaving a space, enter the second JSON node name.
3. To reparent the node using merge field syntax:
    1. Set the **Path** to the node you are drilling down on.
    2. In the **JSON Node** field, enter a merge field that represents the new name, for example %NewNode%.
    3. Use a SetValues action or an input parameter on the Preview tab to test the merge field.
        
        For example, on the Preview tab, enter a **Key** of NewNode and a **Value** of **MightyNode**, click **Execute** and then look for `MightyNode` in the output JSON.
4. To write to a list item using merge field syntax:
    1. In the **Response JSON Node** field of a step, enter the path to the list node followed by a pipe character (`|`) and a merge field that represents the list item number, for example, ListNode|%item%.
    2. Use a SetValues action or an input parameter on the Preview tab to test the merge field.
        
        For example, on the Preview tab, enter a **Key** of item and a **Value** of 2, click **Execute**, and watch the step output appear as the second item in the list.
        
        If the step output node and the existing list item node match, the list item value is replaced. If they don't match, the step output node is added as a peer of the existing list item node.
5. To remove the parent node of an object:
    1. Set your **Path** to the node you are drilling down on.
    2. Set the **Node** to VlocityNoRootNode.
6. To specify the root node:
    1. Set the **Path** to the node you are drilling down on.
    2. Leave the **JSON Node** field blank.
7. To test the result of your transformation, open the Debug console:
    1. Preview the Omniscript in the Omniscript Designer and enter input that you need to transform.
    2. After the action containing the JSON transformation has run, click **Debug** to open the Debug console.
    3. In the Debug console, expand the action that is sending or receiving the transformed JSON.
    4. Expand the **Request** to see JSON that has been transformed by the **Send JSON Path** and **Send JSON Node**, or expand the **Response** to see JSON that has been transformed by the **Response JSON Path** and **Response JSON Node**.