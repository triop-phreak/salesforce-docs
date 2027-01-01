---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c634defecce61c21c7865343f6d7279791da2fcf5cba9a999ea78aba69d6b2a4
title: Filter Node
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2d19b07d74b7117d10c0e27b344f5fa7418751ecbe4699aa182fe6fce46132e
description: Use a Filter node to remove rows that you don’t need in your target. For example, you can filter case records to focus on escalated cases only. Filter values are case-sensitive.
products:
  - Data 360
release: "264"
---
# Filter Node

Use a Filter node to remove rows that you don’t need in your target. For example, you can filter case records to focus on escalated cases only. Filter values are case-sensitive.

1. In a batch data transform that already has at least one Input node, select the **Add Node** button![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_add_node.png) between two nodes or at the end of the batch data transform. To show the Add Node button between two nodes, hover the cursor on the connecting line.
2. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note When adding a filter node, the picklist displays only the values present in the preview dataset. Values that exist in your full dataset but weren't included in the preview won't appear as filter options.
    
    In the Add Node dialog box, select **Filter**.
3. Click the + to add a standard filter. A standard filter uses conventional filter operators—equals, does not equal, less than, and so on. For more granularity in your filter options, such as access to string and math functions, select **Add Custom Filter Expression** from the dropdown next to Filters. Filter values for both options are case-sensitive.
    1. To apply an aggregate function to currency values, set a currency. If you don't specify a currency, the node uses the currency from the first row of data.
4. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Column search results display up to 2,000 values.
    
    If you define a filter condition on a dimension column, you can select a filter value from a list of values in your data. Then, click **Add new value** and enter the value.
    
    ![Highlight Add new value function for filter condition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/boxed_filter_doc_screenshot.png)
5. Click **Apply**.
6. To display the current standard filter logic click ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/dropdown.png) and **Add Standard Filter Logic**.
    
    ![The Add Filter Logic option available after selecting the down arrow on the filter node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipe_node_filter_add_logic.png)
    
    The default `AND` logic is shown, and each filter component is assigned a number.
7. To edit the logic, click the pencil icon (![Edit logic button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_editTransformation.png)).
    
    ![The Filter node has a pencil icon selectable next to the displayed filter logic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipe_node_filter_mod_logic.png)
8. Build the filter logic with parenthesis and the `AND`, `OR`, and `NOT` Boolean operators.
    
    ![Add boolean operators to the filter logic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipe_node_filter_boolean.png)
9. Click **Apply**.
10. Save the data transform.