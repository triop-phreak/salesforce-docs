---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3db78c5e89242483ced674781af0bc1ae141b21180272133172456a64537a56a
title: Sample Apex Code for Server-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_sample_apex_code_for_server_side_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_sample_apex_code_for_server_side_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df4c38feee651028583acfd1f4268d7e8294807f82e4116a9340a79fcae21aeb
description: Here's a sample code for creating an Apex class that creates a DocumentGenerationProcess instance.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Sample Apex Code for Server-Side Document Generation

Here's a sample code for creating an Apex class that creates a DocumentGenerationProcess instance.

```
public class TestSFDCDGP {
    public static void createDocumentGenerationProcessRequest() {
        String requestText = '{"templateContentVersionId":"06801000001tzU5AAI","title":"NewDocDemo","keepIntermediate":true}';
    	String type = 'GenerateAndConvert';
        String tokenData = '{"contract_start_date":"2020-07-07","contract_term":"12","contract_generation_user":"Sriram","contract_generation_date":"2020-07-07"}';
    	DocumentGenerationProcess request = new DocumentGenerationProcess();
        request.Type = type;
        request.RequestText = requestText;
        request.ReferenceObject = '0010100000RhXxBAAV';
        request.TokenData = tokenData;
        insert request;
    }
}
```

The required input parameters include:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126905e39">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126905e45">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d126905e39 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">requestText</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d126905e45 ">
            <ul>
              <li>
                <p>
                  <strong class="uicontrol">templateContentVersionId</strong>: The content version ID of
                  the document template that you want to use.
                </p>
              </li>

              <li>
                <p>
                  <strong class="uicontrol">title</strong> [optional]: The title for the generated
                  document. For example, NewDocDemo.
                </p>
              </li>

              <li>
                <p>
                  <strong class="uicontrol">keepIntermediate</strong>: true. When set to
                  <strong class="uicontrol">true</strong>, the system persists the generated intermediate
                  Word document and the final PDF document.
                </p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d126905e39 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">type</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d126905e45 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">GenerateAndConvert</strong>: Generates a Word document and
              creates a PDF document.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d126905e39 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">tokenData</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d126905e45 ">
            <p style="margin-bottom:0;">Stores the JSON key-value pair that’s used as an input for server-side
              document</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d126905e39 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">ReferenceObject</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d126905e45 ">
            <p style="margin-bottom:0;">Indicates the object to which the generated document is attached. In this
              example, the Account ID is the reference object. So the generated document is
              saved in the Notes and Attachments section of the account.</p>
          </td>

        </tr>
      </tbody>
    </table>