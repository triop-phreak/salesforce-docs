---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ba565afbe7adea5142efdaa39ee3e7930e4ea7be007699382cc82e8cfb26ae4
title: Create a Data Pipeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_data_pipelines_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5766005e4e527a0728d66395db73a424a7aaa62a57d87287fc559a3070549186
description: Build a data pipeline by using a block-based builder. You extract data from sources, shape it by using component blocks, and format it into an event log by using a process log block.
products:
  - Data 360
release: "264"
---
# Create a Data Pipeline

Build a data pipeline by using a block-based builder. You extract data from sources, shape it by using component blocks, and format it into an event log by using a process log block.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d13455e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13455e55 ">To create a data pipeline:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13455e55 ">Edit data pipelines permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13455e55 ">To connect Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13455e55 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note If you haven't connected Regrello or Salesforce Clouds to your instance, those specific pipeline options aren't available.

## Extract Data

Extract one or more datasets to use in your pipeline.

1. In the Apromore Portal, click **Pipelines**.
2. To add a pipeline, click **Add pipeline** and select **From scratch** from the dropdown menu.
3. In the **Create pipeline from scratch** window, add a pipeline name and an optional description.
    
    A new tab opens with an empty canvas.
4. To add a dataset, click **Add +**.
5. To add a local file, click **Upload file** and select a CSV file.
6. To add a dataset from Data 360, click **Data Cloud**. Choose the files, and click **Select**.
7. Preview data to verify the column headers and click **Upload all**.
    
    With access to Data 360, connect to external sources and extract their data. Then bring that data into Apromore by using the Data 360 connector.
    
    Source file names support only alphanumeric characters and underscores. Apromore converts spaces to underscores and ignores other characters.

## Add a Component Block

A component block is where you clean, reshape, and combine your raw data. Add at least one component block to your pipeline to bridge your extracted datasets with the final process log. Within a block, you can apply merge operators and transform rules. Chain multiple component blocks together in a single pipeline to build complex data flows.

Extract at least one dataset before you add a component block. A component block bridges your extracted datasets with the final process log. You can chain multiple component blocks in a single pipeline to build complex data flows.

1. To add your first component block, in the pipeline canvas click **Add block**, and select **Component**.
2. Hover over the component block to rename, delete, or edit it.
3. In the component editor, click the **+** icon to select your datasets. To combine more data, add more components or data pipelines, and then merge the data.
4. Use the **Transform** tab to apply rules and map columns.

## Merge Data

Combine two or more datasets to consolidate your data sources. To clean or reshape a single dataset, skip this step and go to Transform Data.

Merge when you build an event log from more than one source. Transform to map your source columns to event log fields and clean or reshape the data. For the available merge types, conditions, and transformations, see [Merge and Transform Operations](https://help.salesforce.com/s/articleView?id=data.pi_connect_merge_transform.htm&release=264.0.0&type=5 "When you build an event log from a data pipeline, you merge datasets with a join or append, and you transform columns with rules. Know how each merge type combines data and how a rule applies a condition and a transformation to a column, so that you choose the right operation for your data.").

1. Open a component block. To perform a merge, add at least two datasets to the merge canvas. You can't connect the same dataset multiple times in one component block.
2. Add your first dataset to the canvas by using one of these methods:
    - From the dataset panel, click the **+** icon.
    - Drag and drop the dataset onto the canvas.
    - Right-click the empty canvas and select a dataset.
3. Add your second dataset to the canvas.
    - To merge manually, add the second dataset and draw a line from one dataset to the other to trigger the merge operator window.
    - To merge automatically, hover over the first dataset already on your canvas, click the **+** icon, and select the second dataset from the list. The datasets connect automatically, and the configure merge operator window opens.
4. In the configure merge operator window, select an operator from the **Operator** dropdown list.
    
    For the available merge types, conditions, and transformations, see [Merge and Transform Operations](https://help.salesforce.com/s/articleView?id=data.pi_connect_merge_transform.htm&release=264.0.0&type=5 "When you build an event log from a data pipeline, you merge datasets with a join or append, and you transform columns with rules. Know how each merge type combines data and how a rule applies a condition and a transformation to a column, so that you choose the right operation for your data.").
5. Review the merge operation data in the **Preview merge operation** section.
6. Save your changes.

## Transform Data

Apply operations to map, clean, and reshape your data inside a component block. Transform a single dataset or the output of datasets that you already merged.

1. In the component editor, click **Transform**.
2. Select the columns to include in your output.
    
    - To add a specific column, click the **+** icon. Each additional click adds a duplicate column.
    - To add all columns from a dataset, click the **+** icon next to the dataset name.
    - To edit a column name, click the pencil icon or double-click the column header.
    - To remove a column, click the **X** icon.
    - To reset the table, click **Clear all**.
    - To add a new column, click **Add new**, enter a name, and then click **Create**.
3. To add a rule to a column, click **Function** in the column row.
4. Select **Direct** to apply an operation directly, or select **Conditional** to build an IF/ELSE rule.
    
    For the available operations, see [Merge and Transform Operations](https://help.salesforce.com/s/articleView?id=data.pi_connect_merge_transform.htm&release=264.0.0&type=5 "When you build an event log from a data pipeline, you merge datasets with a join or append, and you transform columns with rules. Know how each merge type combines data and how a rule applies a condition and a transformation to a column, so that you choose the right operation for your data.").
5. Click **Apply** on the main canvas to save all your component changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note If your data contains null values in the Case ID or Activity columns, the pipeline doesn't fail. Instead, Apromore skips those rows as corrupted data and displays a warning report in the portal.

## Add a Process Log Block

Connect the process log block to the final component in your pipeline. Tag the required semantic columns, so Apromore can format your event log.

1. Hover over the final component block, click the **+** icon, and select **Process Log**.
2. Click the process log block to edit it.
3. Tag the required columns. Set **Case ID** to **Case**, **Activity** to **Activity**, and **End\_Time** to **End Timestamp**. The End Timestamp is mandatory.
    
    If you haven't connected the process log block to a component, you can't access the tagging option.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note Make sure that column names in the source data are unique. If two columns share the same name, rename one before tagging.
4. (Optional) Tag additional event or case attributes, such as **Loan\_Amount** or **Country**.
5. To save the changes, click **Apply**.
6. To run the pipeline immediately, enter a name in the **Log name** field and click **Upload log**.
7. To schedule the pipeline to run automatically, click **Schedule pipeline** in the top right toolbar.