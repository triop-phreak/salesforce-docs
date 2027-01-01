---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9afe0b83782e536e19a7fc821fe8f60b218fae80c7ad09c96e257de5b1879a32
title: Omnistudio Data Mapper Turbo Action (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptor_turbo_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_turbo_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea0c3f3287053fdc4b922f3767095673daff383a91b60888aae9fac95212d787
description: For the managed package runtime, beginning with Vlocity Insurance and Health Spring '20, Invoke a Data Mapper Turbo Extract to retrieve data from a single Salesforce object. Unlike a standard Data Mapper Extract, a Data Mapper Turbo Extract doesn't support formulas or complex field mappings.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mapper Turbo Action (Managed Package)

For the managed package runtime, beginning with Vlocity Insurance and Health Spring '20, Invoke a Data Mapper Turbo Extract to retrieve data from a single Salesforce object. Unlike a standard Data Mapper Extract, a Data Mapper Turbo Extract doesn't support formulas or complex field mappings.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For a non-LWC Omniscript, you must create the Data Mapper Turbo Extract to be called before creating the Data Mapper Turbo Action. For an LWC Omniscript, if the Data Mapper Turbo Extract doesn't already exist, you can create it by clicking **Create New Data Mapper** immediately after dragging the Data Mapper Turbo Action into the Omniscript structure panel.

1. Drag the Data Mapper Turbo Action into the Omniscript's structure panel.
2. To select the Data Mapper Turbo Extract to be called, click in the **Data Mapper Interface** field and select from the list. You can type in the field to filter the list.
3. Provide any input parameters the Data Mapper Turbo Extract requires. Each **Data Source** field must match a Data Mapper Turbo Extract input parameter. Each **Filter Value** must match values in the sObject field to which the input parameter refers.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Data Mapper Turbo Extracts return objects in a nested array format.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/dataraptor_turbo_nested_node.png)
4. (Optional) In the **Response JSON Path** field, enter the name of the object returned in the Action's response. Append a | delimiter and a number to access the correct instance in the nested array. This enables Omniscripts to prefill elements.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319908e116">
                  <p style="margin-bottom:0;">Data Mapper Turbo Extract JSON Example</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319908e122">
                  <p style="margin-bottom:0;">Response JSON Path Example</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Data Mapper Turbo Extract JSON Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d319908e116 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "Account": [
    {
      "RecordTypeId": "0125w000001NgyvAAC",
      "Phone": "5105551223",
      "Name": "Aileen Lee",
      "Id": "0015w00002D8iCAAAZ"
    }
  ]
}</code></pre>
                </td>

                <td data-label="Response JSON Path Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d319908e122 ">
                  <p style="margin-bottom:0;">
                    <kbd>Account|1</kbd>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
5. (Optional) In the Response JSON Node field, enter VlocityNoRootNode. This ensures the object is not nested. See [Manipulate JSON with the Send/Response Transformations Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_manipulate_json_with_the_send_response_transformations_properties.htm&release=264.0.0&type=5 "For the managed package runtime, specify and transform the input and output JSON of Omniscripts or Integration Procedures with the Send and Response Transformation properties. The Send properties transform the input; the Response properties transform the output.").
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/dr_extract_response_transformations.png)
6. Preview the Omniscript to test the Data Mapper Turbo Action.

- **[Omnistudio Data Mapper Turbo Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_turbo_action_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, this page contains information on Data Mapper Turbo Action Properties.