---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79a6855ae11b0cc700f6827e0963448529ed02f5807506816667459382375a38
title: Segment Your Data with Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_segmentation_interface.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_segmentation_interface.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af22383f12dc1f2797741cc1c35739383c0f6865bd3422e32546725f51f443f2
description: After you create a segment, narrow your data based on related or direct attributes on the segment canvas interface. Narrow down a subset of the population from a filtered audience to see who’s included and excluded. Segment exclusion is optional.
products:
  - Data 360
release: "264"
---
# Segment Your Data with Attributes

After you create a segment, narrow your data based on related or direct attributes on the segment canvas interface. Narrow down a subset of the population from a filtered audience to see who’s included and excluded. Segment exclusion is optional.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d77876e67">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77876e67 ">Add attributes to segments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77876e67 ">
              <p>One of these permission sets:</p><a name="c360_a_segmentation_interface__ul_jjg_cpm_d2c"><!-- --></a>
              <ul id="c360_a_segmentation_interface__ul_jjg_cpm_d2c">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Click the **Segments** tab, and select the segment from the list.
2. Click **Edit Rules**.
3. Click the **Include** or **Exclude** tab.
    
    Each tab can have up to 50 filters.
    
    ![Include and Exclude tab when adding attributes to your segment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_CDP_exclusion_tab.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Aggregations in general count toward the limit of 50 filters.
4. To see how each filter or container affects the segment, use the count in the ribbon below that filter or container. For more information, see [View Filter and Container Level Counts](https://help.salesforce.com/s/articleView?id=data.c360_a_view_filter_count.htm&release=264.0.0&type=5 "Use the population counts displayed in the ribbon under each filter or container to evaluate their impact on your segment. Filter-level counts apply to direct attributes; container-level counts apply to related attributes (containers). Counts are available on both the Include and Exclude tabs.").
5. To generate a filter population breakdown, click **Generate Population Breakdown**. For more information, see [Generate a Filter Population Breakdown for Your Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_generate_filter_population_breakdown.htm&release=264.0.0&type=5 "See the individual and cumulative impact of each Include and Exclude filter before you activate the segment."). To open the latest report, click **View Population Breakdown**.
6. From the attributes list, drag attributes to the segment canvas. If you don't find the attribute you're looking for, type the name of the attribute in the Search text box. Results appear as you enter the search terms. If the attribute you need is in more than one DMO, all the results show up. Choose the one you want to add to the segment filter. The left pane displays the path as you select attributes, ensuring you’re including attributes from the intended objects.
    
    For dynamic segments, to provide values to an attribute during execution time, select Enable parameterized values.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note When searching for attributes, only first-level attributes from related objects are visible by default. To access deeper-level DMO attributes, first find the main object in the DMO that contains the attributes you want. For example, in the Sales Order Product DMO, the main object is Product. If you need a deeper-level attribute such as Product Description, drag any attribute from that main object into the canvas to create a container (you can cancel without saving), then search again; the deeper-level attributes appear in the search results.
    
    Each segment can have up to 100 attributes.
    
    You can add criteria to these attributes.
    
    - Direct Attributes—Each DMO being segmented on has only one data point such as postal code or first name.
    - Related Attributes—Each DMO being segmented on has multiple data points such as purchases, product characteristics, or email events.
    - Calculated Insights—Search for calculated insights by name or find them under the object referenced in the SQL. You can use only processed calculated insights in a segment.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Calculated insights with boolean measures are not currently supported in segmentation. Using a calculated insight with a boolean measure in your segment criteria causes a population error. This behavior is expected and affects all segment types. To ensure your segments show the correct population, use calculated insights with other supported data types.
7. To create more complex filters, add AND or OR nested operators.
    
    You can nest up to three levels of attributes. For example, you want to run a promotion for customers who have purchased either $5000 or more on products or a total of 20 products over the last month. With nested operators, you can layer your filter logic to target both sets of customers over the specified time frame. You can nest filters up to three levels within a container. Across containers, you can nest filters up to ten levels.
8. (Optional) Click **Preview** to sample your segment results and verify your attribute rules before saving.
    
    Segment preview uses random sampling, so you may see different results each time you click **Preview**. This is expected behavior. Preview results aren't deterministic. If you notice anomalies, review your segment rules and container configurations.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Segment preview is enabled by default. To use segment preview, you need segment view or edit rules permissions and access to Data Explorer.
9. After adding each attribute or calculated insight, click **Done**.
    
    If Approximate Segment Population is enabled, **Recount** returns an approximate population based on a sample of your profile dataset. The exact population appears after you publish the segment. Use the approximate count to check that the segment meets your expectations, and update the rules if needed.
10. To save your changes in the canvas, click **Save**.
    
    **Automatic Segment Population Count** is on by default. It counts the segment population automatically when you create a segment or save its rules. You can turn off this setting in Feature Manager to update the population manually. Click **Recount** to update the population. You can publish the segment before a count runs.
    
    1. Total Population—Overall set of entities available in the segment.
    2. Included Population—Total number of entities that qualified for your include criteria minus the entities that qualified for the exclude criteria.
    3. Excluded Population—Total number of entities that qualified for your exclude criteria within the segment entities.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note **Recount** uses Data Query type data service credits. Depending on the segment size, the count sometimes takes up to 15 minutes to refresh.
    
    ![Total, excluded, and included population](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_CDP_population_graphic.png)
11. Click **Done**.

- **[Create a Nested Segment in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_nested_segments.htm&release=264.0.0&type=5)**  
    Reuse filters and maintain consistency in your data by using an existing segment built on profile objects to build a new nested segment. A nested segment is a combination of an outer segment and inner segment. Each nested segment can have up to 50 filters in each tab.
- **[Generate a Filter Population Breakdown for Your Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_generate_filter_population_breakdown.htm&release=264.0.0&type=5)**  
    See the individual and cumulative impact of each Include and Exclude filter before you activate the segment.

#### See Also

- [_Salesforce Help_: Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&release=264.0.0&type=5 "Create, view, and manage data model objects (DMOs). DMOs are fundamental to Data 360. Familiarize yourself with the definitions, concepts, and resources related to DMOs before creating or working with them.")
- [_Salesforce Help_: Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&release=264.0.0&type=5 "You can enable Data 360 features using the Feature Manager. This screen is visible only when there are one or more features to enable or disable.")
- [_Salesforce Help_: Approximate Segment Population](https://help.salesforce.com/s/articleView?id=data.c360_a_approximate_segment_population.htm&release=264.0.0&type=5 "When building a segment in Data 360, use the Approximate Segment Population field to quickly check that the segment count meets your expectations. The approximate count provides an estimated segment population, represented as a range of possible values with 95% confidence. When the segment population is small, or when the record count for Segment On is low, the actual population can differ from the estimated range. You can then adjust your segment rules. The exact population appears after you publish the segment. To use this feature, enable Approximate Segment Population in Feature Manager.")