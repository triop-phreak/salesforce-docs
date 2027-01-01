---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb7f463810cca2d168156617cfe20a67f6de2faf76c2a7513c95b60ee704a02e
title: Create a Standard Segment in the Reimagined Builder (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_standard_segment_reimagined.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_standard_segment_reimagined.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfcbdd0bc36add3219ec0c62aa6ac9fb1e70bcf6e5c3ce91ae1d3ab3f8c98a80
description: Create a standard segment so that you can define who to include and exclude on one canvas.
products:
  - Data 360
release: "264"
---
# Create a Standard Segment in the Reimagined Builder (Beta)

Create a standard segment so that you can define who to include and exclude on one canvas.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Reimagined Segment Builder is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d53149e80">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53149e80 ">To create a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53149e80 ">
              <p>Any one of these permission sets:</p><a name="c360_a_create_standard_segment_reimagined__ul_create_reimagined_perms"><!-- --></a>
              <ul id="c360_a_create_standard_segment_reimagined__ul_create_reimagined_perms">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Decide which data space and which object you want to segment on, and how far back the segment should consider activity.

Create the Segment

1. In Data 360, open **Segments**.
2. Click **New**.
3. Under **Choose how you want to build segments**, select **Use the Reimagined Builder**, and then click **Next**.
4. Enter a segment name.
5. (Optional) Enter a segment description.
6. Select a data space.
7. For **Segment On**, select the object that your segment is built on, such as Individual.
8. For **Time Range**, select one of these options to set how far back the segment considers activity: 7 Days, 30 Days, 90 Days, 6 Months, 1 Year, or 2 Years.
    
    select one of these options to set how far back the segment considers activity: 7 Days, 30 Days, 90 Days, 6 Months, 1 Year, or 2 Years.
    
    Select 7 Days, 30 Days, 90 Days, 6 Months, 1 Year, or 2 Years.
9. For **Segment Type**, select **Create a Standard Segment**.
10. Click **Build Segment**.
    
    The builder opens on the **Define** tab with an empty canvas, ready for filters. The segment name appears in the builder header. To review the segment’s settings later, click **Edit Properties**. After you create a segment, you can’t change its data space or its segment-on object.

Choose How to Find a Filter

1. Click **Add Filter** to open the Add Filter menu.
    
     
    | Where to look | Use it to |
    | --- | --- |
    | **Shortcuts** | Find common filters and fields. Shortcuts is under **Filter Type**. See [Simplify Segment Filters with Shortcuts](https://help.salesforce.com/s/articleView?id=data.c360_a_attribute_shortcuts.htm&release=264.0.0&type=5 "Save commonly used segment filter attributes with their data model paths as shortcuts to reuse them across segments and activations. Instead of navigating the attribute library to find the right data model object (DMO), path, and attribute each time, you can select a saved shortcut that has the required configuration."). |
    | **Fields from Your Data** | Browse objects and their fields. This option is under **Other Sources**. A field on a related object opens in a container. |
    | **Another Segment** | Use profiles that are already in another segment. The menu says **Profiles already in another segment**. |
    | **Score or Metric** | Use a score or metric (calculated insight) that your team already built. See [Calculated Insights in Segmentation](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_in_segments.htm&release=264.0.0&type=5 "Use a calculated insight to control data-driven insights in segmentation. You can also describe the calculated insight’s metrics and dimensions in a segmentation filter."). |
    | Search | Type part of an attribute name. The box reads **Describe what you're looking for**. |

Include Profiles

1. On the **Define** tab, in **Include profiles who match these filters**, click **Add Filter**.
2. Choose an option from the table in the previous section.
3. Set the operator and the value.
    
    The value field reads **Type and select value**.
4. Click **Save Changes**.
5. To add another condition, click **Add Filter** again.

Combine Filters

1. When the Include section has two or more filters, choose how they combine.
    
    - **AND**: **Include profiles matching all of the below**. A profile must match every filter.
    - **OR**: **Include profiles matching any of the below**. A profile must match at least one filter.
2. When you have three or more filters, click **Group filters** between two of them.
    
    The group has its own AND or OR control and its own **Add Filter**. A group inside an AND section uses OR, and the group has its own border. Click **Ungroup** to remove the group.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note You can set up one filter at a time. The operator defaults to **Is Equal To**, and the value field displays **Type and select value**. Until you enter a value, the field displays **Complete this field**, and **Save Changes** remains unavailable. **Add Filter** also remains unavailable until you click **Save Changes** or **Cancel**.

Exclude Profiles

1. Under **Then Exclude**, in **Exclude profiles who match these filters**, click **Add Filter**.
2. Add the filter the same way that you do for the Include section.

Check Your Audience Size

1. Review the count at the top of the builder.
    
    The count shows how many people match, the object you segment on, and the percentage of the total population.
2. Click the refresh icon to recount.
3. On a filter, click **Count filter population**.
    
    After the count finishes, that button shows the number of members. **Segment Status** shows **Counting** or **Processing** while the count runs, and **Active** when it finishes.

The canvas shows who qualifies and who is removed. **Edit Properties**, **Preview Segment**, **Close**, and **Save** are in the builder header. **Save** is unavailable while **Segment Status** is **Counting** or **Processing**. You can keep editing, open the **Schedule** tab, or save the segment. After a successful save, the builder reports that the save was successful and a recount has started.