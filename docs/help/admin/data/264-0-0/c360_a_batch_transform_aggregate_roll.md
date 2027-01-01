---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fdf6f3aa2de56a18b9bad450e519b580aa727f7b05cf2077d00b4c05da7eb84
title: "Aggregate Node: Roll Up Data to a Higher Level"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_aggregate_roll.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_aggregate_roll.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd8e954f43bef592154f46b214acae73b89bb4935c5ff0a520d05cd51722207b
description: "Use an Aggregate node to roll up data to a higher granularity. You can aggregate using: unique, sum, average, count, maximum, and minimum. You can group by any dimension or date column. You can also pivot dimensions as columns. For example, you can group opportunities by account to get account-level details, like total opportunity amount, average number of cases, and the average days to close an opportunity for each account. You can then pivot on account type to analyze each combination of account and account type."
products:
  - Data 360
release: "264"
---
# Aggregate Node: Roll Up Data to a Higher Level

Use an Aggregate node to roll up data to a higher granularity. You can aggregate using: unique, sum, average, count, maximum, and minimum. You can group by any dimension or date column. You can also pivot dimensions as columns. For example, you can group opportunities by account to get account-level details, like total opportunity amount, average number of cases, and the average days to close an opportunity for each account. You can then pivot on account type to analyze each combination of account and account type.

1. In a batch data transform that already has at least one Input node, select the Add Node button (![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_add_node.png)) between two nodes or at the end of the data transform. To show the Add Node button between two nodes, hover the cursor on the connecting line.
2. In the Add Node dialog box, select **Aggregate**.
3. Add at least one aggregate.
    
    Before you can add a grouping, add an aggregate. You can select one of the following aggregate functions.
    
    To apply an aggregate function to currency values, set a currency. If you don't specify a currency, the node uses the currency from the first row of data.
    
     
    | Aggregate Function | Description |
    | --- | --- |
    | Unique | Counts only unique values in the selected column. |
    | Sum | Calculates the total by adding all values in the selected column. |
    | Average | Calculates the average value of the selected column. |
    | Count | Counts all values in the selected column. |
    | Maximum | Calculates the maximum value of the selected column. |
    | Minimum | Calculates the minimum value of the selected column. |
    | Stddevp | Calculates the population standard deviation. Population standard deviation measures the spread of data distribution—the typical distance between each data point and the average. |
    | Stddev | Calculates the sample standard deviation. Sample standard deviation measures the spread of data distribution for a given sample. Use sample standard deviation to estimate the population standard deviation based on a sample. |
    | Varp | Calculates the population variance. Population variance indicates how spread out data points are in a specific population. |
    | Var | Calculates the sample variance. Sample variance indicates how spread out data points are for a given sample. Use sample variance to estimate the population variance based on a sample. |
    
    ![The aggregate functions appear in the Select Aggregate dialog box.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipe_node_aggregateFunctions.png)
4. To group rows, add one or more dimension or date columns in the Group Rows column.
    
    For example, you can group by account name.
    
    ![The Aggregate node calculates the average opportunity amount for each account.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_nodeAggregate_groupRows.png)
5. To pivot dimensions as columns, add up to two dimension columns in Group Columns, select the values for each dimension column and click **Apply**. You can search all values in the input data source object. If a value doesn’t appear in the list, adjust your sample size or refine your search. Then, click **Add new value** and enter the value.
    
    For example, you can group columns by opportunity type. Each combination of opportunity type and aggregate appears as a separate column.
    
    ![The Aggregate node calculates the average opportunity amount for each account and pivots the results by opportunity type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_nodeAggregate_groupColumns.png)
6. To add the Aggregate node to the data transform, click **Apply**.
7. Save the batch data transform.