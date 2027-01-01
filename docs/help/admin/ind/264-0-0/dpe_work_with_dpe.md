---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dc4a3cf6c132c701cc0d20bf61b29fd8b1af5bfa5140ad5a3085d67feb912cb
title: Work with Data Processing Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_work_with_dpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_work_with_dpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f064fbac6fea327845dfecf2f54d15fc20536057b4fe09740691f8c0eedfe283
description: Learn to create, activate, run, and delete Data Processing Engine definitions. Learn to monitor your Data Processing Engine definition runs and view the status of your definition runs. Also, learn best practices and troubleshooting tips.
products:
  - Cross Cloud
release: "264"
---
# Work with Data Processing Engine

Learn to create, activate, run, and delete Data Processing Engine definitions. Learn to monitor your Data Processing Engine definition runs and view the status of your definition runs. Also, learn best practices and troubleshooting tips.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

Use the Data Processing Engine [node canvas](https://help.salesforce.com/s/articleView?id=ind.dpe_the_node_canvas.htm&release=264.0.0&type=5 "The node canvas provides a visual representation of your definition’s nodes, so you can see how the nodes are related to one another. Each node type has a different color, and the icons indicate what the definition contains.") to add nodes to your Data Processing Engine definition. You can plan and create your definitions either in the CRMA or Data 360 runtimes. Activate and run your definitions using the builder or using Flows. Use Monitor Workflow Services to monitor your definition runs.

- **[Create a Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_create.htm&release=264.0.0&type=5)**  
    Manage complex data transformations and integrations in your org by using Data Processing Engine definitions.
- **[Add Data Source Nodes to Your Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_create_a_node.htm&release=264.0.0&type=5)**  
    Use the Data Source node to define the origin of the data that the definition must transform and process. Data sources can include objects, files, CRM Analytics datasets and the supported data source types differ based on the definition's runtime platform. Before you add transformation nodes in a definition, add the data sources. Every definition must have at least one data source node.
- **[Add Transformation Nodes to Your Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_create_transformation_nodes.htm&release=264.0.0&type=5)**  
    After you create and configure the source and target nodes, add additional nodes that specify how the source data in the data source node must be processed before the results are written to the writeback object node.
- **[Use Input Variables to Define Dynamic Processing Rules](https://help.salesforce.com/s/articleView?id=ind.dpe_define_input_variables.htm&release=264.0.0&type=5)**  
    Define flexible data processing rules by using input variables to define default values, filter records, and create formulas. To dynamically control the data filters and formulas at run time, create variables without values and use them to configure Filter and Formula nodes. During a definition run, specify variable values based on your specific requirements. For example, to filter opportunities above a certain value for different fiscal years, set a default value for the input variable and then update it when you run the definition.
- **[Add Writeback Object Nodes to Your Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_configure_writeback_object_node.htm&release=264.0.0&type=5)**  
    Add one or more writeback object nodes to your Data Processing Engine definition to write back the transformed results from your data source. Configure your writeback object node to select the appropriate target object based on the runtime where you plan to run your definition.
- **[View Reference Nodes](https://help.salesforce.com/s/articleView?id=ind.dpe_view_reference_nodes.htm&release=264.0.0&type=5)**  
    Select a node and view the details of other nodes that currently reference elements of it, such as node sources and mapped fields. These nodes that reference the selected node are known as reference nodes. If you make changes to a node, it’s helpful to know its reference nodes to anticipate any changes that need to be made to them, too.
- **[Validate Definition Design on the Data Processing Engine Builder with Data Preview](https://help.salesforce.com/s/articleView?id=ind.dpe_data_preview.htm&release=264.0.0&type=5)**  
    Validate definitions in increments as you keep adding nodes to it. Preview how data is transformed and passed on from one node to another without saving, activating, or running definitions multiple times to make them work as per your expectations. If nodes don't transform data as expected, use the data preview results to find and fix node configuration issues. You can simulate different runtime settings to verify whether the definition works for different data.
- **[Activate Data Processing Engine Definitions](https://help.salesforce.com/s/articleView?id=ind.dpe_activate.htm&release=264.0.0&type=5)**  
    Validate and enable your definition to run in your org after you've added and configured the data source, transformation nodes, and writeback object nodes
- **[Run Data Processing Engine Definitions](https://help.salesforce.com/s/articleView?id=ind.dpe_run_definitions.htm&release=264.0.0&type=5)**  
    Use a flow to run a definition on a schedule or as part of a business process. Developers use invocable actions, Metadata API, and Apex to run definitions.
- **[Monitor Data Processing Engine Definition Runs](https://help.salesforce.com/s/articleView?id=ind.dpe_monitor.htm&release=264.0.0&type=5)**  
    Monitor definition runs to review the status of your definition runs. On Monitor Workflow Services, you can analyze key details of definition runs such as count of records processed and written back, analysis of latest and previous runs, and reasons for the failure of the latest runs.
- **[Process Datasets in Near Real Time with On-Demand Processing](https://help.salesforce.com/s/articleView?id=ind.dpe_on_demand.htm&release=264.0.0&type=5)**  
    Process small to medium datasets in Salesforce and write back results as new or updated records without waiting for a scheduled window. Run near real-time data validations and ad hoc processing from Salesforce objects, context definitions, and CSV files by using on-demand definitions.
- **[Control Currency Conversion in Definitions](https://help.salesforce.com/s/articleView?id=ind.dpe_currency_conversion.htm&release=264.0.0&type=5)**  
    Choose how the Data Processing Engine handles currency fields when it processes multi-currency data. Convert all currency values to a single currency for consistent calculations, or keep each amount in its original currency to apply your own conversion logic. Set your preference once for a definition and run it the same way every time on the CRM Analytics or Data 360 runtime.
- **[Data Processing Engine Definition to Calculate Purchase Credit and Bonus (Example)](https://help.salesforce.com/s/articleView?id=ind.dpe_use_case.htm&release=264.0.0&type=5)**  
    Cloud Kicks provides a 5% year-end purchase credit to accounts based on their total effective orders that ended between January 1 and November 30. The salespeople associated with these orders are also rewarded with 0.5% of the total order amount as a bonus. The purchase credit and bonus are granted to the accounts and salespeople on December 1 each year.
- **[Track Your Data Processing Engine Usage](https://help.salesforce.com/s/articleView?id=ind.dpe_usage.htm&release=264.0.0&type=5)**  
    Data Processing Engine definition runs can process and write back data up to a specific size. If your Salesforce org reaches a daily or monthly limit, the definitions stop running.
- **[Share Data Processing Engine Definitions](https://help.salesforce.com/s/articleView?id=ind.dpe_package.htm&release=264.0.0&type=5)**  
    You can create Data Processing Engine definitions and share them with other Salesforce orgs using managed and unmanaged packages and change sets. Partners and independent software vendors (ISV) can create and share definitions with their customers.
- **[Customize Data Processing Engine Template Definitions](https://help.salesforce.com/s/articleView?id=ind.dpe_extend_definitions.htm&release=264.0.0&type=5)**  
    Customize an out-of-the-box Data Processing Engine (DPE) template definition to add data sources or nodes, adjust transformation logic, or support business calculations not included in the template.
- **[Delete a Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_delete.htm&release=264.0.0&type=5)**  
    Delete inactive Data Processing Engine definitions that you aren’t using. Before you delete a definition, make sure that it’s not referenced in any flow.
- **[Build Data Processing Engine Definitions in a JSON File](https://help.salesforce.com/s/articleView?id=ind.dpe_definition_json.htm&release=264.0.0&type=5)**  
    Build a Data Processing Engine definition in a JSON file and then upload it to the builder. You can also download the definition, make changes, and then upload the updated definition.
- **[Data Processing Engine Developer Resources](https://help.salesforce.com/s/articleView?id=ind.dpe_developer_resources.htm&release=264.0.0&type=5)**  
    You can create, activate, and run Data Processing Engine definitions programmatically by using APIs.