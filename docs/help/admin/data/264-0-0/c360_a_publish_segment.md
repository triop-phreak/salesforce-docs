---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a627e20fa02b0471bbb4b79a0a0aa8df00c0ec891556122160848ff5bf3f2fe
title: Publish a Segment in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_publish_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_publish_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ded169df7e2b5c39f94667e070849af0e988b0ffbb0c28d9b622a79b2645328
description: After defining your segment in Data 360, you can publish it to your activation targets whenever you want or based on a schedule when the segment was created. The standard publish schedule is 12 or 24 hours. You can also change the segment schedule by editing its properties. When you’ve reached the segment publish concurrency limit, Data 360 defers the publish of other segments. This deferral continues until the number of simultaneously running segments falls below the limit. This means that a segment scheduled at a specific time sometimes doesn’t start publishing at its scheduled time.
products:
  - Data 360
release: "264"
---
# Publish a Segment in Data 360

After defining your segment in Data 360, you can publish it to your activation targets whenever you want or based on a schedule when the segment was created. The standard publish schedule is 12 or 24 hours. You can also change the segment schedule by editing its properties. When you’ve reached the segment publish concurrency limit, Data 360 defers the publish of other segments. This deferral continues until the number of simultaneously running segments falls below the limit. This means that a segment scheduled at a specific time sometimes doesn’t start publishing at its scheduled time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d112045e75">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112045e75 ">To publish a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112045e75 ">
              <p>One of these permission sets:</p><a name="c360_a_publish_segment__ul_jjg_cpm_d2c"><!-- --></a>
              <ul id="c360_a_publish_segment__ul_jjg_cpm_d2c">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to **Segments**.
2. Select your segment from the list.
3. On the segment details page, to have the activation target pick up the segment, click the dropdown menu and select **Publish Now**.
    
    ![Publish now option from Segment details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/cdp_publish_now_dropdown.png)
    
    The amount of time it takes to publish the segment depends on your volume and activation target. To see when the segment was published, check the Publish History page. To schedule publishing, edit the segment’s properties.

- **[Increase Segment Refresh from Data 360 to the Activation Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_rapid_segment_publish.htm&release=264.0.0&type=5)**  
    Increase the frequency of segment refresh and shorten publishing time for activations from Data 360 to the activation targets using Rapid Publish. When you create a segment, choose Rapid Publish to run on a daily schedule at a 1-hour or 4-hour interval.
- **[Segment Types and Statuses](https://help.salesforce.com/s/articleView?id=data.c360_a_segment_types_statuses.htm&release=264.0.0&type=5)**  
    Learn more about the values provided about each segment. View details in the Segments section of Data 360, or in Publish History for a specific segment. Depending on how you create the segment, the type can be UI (created via the Segment Builder) or DBT (created via the API).

#### See Also

- [_Salesforce Help_: Activation Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_targets.htm&release=264.0.0&type=5 "Depending on your use case, data can be activated to various targets, from file storage, external activation, or to other data model objects (DMOs) in Data 360. Once you know where you want to act on the segmented data from Data 360, create activation targets for each platform.")
- [_Salesforce Help_: Edit a Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_edit_segment.htm&release=264.0.0&type=5 "After you create a segment in Data 360, you can edit its rules or properties to provide updates or change the purpose. Changing the segment name doesn’t change the segment API name.")
- [_Salesforce Help_: Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&release=264.0.0&type=5 "Guidelines define best practice recommendations to optimize your adoption of Data 360 for best performance. Limits are boundaries beyond which features are unavailable, performance is throttled, or usage billing charges are applied. Since Data 360 is built to scale, some limits can be adjusted to meet your business needs. Work with your account executive to find a solution that meets your goals.")
- [_Salesforce Help_: Customer Data Platform Billable Usage Calculations](https://help.salesforce.com/s/articleView?id=data.c360_a_billing.htm&release=264.0.0&type=5 "Previously named Customer Data Platform orgs are billed based on contracted entitlements. Understanding which usage is included for billing helps you make data management decisions.")