---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11287646bd1ceeacbe82e9d39e6243939a565c3b245f92e8d3ef9bd661586f89
title: "Aggregate Node: Hierarchical Aggregation"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_aggregate_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_aggregate_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 860fe1e99a19b75c17f379c493a8a2fdc4517f0b950154cdcaee6596d539b8ec
description: Use Hierarchical Aggregation to sum measures across multilevel data. For example, you can roll up revenues, assets, or liabilities for companies and their subsidiaries. Or, you can roll salesperson data up the management chain to see aggregates by team, region, area, and beyond. Hierarchical Aggregation requires rows with an ID and a parent ID. Many rows can have the same parent ID, or the parent ID can be empty. Some rows can even share an ID, such as a record with multiple parents. You can also use the optional roll up percentage to apply percentage splits to allocate portions to different parents, such as commission among members of the sales team.
products:
  - Data 360
release: "264"
---
# Aggregate Node: Hierarchical Aggregation

Use Hierarchical Aggregation to sum measures across multilevel data. For example, you can roll up revenues, assets, or liabilities for companies and their subsidiaries. Or, you can roll salesperson data up the management chain to see aggregates by team, region, area, and beyond. Hierarchical Aggregation requires rows with an ID and a parent ID. Many rows can have the same parent ID, or the parent ID can be empty. Some rows can even share an ID, such as a record with multiple parents. You can also use the optional roll up percentage to apply percentage splits to allocate portions to different parents, such as commission among members of the sales team.

1. In a batch data transform that already has at least one Input node, select the **Add Node** button (![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_add_node.png)) between two nodes or at the end of the data transform. To show the Add Node button between two nodes, hover the cursor on the connecting line.
2. In the Add Node dialog box, select **Aggregate**.
3. In the Aggregate settings panel, turn on **Hierarchical Aggregation**.
    
    ![Select Hierarchical Aggregation in the Aggregate node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipe_aggregate_hierarchy_select.png)
4. Add at least one **Aggregate**, such as the sum of a measure or count of rows.
    
    ![The Add Node modal shows all possible nodes that you can add, including the Aggregate node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipe_aggregate_hierarchy_aggregates.png)
5. Select the **Record ID Column**. The record ID can be any dimension in the data that defines the row, such as salesperson or account name.
    
    ![Select a record ID column from the list of dimensions in the dataset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipe_aggregate_hierarchy_recordid.png)
6. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Null values are accepted in the parent ID column.
    
    Specify the **Parent ID Column**. The parent ID identifies which record each row rolls up to. This can be any dimension in the data that has not been selected as the record ID, such as the manager or parent account. Not every record needs to have a parent, for instance if it’s at the top of a hierarchy.
    
    ![Select a parent ID column from the list of dimensions in the dataset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipe_aggregate_hierarchy_parentid.png)
7. Optionally, select a **Roll-Up Percentage Column** to apply a percentage split. The aggregated value is multiplied by the number in this column. For example, your records have more than one parent and want to roll them up differently based on the parent.
    
    ![Select a Roll-Up Percentage column from the list of measures in the dataset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipe_aggregate_hierarchy_percentage.png)
8. To add the Hierarchical Aggregation to the data transform, click **Apply**.
    
    ![Completed Hierarchical Aggregation setup, showing Apply button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipe_aggregate_hierarchy_apply.png)
