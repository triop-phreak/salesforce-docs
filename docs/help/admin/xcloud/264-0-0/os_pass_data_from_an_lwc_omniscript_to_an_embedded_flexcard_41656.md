---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a33cc688ce5008c4e2463681eedf88dac0e5659e8f21f8fd5504e82056378bb5
title: Pass Data from an Omniscript to an Embedded Flexcard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_pass_data_from_an_lwc_omniscript_to_an_embedded_flexcard_41656.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_pass_data_from_an_lwc_omniscript_to_an_embedded_flexcard_41656.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3779c041f0fda82ae844cac46803a936dbe8ff1e2374384733aebac3ed2d4c4d
description: To populate data fields and perform actions on a Flexcard embedded in an Omniscript, you can pass data from an Omniscript's data JSON to the Flexcard. Embed a Flexcard inside an Omniscript with the Custom Lightning Web Component element.
products:
  - Omnistudio
release: "264"
---
# Pass Data from an Omniscript to an Embedded Flexcard

To populate data fields and perform actions on a Flexcard embedded in an Omniscript, you can pass data from an Omniscript's data JSON to the Flexcard. Embed a Flexcard inside an Omniscript with the Custom Lightning Web Component element.

There are three ways to pass data from the Omniscript to the embedded Flexcard:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66603e43">
                <p style="margin-bottom:0;">Options</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66603e49">
                <p style="margin-bottom:0;">Description</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d66603e43 ">
                <p style="margin-bottom:0;">Pass a set of records</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66603e49 ">
                <p style="margin-bottom:0;">Use the <strong class="uicontrol">records</strong> global context variable to map data from
                  the LWC Omniscript to an embedded Flexcard.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d66603e43 ">
                <p style="margin-bottom:0;">Pass the recordId</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66603e49 ">
                <p style="margin-bottom:0;">Pass the <strong class="uicontrol">recordId</strong> global context variable from the LWC
                  Omniscript to the Flexcard.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d66603e43 ">
                <p style="margin-bottom:0;">Pass a parent object</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66603e49 ">
                <p style="margin-bottom:0;">Pass a Parent object containing parent attributes to the Flexcard from the LWC
                  Omniscript. The Omniscript is the parent of the embedded Flexcard. The
                  <strong class="uicontrol">Parent</strong> global context variable, such as
                  <kbd>{Parent.Id}</kbd>, must be used in the Flexcard where the merge
                  field is supported.
                </p>
              </td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

To update the Flexcard whenever the passed-in Omniscript data changes, add a **Property Name** of listen-os-data-change and a **Property Source** of true to the Omniscript's Custom LWC element properties for the Flexcard.

- **[Map Data from an LWC Omniscript to an Embedded Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_pass_data_from_an_lwc_omniscript_to_an_embedded_flexcard_41656.htm&release=264.0.0&type=5)**  
    After embedding a Flexcard inside an LWC Omniscript, map records from the Omniscript to data fields in the Flexcard. For example, populate a list of Flexcards from an array in an Omniscript. In this scenario, the Flexcard uses data from the Omniscript instead of its own data source.
- **[Pass the RecordId from an Omniscript to Run a Query on a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_pass_data_from_an_lwc_omniscript_to_an_embedded_flexcard_41656.htm&release=264.0.0&type=5)**  
    Pass the **recordId** context variable from an LWC Omniscript to an embedded Flexcard to run a query on the Flexcard. The query returns the data that populates the Flexcard data fields and actions.
- **[Pass a Parent Object from an LWC Omniscript to Run a Query on a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_pass_data_from_an_lwc_omniscript_to_an_embedded_flexcard_41656.htm&release=264.0.0&type=5)**  
    Pass a Parent object from the LWC Omniscript to the Flexcard. The LWC Omniscript is the parent of the embedded Flexcard. The **Parent** context variable must be used in the Flexcard where merge fields are supported, such as {Parent.Id}.

## Map Data from an LWC Omniscript to an Embedded Flexcard

After embedding a Flexcard inside an LWC Omniscript, map records from the Omniscript to data fields in the Flexcard. For example, populate a list of Flexcards from an array in an Omniscript. In this scenario, the Flexcard uses data from the Omniscript instead of its own data source.

The data fields on the LWC Omniscript must exist in the Flexcard even if the values are empty. For example, if your Omniscript data JSON has Id, Name, Email, and Phone fields, these field names must exist even if the value of Email or any other fields are empty in the data source of the embedded Flexcard.

