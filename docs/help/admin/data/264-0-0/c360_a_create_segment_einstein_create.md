---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c0b0e7ef22c72e16de589c885e6deb52552141d4841cb0642463a2adcc989a0
title: Create an Einstein Segment in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_segment_einstein_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_segment_einstein_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3117edc40874f35bbde998d22ae0c92644ecc8ebd99fdcff5f1367760fc7b47
description: Describe your segment to get suggested related attributes that are based on the data found in your org. To avoid bias and inaccuracies, all demographic attributes are removed. Attributes that produce fewer than 10 results for the segment population are also removed to improve the segment's accuracy.
products:
  - Data 360
release: "264"
---
# Create an Einstein Segment in Data 360

Describe your segment to get suggested related attributes that are based on the data found in your org. To avoid bias and inaccuracies, all demographic attributes are removed. Attributes that produce fewer than 10 results for the segment population are also removed to improve the segment's accuracy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d187106e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d187106e63 ">To create a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d187106e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Some Data 360 features have guidelines to optimize performance. Other features have restrictions or incur billing charges based on usage. Learn more about feature usage in the [Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&language=en_US).

Before you start building Einstein segments, review our recommendations on [writing good prompts](https://help.salesforce.com/s/articleView?id=data.c360_a_create_segment_einstein_prompts.htm&release=264.0.0&type=5 "When creating a segment, use certain formats and language to get the best results possible. Provide descriptive names for data model objects (DMOs) and attributes to ensure that generative AI can understand them. OpenAI was trained on data that leans toward the United States, which influences Einstein’s responses. If you require a specific country, enter the name of the country in the prompt.").

1. In Data Cloud, click **Segments**.
2. Click **New**.
3. Click **Create with Einstein**.
4. Select the Segment Properties.
    1. Select the data space that the Unified Individual DMO that you’re basing this segment on is associated with.
    2. From the Segment On dropdown, select the Unified Individual DMO that you’re basing your segment on.
    3. Click **Next**.
5. In the Einstein Segment Creation chat, enter a segment description of at least two words using simple phrases, and then press Enter. After you enter a description, all the words are translated for you into attributes and values based on the data that exists in your org.
6. In the Einstein Segment Creation chat, enter a segment description of at least two words using simple phrases, and then press Enter. After you enter a description, all the words are translated for you into attributes and values based on the data that exists in your org. A segment description is created based on the phrase that you entered (1), and the attributes related to the description are created. For example, Einstein generative AI translates “physical and mental well-being” into different values using the Primary Hobby attribute. Attributes are divided into suggested attributes (2) and additional attributes (3). The suggested attributes are the most relevant to your description and are selected by default. The additional attributes aren’t necessarily relevant to your description. You can deselect any of the suggested attributes and select any of the additional attributes.
    
    ![Example of creating an Einstein Segment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_einstein_seg_results.png)
7. To edit the description or start over, click **Refine Segment**.
8. For an accurate population number, click **Count Population**. Counting takes time to complete. If you make changes to your segment draft, recount the population.
9. If you need to manually change any of the attributes or values this is done by clicking **Edit Segment Rules**. This action creates the segment and takes you to the Edit Rules tab. You can’t go back and make any changes in the editor afterwards. It’s recommended you do this only after you’re done creating your segment.
10. When you're satisfied with the segment and its attributes, click **Create Segment**.
    
    **What to do next**: The new segment appears on the Segment list view. To use the segment, publish it.

#### See Also

- [_Salesforce Help_: Publish a Segment in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_publish_segment.htm&release=264.0.0&type=5 "After defining your segment in Data 360, you can publish it to your activation targets whenever you want or based on a schedule when the segment was created. The standard publish schedule is 12 or 24 hours. You can also change the segment schedule by editing its properties. When you’ve reached the segment publish concurrency limit, Data 360 defers the publish of other segments. This deferral continues until the number of simultaneously running segments falls below the limit. This means that a segment scheduled at a specific time sometimes doesn’t start publishing at its scheduled time.")