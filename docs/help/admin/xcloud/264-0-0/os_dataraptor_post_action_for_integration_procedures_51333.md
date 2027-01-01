---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: add7c3f564e717b07b29c65ddf41bc456d22dafb11f87ada0d6e08d49ad8c0d2
title: Omnistudio Data Mapper Post Action for Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptor_post_action_for_integration_procedures_51333.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_post_action_for_integration_procedures_51333.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc2bd8d6bb41cd161b30add8e773dd0eb794ac8090dffcc5da02f9a1859ba46c
description: The Data Mapper Post Action calls a Data Mapper Load (post) to write data to Salesforce.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mapper Post Action for Integration Procedures

The Data Mapper Post Action calls a Data Mapper Load (post) to write data to Salesforce.

For Integration Procedure examples that include at least one Data Mapper Post Action, see [Work with Data and Lists](https://help.salesforce.com/s/articleView?id=xcloud.os_ips_work_with_data_and_lists.htm&release=264.0.0&type=5 "Use Integration Procedures to read, write, and transform complex, hierarchical data from Salesforce objects and other sources. Use actions to work with data, and blocks to process it.") and [Handle Errors by Using a Try-Catch Block](https://help.salesforce.com/s/articleView?id=xcloud.os_handle_errors_using_try_catch_blocks_49845.htm&release=264.0.0&type=5 "Handle errors in Integration Procedures by using Try-Catch Blocks. A Try-Catch Block lets you \"try\" running the steps inside it and then \"catch\" the error if a step fails.").

Although a Data Mapper post action primarily creates or updates sObjects, it also produces JSON output, which you can view in the Debug log on the Preview tab. This is important when subsequent Integration Procedure steps must reference the sObjects.

In the JSON response returned by a Data Mapper post, node names are appended with the sequence number of the Data Mapper step that created them. For example:

```
{
  "Contact_1": [{
    "Id": "0036A000002PeaAQAS",
    "LastName": "Smith",
    "UpsertSuccess": true
  }],
  "Attachment_2": [{
    "Id": "00P6A000000EJ3RUAW",
    "Name": "angular-route.min.js",
    "ParentId": "0036A000002PeaAQAS",
    "UpsertSuccess": true
  }]
}
```

Data Mapper Post Action output, which can be viewed in the Debug log on the Preview tab, allows other steps in the Integration Procedure to access and use the IDs and other details of the processed sObjects.

If the Data Mapper name is CreateContact, you can reference the Id of Contact\_1 in the example using the merge field `%CreateContact:Contact_1:Id%`.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68423e70">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68423e76">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d68423e70 "><a name="os_dataraptor_post_action_for_integration_procedures_51333__ul_c2v_4kk_gcc"><!-- --></a>
            <ul id="os_dataraptor_post_action_for_integration_procedures_51333__ul_c2v_4kk_gcc">
              <li>Data Mapper Name</li>

              <li>Data Mapper Interface (If you’re using the designer on a managed package)</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68423e76 ">
            <p style="margin-bottom:0;">Name of Data Mapper Post</p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_dataraptors_45587.htm&release=264.0.0&type=5 "Use Omnistudio Data Mappers to declaratively retrieve, write, and modify data between Salesforce and other Omnistudio components. While you can process data with custom code (such as Apex classes), Omnistudio Data Mappers are faster to build, easier to update, and simpler to manage. They’re also reusable, helping you to move solutions quickly from development to production.")