1. In your org, go to the Flexcards tab and click a version of a Flexcard to open the Flexcard Designer. Or, create a new Flexcard. See [Create a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard_25432.htm&release=264.0.0&type=5 "Create a Flexcard by specifying a unique name and author. Optionally, save the Flexcard as a child card to embed it in other Flexcards. In the designer for a managed package, you can also configure its data sources and test parameters.").
2. In the Setup panel, select and configure the data source with data fields you want the Omniscript to map.
    
    For example, if your data source is an Omnistudio Data Mapper that gets a list of Accounts, confirm that the Data Mapper Output fields selected include the fields that your Omniscript data JSON maps to. If your Omniscript data JSON has a Name field, so should the Output from the Data Mapper, and so on.
3. Click **Save & Fetch**.
4. From the Build panel, add elements such as Fields, Datatables, and so on onto the canvas. See [Add Elements to a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_add_elements_to_a_flexcard_25561.htm&release=264.0.0&type=5 "Build your card by dragging elements into a state on the canvas. Add data fields, display, and input elements to your Flexcard. Show data generated dynamically from the Flexcard’s data source, or add static information. Rearrange, clone, delete, and adjust the widths of your elements as needed. Style an element and configure its properties in the Flexcard designer.").
5. In the Setup panel, check **Omniscript Support**.
6. Click **Activate**.
7. Embed your Flexcard in an LWC Omniscript with the Custom LWC element in the LWC Omniscript Designer.
8. In the **Custom Lightning Web Component Properties** section of the Properties panel, add parent-data as the **Property Name**, and set the **Property Source** value to true.
9. Click **\+ Add New Property**.
10. Enter records as the **Property Name**, and in the **Property Source** field, enter the object in the data JSON that lists records that map to the records in your Flexcard. Enter the object as a merge field using Omniscript merge field syntax, such as `%objectname%`.
    
    For example, if your list of records is stored in a JSON object called accounts, enter %accounts%.
    
    To avoid Flexcard loading issues, don’t use the merge field syntax to reference a custom LWC. For example, if the name of the LWC is customlwc1, don’t use %customlwc1%.
11. Click **Activate**.
12. Click **Preview** to preview the Flexcard inside the LWC Omniscript.

## Pass the RecordId from an Omniscript to Run a Query on a Flexcard

Pass the **recordId** context variable from an LWC Omniscript to an embedded Flexcard to run a query on the Flexcard. The query returns the data that populates the Flexcard data fields and actions.

For example, if your Flexcard has an Omnistudio Data Mapper that gets Account Cases, the fields and actions get updated based on the value of the recordId set in the LWC Omniscript data JSON. If you use the {recordId} merge field in your Flexcard such as in an SOQL query or a Text element, that data that relies on that merge field is also updated based on the recordId coming from the LWC Omniscript data JSON.

1. In your org, go to the Flexcards tab and click a version of a Flexcard to open the Flexcard Designer. Or, create a new Flexcard. See [Create a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard_25432.htm&release=264.0.0&type=5 "Create a Flexcard by specifying a unique name and author. Optionally, save the Flexcard as a child card to embed it in other Flexcards. In the designer for a managed package, you can also configure its data sources and test parameters.").
2. Configure your data source if you haven't already. See [Set Up a Data Source on a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_data_source_on_a_flexcard_35864.htm&release=264.0.0&type=5 "Configure how to retrieve the data that a Flexcard shows. Pull it directly from Salesforce objects with Omnistudio Data Mappers, Salesforce Object Query Language (SOQL) queries, and Salesforce Object Search Language (SOSL) searches. You can also use an external source with REST methods. For complex business processes, use the Apex remote method or Integration Procedures. If needed, set different data sources for the child and parent Flexcards. Then, choose where to publish the Flexcard.").
3. Add data elements such as Fields, Actions, and so on, from the Build panel onto the canvas. See [Add Elements to a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_add_elements_to_a_flexcard_25561.htm&release=264.0.0&type=5 "Build your card by dragging elements into a state on the canvas. Add data fields, display, and input elements to your Flexcard. Show data generated dynamically from the Flexcard’s data source, or add static information. Rearrange, clone, delete, and adjust the widths of your elements as needed. Style an element and configure its properties in the Flexcard designer.").
4. In the Setup panel, check **Omniscript Support**.
5. Click **Activate**.
6. Embed your Flexcard in an LWC Omniscript with the Custom LWC element in the LWC Omniscript Designer. See [Embed Flexcards in an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_embed_flexcards_in_an_omniscript_24124.htm&release=264.0.0&type=5 "Embed a Flexcard Lightning Web Component in an Omniscript by using the Custom LWC element. Flexcards can receive data from the Omniscript and perform any action available in the Flexcard.").
7. In the **Custom Lightning Web Component Properties** section of the Properties panel, add record-id as the **Property Name**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    Because the Property Name is an HTML attribute, it must be written in kebab case, with words separated by a dash. See [Property and Attribute Names](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.js_props_names).
8. Set the **Property Source** to a JSON node that contains a recordId. Use Omniscript merge field syntax, such as `%nodename%`, to enter the node as a merge field.
    
    For example, if your recordId is stored in a JSON node called ContextId, enter %ContextId%.
    
    To avoid Flexcard loading issues, don’t use the merge field syntax to reference a custom LWC. For example, if the name of the LWC is customlwc1, don’t use %customlwc1%.
