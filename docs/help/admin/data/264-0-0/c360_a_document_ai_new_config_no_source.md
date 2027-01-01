---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fba21c5790def4a7d00bb0c0a17296edc8919bf3d4d154c03b6f501d0ddf599
title: Create a Document Schema Configuration Without a Source Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_document_ai_new_config_no_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_new_config_no_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3a87edc664318179bd7cb2b6041cbbd69244c5f57bc9ee263357a81b74668e8
description: Configure a document schema to use in programmatic API workflows. Use the document schema builder to define a new document schema.
products:
  - Data 360
release: "264"
---
# Create a Document Schema Configuration Without a Source Object

Configure a document schema to use in programmatic API workflows. Use the document schema builder to define a new document schema.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d25229e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25229e67 ">To create Document AI configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25229e67 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

You can also create Document AI configurations using the [Data Cloud Connect API reference](https://developer.salesforce.com/docs/data/connectapi/references/spec?meta=postDocumentAIConfigExtractData).

**Before you begin**

- To use Document AI in Data Cloud 360, [turn on Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5) and [enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).
- Ensure that you’ve followed the unstructured data workflow and have created an unstructured data model object (UDMO) to reference your source files.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note When you create a schema configuration without a source object, Data Cloud doesn't create an output DLO as it doesn’t store any data when you use this option.

#### See Also

- [Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&release=264.0.0&type=5 "Document AI in Data 360 uses large language models (LLMs) to extract structured data from unstructured documents such as invoices, resumes, lab reports, and purchase orders.")

## Create a Document Schema Configuration

1. From the App Launcher, select Data Cloud.
2. Select **Process Content** | **Document AI** | **New**.
3. Select **Without a Source Object**.
4. In the document schema builder, select **Create Manually** and then select **Confirm**.
5. In the Outputs panel, select the Fields tab and then select **Add Field**.
6. Provide a name, API Name, and Category for the field.
7. (Optional) Add a prompt to provide Document AI with specific instructions about how to populate the field.
8. To add more fields, select **Add**.
9. In the Outputs panel, select the Tables tab, and then select **Add Table**.
10. Provide a Name, API Name, and Category for the table.
11. (Optional) Add a prompt to provide Document AI with specific instructions about how to populate the table.
12. Select the Columns tab, select **Add New Column**, and provide a name, API Name, and Category for the column.
13. Continue adding columns until the table is complete.
14. To configure more tables, select **Add New** and repeat the steps to add the table columns.
15. In the Outputs panel, select the Schema tab.
16. (Optional) Add a prompt to provide Document AI with global instructions that apply to the entire document. For example, you can set instructions to ignore specific sections or define a primary extraction language.
17. Select **Test** to verify the extraction results.
18. Select **Save Draft** to revisit your configuration later or **Publish** to activate your configuration.

Review the document schema configuration on the details page.

## Import a Document Schema Configuration from JSON

Instead of building a document schema from scratch, import a JSON file [exported](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_manage_configs.htm&release=264.0.0&type=5) from another org or environment to populate the output fields and tables.

1. From the App Launcher, select Data Cloud.
2. Select **Process Content** | **Document AI** | **New**.
3. Select **Without a Source Object**.
4. In the document schema builder, for the method to add fields and tables, select **Import from JSON** and then select **Next**.
5. Paste the exported JSON into the **JSON Schema** field and then select **Next**.
6. Deselect any fields or tables that you don't want to import.
7. Select **Insert**.
8. Select **Save Draft** to revisit your configuration later or **Publish** to activate your configuration.

You can view the document schema configuration on the details page.