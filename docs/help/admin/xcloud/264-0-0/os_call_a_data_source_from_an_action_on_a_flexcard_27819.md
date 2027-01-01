---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 383b0c58ba25cc73857c3208b0784e6672e2160a13300d3711127c0837596105
title: Get or Send Data from or to a Flexcard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_call_a_data_source_from_an_action_on_a_flexcard_27819.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_call_a_data_source_from_an_action_on_a_flexcard_27819.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdad6fea198ff104ab6dc1e3db0cd100c7c03f6ab2fa7a26dd73292ff160446b
description: Transfer data from or to a server by calling a data source. When Omnistudio receives the data, it adds it to the JSON data in the card's record object or to a data node that you specify. For example, populate a child Flexcard with data from its parent, or conditionally show messages from an API response.
products:
  - Omnistudio
release: "264"
---
# Get or Send Data from or to a Flexcard

Transfer data from or to a server by calling a data source. When Omnistudio receives the data, it adds it to the JSON data in the card's record object or to a data node that you specify. For example, populate a child Flexcard with data from its parent, or conditionally show messages from an API response.

1. After you select the data action type, set up data source information.
    
    See [Set Up a Data Source on a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_data_source_on_a_flexcard_35864.htm&release=264.0.0&type=5 "Configure how to retrieve the data that a Flexcard shows. Pull it directly from Salesforce objects with Omnistudio Data Mappers, Salesforce Object Query Language (SOQL) queries, and Salesforce Object Search Language (SOSL) searches. You can also use an external source with REST methods. For complex business processes, use the Apex remote method or Integration Procedures. If needed, set different data sources for the child and parent Flexcards. Then, choose where to publish the Flexcard.").
2. To skip updating the JSON data, select **Ignore Response**.
3. In Response Node, specify where to save the returned data:
    
    - If the request returns one object, enter record. Omnistudio inserts the data at the root of the card object.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84534e75">Returned Data</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84534e78">JSON Data</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Returned Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d84534e75 ">
                    <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="os_call_a_data_source_from_an_action_on_a_flexcard_27819__codeblock_zjj_db5_gcc"><a name="os_call_a_data_source_from_an_action_on_a_flexcard_27819__codeblock_zjj_db5_gcc"><!-- --></a><code>//One record returned
                     {
                     "Type": "Mechanical",
                     "Subject": "The watchamacallit is too high",
                     "Status": "Escalated",	
                     "Priority": "High",
                     "CaseId": "5003g000007WQHRAA4",
                     }
                  </code></pre>
                  </td>

                  <td data-label="JSON Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d84534e78 "><a name="os_call_a_data_source_from_an_action_on_a_flexcard_27819__image_akj_db5_gcc"><!-- --></a>
                    <div><img style="width:400px;" id="os_call_a_data_source_from_an_action_on_a_flexcard_27819__image_akj_db5_gcc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/flexcards_data_action_data_json_response_node_record1.png" alt="image"></div>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Returned Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d84534e75 ">
                    <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="os_call_a_data_source_from_an_action_on_a_flexcard_27819__codeblock_bkj_db5_gcc"><a name="os_call_a_data_source_from_an_action_on_a_flexcard_27819__codeblock_bkj_db5_gcc"><!-- --></a><code>//One array object returned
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
                     }</code></pre>
                  </td>

                  <td data-label="JSON Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d84534e78 "><a name="os_call_a_data_source_from_an_action_on_a_flexcard_27819__image_ckj_db5_gcc"><!-- --></a>
                    <div><img style="width:400px;" id="os_call_a_data_source_from_an_action_on_a_flexcard_27819__image_ckj_db5_gcc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/flexcards_data_action_data_json_response_node_record2.png" alt="image"></div>
                  </td>

                </tr>
              </tbody>
            </table>
    - If the request returns multiple records or to add the data to a new data node, enter an alphanumeric name with no spaces or special characters such as `caseList` or `caseList1`.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84534e148">Returned Data</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84534e151">JSON Data</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Returned Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d84534e148 ">
                    <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="os_call_a_data_source_from_an_action_on_a_flexcard_27819__codeblock_mhc_sb5_gcc"><a name="os_call_a_data_source_from_an_action_on_a_flexcard_27819__codeblock_mhc_sb5_gcc"><!-- --></a><code>//multiple records returned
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
                  </code></pre>
                  </td>

                  <td data-label="JSON Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d84534e151 "><a name="os_call_a_data_source_from_an_action_on_a_flexcard_27819__image_slq_sb5_gcc"><!-- --></a>
                    <div><img style="width:400px;" id="os_call_a_data_source_from_an_action_on_a_flexcard_27819__image_slq_sb5_gcc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/flexcards_data_action_data_json_response_node_name.png" alt="image"></div>
                  </td>

                </tr>
              </tbody>
            </table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    For sequential actions, Omnistudio uses the data stored in Response Node.
    
    To access the data, use the `{dataResponseNodeName.dataNode}` syntax.
    
    For example, if the response node name is `contactList`, then to return an error message from an `error` data node, enter `{contactList.error}`.
4. To confirm your request response, access the action debugger in preview, and then inspect these sections:
    - **response**: The requested data from the data action.
    - **records**: The records from the Flexcard's data source and all data actions that appended records to the JSON data.
    - **node**: The name of the response node that holds the data action records.
    - **ignoreResponse**: Indicator that you choose not to update the JSON data. If you select Ignore Response, the JSON data shows this parameter and sets it to `true`.
5. To confirm that Omnistudio added the records to the JSON data, in preview, expand the cards node, and then search for the response node name.

![Use Cases to Transfer Data by Using Flexcard Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_example.png)

Use Cases to Transfer Data by Using Flexcard Actions

- Send Account Cases Data to Child Flexcard
    1. On a parent Flexcard, create a data action that retrieves the case information with a response data node called `caseList`.
    2. On the child Flexcard, in Data Node, enter `{record.caseList}`.
- Display Messages from API Response
    1. Include the error message returned from a response in a text element, such as `{caseList.error}`.
    2. Add a condition on the element so that the Flexcard shows the text element only when an error message exists.