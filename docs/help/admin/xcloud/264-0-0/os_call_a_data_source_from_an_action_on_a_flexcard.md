---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0109bc252286850a87fcb0abcec9d761caf2962d0edf1a5ec2328b9da5bc9b14
title: Call a Data Source from an Action on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_call_a_data_source_from_an_action_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_call_a_data_source_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8883319013ab0e335428ff88634d4c7566c16b20fe77817229f9a0cad2c680b
description: For the managed package runtime, trigger a data source from an action to get data from a server or post data to a server. When data is fetched from the server, the incoming data is appended to the data JSON in the card's record object or to a data node you name. If you choose to send the request without getting a response from the server, the data JSON does not update. To confirm your request is sent successfully, in Preview, view the requested data in the Action Debugger's response.
products:
  - Omnistudio
release: "264"
---
# Call a Data Source from an Action on a Flexcard (Managed Package)

For the managed package runtime, trigger a data source from an action to get data from a server or post data to a server. When data is fetched from the server, the incoming data is appended to the data JSON in the card's record object or to a data node you name. If you choose to send the request without getting a response from the server, the data JSON does not update. To confirm your request is sent successfully, in Preview, view the requested data in the Action Debugger's **response**.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40270e49">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40270e49 ">
              <p style="margin-bottom:0;">Available beginning Winter '22.</p>
            </td>

          </tr>
        </tbody>
      </table>

Possible Use Cases:

- Use a Data action that populates a child Flexcard with the returned data. For example, create a Data action that gets a list of Account Cases and whose response data node is caseList. Populate a child Flexcard with the response data by entering {record.caseList} in its **Data Node** property field. See [Embed Flexcard Inside Another Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_embed_flexcard_inside_another_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, embed a reusable Flexcard as a child inside another Flexcard. The child Flexcard can have its own data source. Or, the parent can override the child's data source with its own data source. The parent can also pass specific data to the child, such as its recordId to use as the child's contextId.").
- Use a Data action to conditionally display messages from an API response. For example, display the error message returned from a response in a Text element, such as {caseList.error}. Then add a condition on the element so that the element displays only when an error message exists. See [Add Conditions to a Flexcard Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_conditions_to_a_flexcard_element.htm&release=264.0.0&type=5 "For the managed package runtime, display or hide data based on the value of a data field. For example, display an alert icon or supplemental text for escalated Cases. Apply conditions to any element listed in the Build panel of the Flexcard Designer.").

1. In the Flexcard Designer, drag an Action element from the Build panel to a state on the canvas.
2. Select **Data** as the **Action Type**.
3. From the **Data Source Type** dropdown, select a data source and configure its properties. See [Flexcards Data Source Reference (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_data_source_reference.htm&release=264.0.0&type=5 "For the managed package runtime, select from multiple data source types to retrieve data from a Salesforce object or an external database. Select a data source from the Setup panel in the Flexcard Designer, or when creating a Flexcard.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note For a Data action, the datasource's Input Map values can't be objects or arrays.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note Beginning Winter ‘23, SOSL Search and SOQL Query data sources are supported.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    For Omnistudio Data Mapper, select an **Interface Type** to filter the list of Data Mappers available in the **Interface Name** list. For a description of each **Interface Type**, see [Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptors.htm&release=264.0.0&type=5 "For the managed package runtime, a Data Mapper is a mapping tool that enables you to read, transform, and write Salesforce data. There are four types of Data Mapper: Turbo Extract, Extract, Transform, and Load.").
4. If you don't need a response from the server, such as in a simple notification, enable **Ignore Response**. When enabled, data is not appended to the data JSON, but you can view the response in Preview from the Acton Debugger's **response** section.
5. In **Response Node**, to specify where in the data JSON you want to save the returned data, enter one of the following:
    
    - If the request returns one object, enter record. The data is put into the root of the card object.
        
        ```
        //One record returned
        {
            "Type": "Mechanical",
            "Subject": "The watchamacallit is too high",
            "Status": "Escalated",	
            "Priority": "High",
            "CaseId": "5003g000007WQHRAA4",
        }
        ```
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_data_action_data_json_response_node_record1.png)
        
        ```
        //One array object returned
        {
            "contacts": [
             {
                "AccountId": "0013g00000AeI9fAAF",
                "Name": "Rose Gonzalez",
                "Birthdate": "1968-09-26",
                "CreatedDate": "2020-10-15T21:28:48.000+0000",
                "Phone": "(512) 757-6000",
                "Id": "0033g00000EXVKbAAP"
              },
              {
                "AccountId": "0013g00000AeI9fAAF",
                "Name": "Sean Forbes",
                "Birthdate": "1947-06-25",
                "CreatedDate": "2020-10-15T21:28:48.000+0000",
                "Phone": "(512) 757-6000",
                "Id": "0033g00000EXVKcAAP",
              }
            ]
        }
        ```
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_data_action_data_json_response_node_record2.png)
    - If the returned data is more than one record or you want to add the data to a new data node, enter an alphanumeric name with no spaces or special characters, such as caseList or caseList1.
        
        ```
        //multiple records returned
        [
            {
        	"Type": "Mechanical",
        	"Subject": "The watchamacallit is too high",
        	"Status": "Escalated",
        	"Priority": "High",
        	"CaseId": "5003g000007WQHRAA4"
            },
            {
        	"Type": "Structural",
        	"Subject": "The doodat wasn't properly set up",
        	"Status": "New",
        	"Priority": "Medium",
        	"CaseId": "5003g000007WQHQAA4"
            }
        ]
        ```
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_data_action_data_json_response_node_name.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Beginning Spring '22, to use the returned response in a sequential action, you must first save it in **Response Node**. See [Flexcards Sequential Actions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_sequential_actions.htm&release=264.0.0&type=5 "For the managed package runtime, enable an element or an event listener to execute sequential actions on a Flexcard. When there are multiple actions, the first action fires, completes, and then triggers the next action. You can use the response from the previous action to perform subsequent actions.").
6. To access the data, use the following syntax: `{dataResponseNodeName.dataNode}`. For example, if the **Response Node** name is contactList, and you want to return an error message from an error data node, use {contactList.error}.
7. To confirm your request response, click the Preview tab, click the Action Debugger tab, and perform the following tasks:
    
    1. Click a Data action on the canvas.
    2. Click the name of the action in the Action Debugger to reveal the following sections:
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_data_action_action_debugger.png)
    
    - **response**: Displays the requested data from the Data action.
    - **records**: Displays records fetched from the Flexcard's data source and all executed data actions that append records to the data JSON.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
        
        Note
        
        If you enable **Ignore Response**, **records** is not visible.
    - **node**: Displays the name of the node that holds the Data action records and defined in **Response Node**.
    - **ignoreResponse**: Visible and set to true when you enable **Ignore Response**.
8. To confirm that your data JSON updates, click Preview and perform the following tasks:
    
    1. Select a Data action on the canvas.
    2. In the Data JSON panel, click the **cards** node to reveal record data and select an **Object**.
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_data_action_data_json_cards_node.png)
    3. Look for the name of the node you entered in the **Response Node** field in Design view.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
        
        Important
        
        If you don't see the response node, go back to Design view to confirm that **Ignore Response** is not checked.