9. Save the batch data transform.
    
    Example 1: Automatically sum values at each level of the relationship instead of calculating values manually.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note In the following examples, **Amount** is the aggregated column.
    
    This example shows:
    
    - Multiple records with the same parent
    - Mix of records with and without a parent
    - A record outside of the hierarchy
    - Parent with individual value
    
    ![Diagram showing hierarchy example one.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipe_aggregate_hierarchy_example1.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <colgroup>
                    <col style="width:11.820330969267138%">
                    <col style="width:40.8983451536643%">
                    <col style="width:11.820330969267138%">
                    <col style="width:11.820330969267138%">
                    <col style="width:11.820330969267138%">
                    <col style="width:11.820330969267138%">
                  </colgroup>
                  <thead class="slds-text-title_caps ">
                    <tr class="">
                      <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d242340e145">Without Hierarchical Aggregation</th>
                      <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242340e148">&nbsp;</th>
                      <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d242340e150">With Hierarchical Aggregation</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="">
                      <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e145 "><strong>Record ID</strong></td>

                      <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e145 "><strong>Parent ID</strong></td>

                      <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e145 "><strong>Amount</strong></td>

                      <td class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d242340e148 ">&nbsp;</td>

                      <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e150 "><strong>Record ID</strong></td>

                      <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e150 "><strong>Amount</strong></td>

                    </tr>
                    <tr class="">
                      <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e145 ">A01</td>

                      <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e145 ">&nbsp;</td>

                      <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e145 ">100</td>

                      <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e150 ">A01</td>

                      <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e150 ">600</td>

                    </tr>
                    <tr class="">
                      <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e145 ">A02</td>

                      <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e145 ">A01</td>

                      <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e145 ">200</td>

                      <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e150 ">A02</td>

                      <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e150 ">200</td>

                    </tr>
                    <tr class="">
                      <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e145 ">A03</td>

                      <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e145 ">A01</td>

                      <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e145 ">300</td>

                      <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e150 ">A03</td>

                      <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e150 ">300</td>

                    </tr>
                    <tr class="">
                      <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e145 ">A04</td>

                      <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e145 ">&nbsp;</td>

                      <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e145 ">400</td>

                      <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e150 ">A04</td>

                      <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e150 ">400</td>

                    </tr>
                  </tbody>
                </table>
    
    Example 2: Intermediate hierarchy: an org chart.
    
    This example shows:
    
    - Multiple records with the same parent
    - Mix of records with and without a parent
    - A record outside of the hierarchy
    - Parent with individual value
    - Parent without individual value
    - Multiple hierarchies
    
    ![Diagram showing hierarchy example two.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipe_aggregate_hierarchy_example2.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:11.820330969267138%">
              <col style="width:40.8983451536643%">
              <col style="width:11.820330969267138%">
              <col style="width:11.820330969267138%">
              <col style="width:11.820330969267138%">
              <col style="width:11.820330969267138%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d242340e306">Without Hierarchical Aggregation</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242340e309">&nbsp;</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d242340e311">With Hierarchical Aggregation</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 "><strong>Record ID</strong></td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 "><strong>Parent ID</strong></td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 "><strong>Amount</strong></td>

                <td class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d242340e309 ">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 "><strong>Record ID</strong></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 "><strong>Amount</strong></td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">A01</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">&nbsp;</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">100</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 ">A01</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 ">1200</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">A02</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">A01</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">200</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 ">A02</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 ">800</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">A03</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">A01</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">300</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 ">A03</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 ">300</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">A04</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">&nbsp;</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">400</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 ">A04</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 ">400</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">A06</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">A05</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">600</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 ">A05</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 ">400</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">A07</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">A02</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">700</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 ">A06</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 ">600</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">&nbsp;</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">&nbsp;</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e306 ">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 ">A07</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e311 ">700</td>

              </tr>
            </tbody>
          </table>
    
    Example 3: Complex hierarchy: subsidiary ownership with split percentages.
    
    This example shows:
    
    - Multiple records with the same parent
    - Mix of records with and without a parent
    - A record outside of the hierarchy
    - Parent with individual value
    - Parent without individual value
    - Multiple hierarchies
    - Records with multiple parents
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
        
        Note A record has a row per each parent.
    - Roll-up percentage values (percentage splits)
    
    ![Diagram showing hierarchy example three.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipe_aggregate_hierarchy_example3.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:10.570824524312895%">
              <col style="width:36.57505285412262%">
              <col style="width:10.570824524312895%">
              <col style="width:10.570824524312895%">
              <col style="width:10.570824524312895%">
              <col style="width:10.570824524312895%">
              <col style="width:10.570824524312895%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" id="d242340e529">Without Hierarchical Aggregation</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242340e532">&nbsp;</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d242340e534">With Hierarchical Aggregation</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 "><strong>Record ID</strong></td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 "><strong>Parent ID</strong></td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 "><strong>Amount</strong></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 "><strong>Percentage</strong></td>

                <td class="slds-cell-wrap" rowspan="13" style="vertical-align:top;" headers="d242340e532 ">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 "><strong>Record ID</strong></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 "><strong>Amount</strong></td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A01</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">&nbsp;</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">100</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">A01</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">1375</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A02</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A01</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">200</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">1.00</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">A02</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">350</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A03</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A01</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">300</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">0.50</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">A03</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">1850</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A03</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A05</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">300</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">0.50</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">A04</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">1290</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A04</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A05</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">400</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">A05</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">1290</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A06</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A02</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">600</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">0.25</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">A06</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">600</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A06</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A03</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">700</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">0.75</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">A07</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">700</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A07</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A03</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">1.00</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">A08</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">890</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A08</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A04</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">1.00</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">A09</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">900</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A09</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A02</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">0.10</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">A10</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">1925</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A10</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">&nbsp;</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">A11</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">1100</td>

              </tr>
              <tr class="">
                <td data-label="Without Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A11</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">A03</td>

                <td data-label="With Hierarchical Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e529 ">1.00</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242340e534 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>