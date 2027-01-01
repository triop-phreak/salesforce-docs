---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 369cbff4843dcfb06f41d4afcf9aa7d4d98a30362ce981d0f1c6e5d7b3f9be36
title: Import or Copy a Large Dataset Using an External File as the Source
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_update_a_list_or_data_extension_using_an_external_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_update_a_list_or_data_extension_using_an_external_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c51bcaebbdcfa9981b27aa8eddacb09e21221a7ca48980fd239afdb644c777bf
description: Use an external file with the Automation Studio Data Copy or Import (formerly Import File) activity to update a list or data extension.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Import or Copy a Large Dataset Using an External File as the Source

Use an external file with the Automation Studio Data Copy or Import (formerly Import File) activity to update a list or data extension.

1. From the Activities page, click **Create Activity**.
2. Select **Data Copy or Import**.
3. Click **Create New Copy or Import Definition**, and provide the details.
    
     
    | Property | Details |
    | --- | --- |
    | Name | Enter a unique name. |
    | Description | Identify the activity so that others using the account know what it is. |
    | External Key | Enter a value that uniquely identifies the activity when using the API. |
    | Notification Settings | To receive notifications for this activity, enter an email address. |
4. Select **File Location** as your data source and the file that you want to import. Configure the import settings.
    
     
    | Property | Details |
    | --- | --- |
    | File Location | Choose an existing external public cloud or FTP file location. |
    | File Naming Pattern | Enter the name of the import file. You can use a dynamic file naming pattern based on date and timestamp. |
    | Date Format | Select the import file’s date format. |
    | Delimiter | Select the import file’s delimiter type. If you select **Respect double quotes ('') as a text delimiter**, a quotation mark is interpreted as a delimiter. |
    | Bad Data Behavior | If you select this option, a file containing bad or invalid data is emailed to the address that receives notifications for this import activity. If the file is larger than 25 MB, it’s added to your FTP folder instead. |
    | Skip import if last import occurred | Select to not import the file if it was imported within the specified time period. |
    | Fail import if file is older | Use when files are frequently added to the file location and you want to always import the most recent file. |
    | System Buffer | Add a buffer of 1 or more hours between activities in an automation. |
    | Blank File Behavior | Choose how to handle empty files. |
5. Select a data extension or a subscriber list as the destination for the imported data.
6. Select how the import writes data to the destination. Unless you choose to overwrite on import, your file must have at least one primary key column.
    
     
    | Data Action | Details |
    | --- | --- |
    | Add Only | New data is added to the destination, and existing data isn’t updated. |
    | Update Only | Existing data is updated in the destination, and new data is ignored. |
    | Add and Update | New data is added to the destination, and existing data is updated. |
    | Overwrite (Data Extensions Only) | All data in the destination is replaced with data from the import file. You can’t recover overwritten data. |
7. Select how the data is mapped to your destination.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7107e335">Mapping Option</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7107e338">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Mapping Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d7107e335 ">Map by Header Row</td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d7107e338 ">Each column header in the import file must
                  match the column name in the destination. </td>

              </tr>
              <tr class="">
                <td data-label="Mapping Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d7107e335 ">Map by Ordinal</td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d7107e338 ">
                  <p>The first column in the destination is
                    updated with the first column in the import file.
                    This pattern continues for each column in the
                    import file until all columns have been parsed. </p>
                  <ul>
                    <li>When importing into a subscriber list, column
                      numbers must start at 0.</li>
                    <li>When importing into a data extension, column
                      numbers must start at 1.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Mapping Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d7107e335 ">Map Manually</td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d7107e338 ">Each column header in the import file is
                  mapped according to a sample file that you
                  provide.</td>

              </tr>
            </tbody>
          </table>
8. Review and save your activity.

- **[Considerations When Importing a File](https://help.salesforce.com/s/articleView?id=mktg.mc_as_use_an_import_activity.htm&release=264.0.0&type=5)**  
    Use an external file to update a subscriber list or data extension in Automation Studio. During the process, you also create an import definition to configure the Data Copy or Import (formerly Import File) activity’s behavior while running. The activity uses the import definition each time it runs.

#### See Also

- [Filename Patterns Reference](https://help.salesforce.com/s/articleView?id=mktg.mc_as_filename_patterns_reference.htm&release=264.0.0&type=5 "Review these guidelines for the design of a file naming pattern in Automation Studio.")