9. Click **Activate**.
10. Click **Preview** to preview the Flexcard inside the Omniscript.

## Pass a Parent Object from an LWC Omniscript to Run a Query on a Flexcard

Pass a Parent object from the LWC Omniscript to the Flexcard. The LWC Omniscript is the parent of the embedded Flexcard. The **Parent** context variable must be used in the Flexcard where merge fields are supported, such as {Parent.Id}.

The parent object in the Omniscript data JSON can be named anything as long as it is an object with fields that match the name of the parent attribute that you want the Omniscript to look for in the Flexcard. For example, the JSON object name can be parent or account, such as `"parent" : {"Id" : "1234567"}` or `"account" : {"Id" : "1234567"}`.

1. In your org, go to the Flexcards tab and click a version of a Flexcard to open the Flexcard Designer. Or, create a new Flexcard. See [Create a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard_25432.htm&release=264.0.0&type=5 "Create a Flexcard by specifying a unique name and author. Optionally, save the Flexcard as a child card to embed it in other Flexcards. In the designer for a managed package, you can also configure its data sources and test parameters.").
2. Configure your data source if you haven't already in Step 1. See [Set Up a Data Source on a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_data_source_on_a_flexcard_35864.htm&release=264.0.0&type=5 "Configure how to retrieve the data that a Flexcard shows. Pull it directly from Salesforce objects with Omnistudio Data Mappers, Salesforce Object Query Language (SOQL) queries, and Salesforce Object Search Language (SOSL) searches. You can also use an external source with REST methods. For complex business processes, use the Apex remote method or Integration Procedures. If needed, set different data sources for the child and parent Flexcards. Then, choose where to publish the Flexcard.").
3. Add data elements such as Fields, Datatables, and so on, from the Build panel onto the Canvas.
4. Add a **{Parent}** merge field, such as {Parent.Id}, in your Flexcard where merge fields are supported such as in an SOQL query, a Text element, an Input Parameter, and so forth.
5. In the Setup panel, check **Omniscript Support**.
6. Click **Activate**.
7. Embed your Flexcard in an LWC Omniscript with the Custom LWC element in the LWC Omniscript Designer. See [Embed Flexcards in an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_embed_flexcards_in_an_omniscript_24124.htm&release=264.0.0&type=5 "Embed a Flexcard Lightning Web Component in an Omniscript by using the Custom LWC element. Flexcards can receive data from the Omniscript and perform any action available in the Flexcard.").
8. In the **Custom Lightning Web Component Properties** section of the Properties panel, add parent-attribute as the **Property Name**, and set the **Property Source** to the parent JSON object that contains parent attributes. Use Omniscript merge field syntax, such as `%objectname%`, to enter the node as a merge field.
    
    For example, if your parent object is stored in a JSON object called account, enter %account%.
    
    To avoid Flexcard loading issues, don’t use the merge field syntax to reference a custom LWC. For example, if the name of the LWC is customlwc1, don’t use %customlwc1%.
9. Click **Activate**.
10. Click **Preview** to preview the Flexcard inside the Omniscript.

#### See Also

- [Download a Sample Data Pack that Passes Data from an Omniscript to a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_download_a_sample_datapack_that_passes_data_from_an_lwc_omniscript_to_a_flexcard_41870.htm&release=264.0.0&type=5 "Download a sample data pack that demonstrates how to pass data from an Omniscript to a Flexcard. Import the DataPack to your org.")