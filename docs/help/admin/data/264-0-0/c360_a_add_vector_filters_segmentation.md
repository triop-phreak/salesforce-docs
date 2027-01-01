---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 509fa01ac38564820bf28a330fa39323d495011fc0cf0efc82155799b943a187
title: Use Vector Filters in Data 360 Segments (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_add_vector_filters_segmentation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_add_vector_filters_segmentation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c84b5e69eeaae57ff3d13f975e664415e9d08eec73c4b7bb53fbd18ebf7afb4f
description: Vector filters reduce reliance on exact keyword matches and manual data organization, allowing you to create accurate segments efficiently. This feature uses NLP algorithms to sort through unstructured data in segment creation. It supports filtering both structured and unstructured data within a single interface and a segment.
products:
  - Data 360
release: "264"
---
# Use Vector Filters in Data 360 Segments (Beta)

Vector filters reduce reliance on exact keyword matches and manual data organization, allowing you to create accurate segments efficiently. This feature uses NLP algorithms to sort through unstructured data in segment creation. It supports filtering both structured and unstructured data within a single interface and a segment.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Vector filters in Segments is a beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d116667e71">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116667e71 ">To use vector filters:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116667e71 ">
              <p>Any one of these permission sets:</p><a name="c360_a_add_vector_filters_segmentation__ul_jjg_cpm_d2c"><!-- --></a>
              <ul id="c360_a_add_vector_filters_segmentation__ul_jjg_cpm_d2c">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, click **Segments**.
2. Select the segment from the list.
3. Click **Edit Rules**.
4. Click the **Include** or **Exclude** tab. You can have up to 50 filters in each tab.
5. You can add criteria to:
    
    - Direct Attributes‌ — a single data point or piece of information about the entity being segmented, such as a postal code, first name, or birthday. Direct attributes are often demographic attributes.
    - Related Attributes‌ ‌— a collection of multiple data points or pieces of information associated with the entity being segmented, such as purchase history, product numbers, or email interactions. Related attributes are often behavioral or engagement events.
    - Calculated Insights ‌— ‌search for calculated insights by name or find them under the object referenced in the SQL. You can only use processed calculated insights in a segment.
6. Select the **Is Similar To** operator.
7. Enter the required value. For example, backpacks.
8. Select the similarity level using the slider. By default, it’s set to 100.
9. Click **Compute Results**.
10. Click **View Results**. You'll see these details:
    
    - The number of similar terms returned based on the search term and the selected similarity level.
    - A sample of the five most similar terms.
    - A sample of the five least similar terms.
    
    You can compute results with different similarity levels and different values as needed.
11. Click **Done** to save the filter.

The filter operates within its defined scope, making sure the data it collects is relevant and fits the context you're looking for, thus improving the accuracy of your segment data.