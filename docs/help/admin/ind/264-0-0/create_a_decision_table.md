---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9634e7e37f17f5763d19bd244fb4ae90bae7880cc730efc2f20b4b5e55850aea
title: Create a Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_a_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_a_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23fbf5cdf806935c5101d3e5cabb4f3931d1816bbdc82eb4dc63e254c7feb27c
description: Create decision tables to read business rules and use the matching results in expression sets or flows. When you create a decision table, you can set the volume and complexity required for the table to match your data and business needs. You can define the source data for your decision tables as a combination of source objects and related objects, or a CSV file. You can also use ready-to-use, industry-based templates to quickly create a decision table.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Decision Table

Create decision tables to read business rules and use the matching results in expression sets or flows. When you create a decision table, you can set the volume and complexity required for the table to match your data and business needs. You can define the source data for your decision tables as a combination of source objects and related objects, or a CSV file. You can also use ready-to-use, industry-based templates to quickly create a decision table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23986e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23986e69 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23986e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23986e69 ">To run decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23986e69 ">
              <p>Rule Engine Designer </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Rule Engine Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)

Important Only Salesforce admins and the Rule Engine Designer who owns the associated decision matrix can edit the decision table. Even if other users have Read/Write access, they can't make edits. For information on permission sets and enabling access for users, see [Permission Sets for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.bre_permission_sets.htm&type=5&language=en_US).

1. From the App Launcher(![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png)), find and select **Business Rules Engine**.
2. Click the app navigation menu, and select **Lookup Tables**.
3. Click **New**.
4. Select **Decision Table**, and then click **Next**.
    
    The Basic Details page appears.
5. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23986e177">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23986e180">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23986e177 ">Name and API Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23986e180 ">Enter the name of the decision table. The API name is auto-populated from
                  the decision table name that you enter. If necessary, you can change the API
                  name.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23986e177 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23986e180 ">Enter a meaningful description for your decision table. For example,
                  calculate loan eligibility.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23986e177 ">Application Usage Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23986e180 ">
                  <p>Relate your decision table to an existing usage type that is based on your
                    business application. Selecting a usage type categorizes the decision table to
                    that usage type.</p>
                  <p>When you select a decision table in an expression set
                    version’s lookup table step, you can view only the tables that share the
                    expression set’s usage type and the tables without a usage type.</p>
                  <p style="margin-bottom:0;">If your
                    usage type has ready-to-use industry templates related to it, then these
                    templates appear when you select the usage type. You can quickly create a
                    decision table by using these templates. The templates are available in your
                    Salesforce org only if your Industries solution has shipped it.&nbsp;</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23986e177 ">Decision Table Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23986e180 ">
                  <p>Select the type of decision table that you want to use based on whether you
                    want to set your decision table for volume or complexity. </p>
                  <p>To create a
                    decision table that supports a large volume of rows and lesser complexity, use
                    an advanced decision table. You can include only optional columns in the logic
                    as a combination of AND and OR condition.</p>
                  <p>In advanced decision tables,
                    if the Equals operator has optional conditions, then the set of all optional
                    conditions is always followed by AND to the remaining effective logic. For
                    example, consider there are four conditions 1, 2, 3, and 4. Conditions 1 and 2
                    are mandatory, and conditions 3 and 4 are set as optional. The optional
                    conditions also have the operator set as Equals. When you select the condition
                    type as Custom, and include the optional conditions by using OR, the set of
                    optional conditions are added to the effective logic with an AND.</p>
                  <p>1 AND
                    2 AND (3 OR 4).</p>
                  <p>To create a complex condition for this scenario, you can
                    set 1 as mandatory and the remaining conditions as optional. You can then
                    apply the complex logic on the remaining conditions. For example, 1 AND (2 AND
                    (3 OR 4))</p>
                  <p style="margin-bottom:0;">To create a decision table that supports complex conditions,
                    use Standard. You can include any column in the logic by using the OR
                    condition.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![Basic details page of creating a decision table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bre_dt_basic_details.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
    
    Note Decision tables consider null values for the input conditions that are mandatory and have the operator set as Equal.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)
    
    Important When creating a decision table, consider this known behavior with advanced decision tables.
    
    An advanced decision table returns Number field values exactly as they are stored in the database, maintaining their full decimal precision. It doesn't round the values to match the field's defined decimal scale. In contrast, a standard decision table rounds decimal values to respect the field's defined precision. For example, if a Currency field has a data type of (16,2) and stores the value 15.4444, a standard decision table returns 15.44, respecting the decimal scale precision. An advanced decision table returns 15.4444, ignoring the decimal scale precision and returning the exact database value.
6. Select **Create Decision Table** and then click **Save & Next**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)
    
    Important If you use a ready-to-use industry template based on your application usage type to create a decision table, then all the fields are pre-populated. You can modify only the name, API name, and description. To modify the other pre-populated fields of the template, you must save the decision table, and then modify it.
    
    The Condition & Results page appears.
