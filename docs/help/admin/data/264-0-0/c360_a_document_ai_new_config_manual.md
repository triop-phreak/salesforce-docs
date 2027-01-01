---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1a2248dd63db823b10cf77adfaa63b22773adb19fd9e898923dac96da583456
title: Create a Document Schema Configuration Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_document_ai_new_config_manual.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_new_config_manual.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 487b28b429f11a71f13f03db7368feb8b225ec093f766f503b9e62aaaa1872cb
description: Configure a document schema to represent data extracted from your source files into a Data Lake Object (DLO). Use the document schema builder to manually define the structure of the document schema by adding fields and tables.
products:
  - Data 360
release: "264"
---
# Create a Document Schema Configuration Manually

Configure a document schema to represent data extracted from your source files into a Data Lake Object (DLO). Use the document schema builder to manually define the structure of the document schema by adding fields and tables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d76045e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76045e69 ">To create Document AI configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76045e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

If you choose, you can create Document AI configurations using the Data Cloud Connect API. See the [Data Cloud Connect API reference](https://developer.salesforce.com/docs/data/connectapi/references/spec?meta=postDocumentAIConfigExtractData) for details.

**Before you begin**

- To use Document AI in Data Cloud 360, [turn on Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5) and [enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).
- Ensure that you've followed the unstructured data workflow and have created an unstructured data model object (UDMO) to reference your source files.

#### See Also

- [Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&release=264.0.0&type=5 "Document AI in Data 360 uses large language models (LLMs) to extract structured data from unstructured documents such as invoices, resumes, lab reports, and purchase orders.")

## Create an output DLO

Configure an output DLO to represent the schema definition of the data extracted from your source file.

1. From the App Launcher, select Data Cloud.
2. Click **Process Content** | **Document AI** | **New**.
3. Click **From a Source Object**.
4. Select the UDMO that contains the documents you want to process.
    1. To process files from an existing source, select a UDMO that contains documents for processing, and click **Next**.
    2. To process files ingested through the Salesforce CRM connector, select the **Content Document Version** UDMO.
        
        Choose the CRM object whose file attachments you want to process, such as Account or Contact, and click **Save**. The available objects come from your Content Document Relationship records.
5. Use the toggles to select which file types are available for your document schema configuration, and click **Next**.
6. Select which LLM you want to use, and click **Next**.
7. On the Configure a Data Lake Object page, click **Add**.
8. Click From Scratch, and in the New Data Lake Object dialog, supply values for the DLO Name and API Name, and then click **Next**.

## Add Fields to Extract

Configure the fields to extract and define the structure of the document schema.

1. In the document schema builder, click **Create Manually** and then click **Confirm**.
2. In the Outputs panel, select the Fields tab and then click **Add Field**.
3. Provide a name, API Name, and Category for the field.
4. To add more fields, click **Add**.
5. Click **Test** and verify the results of the extraction.
6. Select **Save Draft** to revisit your configuration later or **Publish** to activate your configuration.

## Add Tables to Extract

Configure the tables to extract.

1. In the Outputs panel, select the Tables tab.
2. Click **Add Table**.
3. Provide a name, API Name, and Category for the table.
4. Click the Columns tab, click **Add New Column**, and provide a name, API Name, and Category for the column.
5. Continue adding columns until the table is complete.
6. To configure more tables, click **Add New** and repeat the steps to add the table columns.
7. Click **Test** and verify the results of the extraction.
8. Select **Save Draft** to revisit your configuration later or **Publish** to activate your configuration.

You can view the document schema configuration on the details page. To instead populate the schema from a JSON file, review [Import a Document Schema Configuration from JSON](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_new_config_no_source.htm&release=264.0.0&type=5).

#### See Also

- [Document AI Example Schemas](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_schema_ref.htm&release=264.0.0&type=5 "The following prompts are JSON-formatted schemas that you can use when creating an Document AI configuration in Data 360. Use these examples as starting points, or modify them for your specific use cases.")
- [Manage Document AI Configurations](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_manage_configs.htm&release=264.0.0&type=5 "View, edit, publish, export, and rebuild Document AI configurations. Package Document AI configurations in data kits. Save Document AI configurations as drafts, and refine your extraction schemas over multiple sessions.")