7. To create a decision table by using source objects, provide these details from the Salesforce Object tab:
    1. From Source Object, select the object that has the data that you want to use in the decision table.
    2. From Related Objects, select the objects that are related to the source object.
        
        You can select up to four objects that are related to the source object.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)
        
        Important The related objects must be within three levels of nesting from the source object.
    3. If the source object has a large number of rows, select **Source Filter,** if necessary.
        
        You can use the source filter as a prelogic to narrow down the source object rows. Add filters to your source field by selecting the required field, operator, and value. To add additional filters, select **Add Filter**. If you have multiple filter conditions, you can specify the logic for all filters by using AND or OR in the Filter Logic field.
        
        ![Source filter for creating a decision table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bre_dt_source_filter.png)
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)
        
        Important You can create up to five source filters when you create a decision table.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)
        
        Important You cannot use the IsDeleted, LastModifiedDate, SystemModStamp, and CreatedDate fields as conditions.
    4. To create a condition, in the Conditions pane, select the required field from the Object Field list, and a comparison operator from the Operator list. 
        
        Operators specify how values in the column are evaluated. For example, when you use the Equals operator for an input column, you define the particular values that the column’s cells must have to meet the table’s lookup condition. You can also set a condition as optional.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
        
        Note You can edit the column name only for the fields from related objects.
        
        ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_warning.png)
        
        Warning When an optional column in a decision table does not have a value, it is evaluated as TRUE in a condition. In advanced decision tables, this wildcard behavior also satisfies OR groups in the condition logic, and with First Match, the first matching row in table order wins over a more specific row. For details, see [How Null Values Work in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_null_values_dt.htm&release=264.0.0&type=5 "How decision tables treat null and blank input cells depends on the table type. In standard decision tables, use the Consider Null Values for Lookup option to control how rows with null values are matched during lookup. In advanced decision tables, Consider Null Values for Lookup isn't supported. Blank cells in optional input columns always act as wildcards and match any supplied value.").
    5. To group the decision table's rows by input fields, select **Group Condition Settings**.
        
        Grouping splits each unique combination of values in the grouping field rows into their individual group.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)
        
        Important  The Group Condition setting is available only if you select the Standard decision table type.
        
        ![Group condition settings for creating a decision table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bre_dt_group_condition.png)
    6. To create multiple conditions, click **Add Condition**.
        
        You can select Source Object Fields that aren't compound fields
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_tip.png)
        
        Tip The Number column indicates the sequence number of the fields. For example, let’s consider that you have three input fields. To use custom logic that provides an output when fields 1 and 2 match or when field 3 matches, specify the condition as: (1 AND 2) OR 3.
    7. To specify the condition logic for the input fields, select a predefined condition type from the Condition Type list.
        
        The decision table evaluates input values or records from the object against the logic that you specify.![Add condition option for creating a decision table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bre_dt_condition_type.png)
    8. From the Results pane, select the fields that you want to use as the output columns.
        
        Output columns define the specific data that's returned when a query matches the input criteria. When you input a query into the table, the decision table evaluates the input rows against the defined conditions. If there are matching rows, the values from the output columns for those rows are generated as the result.
        
        To create multiple output columns, click **Add Result**.
        
        ![Add result option for creating a decision table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bre_dt_add_result.png)
    9. Click **Save & Next**.
        
        The Behaviors page appears.
8. To create a decision table by using a CSV file, use the **CSV** tab.
    
    Use a CSV file to create decision tables, to save the time and effort for manually creating column headers and adding row data. You must first configure the input columns and output columns when you create the decision table. You can upload the CSV file after you create the decision table. Later, you can bulk edit CSV-based decision tables by downloading them as CSV files, and overwriting the data in the decision table.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
    
    Note You can use a CSV file as the source only for advanced decision tables. You can't add, delete, or edit columns of a decision table that uses a CSV file as the source. You can't sort data in decision tables that use CSV files as a source. Expression sets read multiple results only from CSV-based decision tables that return multiple outputs.
    
    1. From the Conditions pane, configure the input columns by specifying the column name, data type, and operator.
    2. To add more input columns, click **Add Condition**.
    3. To specify the condition logic for the input fields, select a predefined condition type from the Condition Type list.
        
        A decision table evaluates input values or records from the object against the logic that you specify.
    4. From the Results pane, configure the output columns by specifying the column name and data type.
    5. To add more output columns, click **Add Result**.
    6. Click **Save & Next**.
        
        The Behaviors page appears.
9. From the Results pane, specify how you want the table’s results to be filtered by using the Filter Result By list.
    
    The filter that you choose determines whether you get a single matching result or multiple results. For multiple results, the filters also determine the order that the results appear in.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
    
    Note An expression set can read only one result even if an object-based decision table provides multiple results. So, if you plan to use the decision table in an expression set, select **First Match** or **Any Value**, which are both specific to single values.
10. If needed, sort the decision table rows by a table field and select a sort order.
11. Click **Save & Next** .
    
    The Preview & Save page appears. You can preview various aspects of your decision table such as source of data, and optional fields.
12. To create your decision table, click **Finish**.

Activate the decision table to start using it in expression sets or flows. If you update the object or the custom metadata type that contains the rules, refresh the decision table to make sure that the outcomes are based on the latest rules.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)

Important

- If you use multiple Salesforce objects as the source to create a decision table, the Table tab isn't available on the decision table details page.
- If you make modifications, such as the deletion of a field, change of data type, and change of name, to the source object of the decision table, you can't use the decision table again.

- **[Add CSV Data to Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_upload_csv_dt.htm&release=264.0.0&type=5)**  
    When you use CSV as the source data for your decision table, you can configure only the input and output columns for the mapping. You can upload the CSV data for your decision table only after you finish creating a decision table.
- **[Edit Decision Tables with CSV Files](https://help.salesforce.com/s/articleView?id=ind.bre_dt_edit_decision_tables_with_csv_files.htm&release=264.0.0&type=5)**  
    Download an existing decision table as a CSV file, make bulk edits directly in the file, and upload it back. You can either append new rows of data to an existing table, overwrite the existing values or replace the entire table with a fresh CSV file. When you overwrite, append or replace, you can also add empty rows. To start over, you can replace all the rows in the table with the rows in your CSV file.
- **[Create Versions of CSV-Based Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_create_version_of_csv_decision_table.htm&release=264.0.0&type=5)**  
    When you use CSV as the source data for your decision table, you can maintain multiple versions of the decision table. You can activate multiple versions, and assign ranks for managing conflicts.