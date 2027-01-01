---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0f47ba1841763e01afda4acc98fc5cc888557de06bf967d932e1db35c64af49
title: Create a Standard Segment in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0463bc8c91cc5ad27267a1fb8b364436aabab02d541ef26c07d8a23b581f8071
description: Create a standard segment based on a data model object and then publish the segment to activation targets.
products:
  - Data 360
release: "264"
---
# Create a Standard Segment in Data 360

Create a standard segment based on a data model object and then publish the segment to activation targets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d28701e70">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28701e70 ">To create a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28701e70 ">
              <p>Any one of these permission sets:</p><a name="c360_a_create_a_segment__ul_jjg_cpm_d2c"><!-- --></a>
              <ul id="c360_a_create_a_segment__ul_jjg_cpm_d2c">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Filter your unified data to define a specific audience based on the data model object (DMO) you select. After you create a segment, you publish it to activation targets on a defined schedule. You can choose between standard and rapid publish when you set the segment schedule.

1. In Data Cloud, click **Segments**.
2. Click **New**.
3. Select **Use a Visual Builder**.
4. Select **Standard Segment**, and click **Next**.
5. Enter the segment details.
    1. Select a data space.
    2. For Segment On, select the data model object (DMO) that your segment is built on.
    3. Give your segment a unique name that's easily identifiable.
    4. Set the **Lookback Window** for your segment.
        
        The default is 90 days. You can set it up to 2 years. If you select Days from the dropdown, you can set a window of up to 360 days, depending on your organization's requirements.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
        
        Note The Lookback Window options are based on your organization's maximum allowed period. This setting defines the initial data range you can select. When you're in the segment, you can apply specific criteria in a container that may differ from the segment-level Lookback Window. For example, if the segment-level Lookback Window is set to 90 days and a container specifies 60 days, the container criteria takes precedence and data is pulled for only 60 days.
6. Click **Next**.
7. Choose how to publish the segment.
    
    Both standard and rapid publish types support configurable lookback window in segmentation rules.
8. Define when and how often your segment publishes to activation targets.
    
    If you plan to add segment filters, you can also select **Don't Refresh** and add the schedule later.
9. (Optional) Click **Preview** to view your segment audience and verify its accuracy. If you notice anomalies or missing members you expected to be included, review the segment rules and container configurations.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note The segment preview feature is available to users with segment view or edit rules permissions and access to data in Data Explorer.
10. Click **Save**.

The maximum number of segments that you can have in Salesforce is 9,950.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

A retail company creates a standard segment targeting customers who made a purchase in the last 60 days. They select their UnifiedIndividual DMO, set a 60-day Lookback Window, and choose Rapid Publish with a 1-hour interval running Monday through Friday to quickly push updated audience data to their Marketing Cloud Engagement activation target.

After you create a segment, activate it by publishing to an activation target. You can also create additional segments using the same DMO or refine your segment rules using container criteria.

- **[Segment On](https://help.salesforce.com/s/articleView?id=data.c360_a_segment_on.htm&release=264.0.0&type=5)**  
    Segment On defines the target object used to build your segment. You can choose an object marked as Profile or Engagement type during ingestion. For example, you can build a segment on Unified Individual, Unified Household, Account, Reservations, Sales Order, etc.
- **[Manage Data 360 Segment Schedules](https://help.salesforce.com/s/articleView?id=data.c360_a_manage_segment_schedules.htm&release=264.0.0&type=5)**  
    The segment scheduling options provide you with granular control over segment publish frequency. You can schedule your segments to run at the frequency that best suits your needs.
- **[Publish a Segment in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_publish_segment.htm&release=264.0.0&type=5)**  
    After defining your segment in Data 360, you can publish it to your activation targets whenever you want or based on a schedule when the segment was created. The standard publish schedule is 12 or 24 hours. You can also change the segment schedule by editing its properties. When you’ve reached the segment publish concurrency limit, Data 360 defers the publish of other segments. This deferral continues until the number of simultaneously running segments falls below the limit. This means that a segment scheduled at a specific time sometimes doesn’t start publishing at its scheduled time.
- **[Segment Membership Data Model Object](https://help.salesforce.com/s/articleView?id=data.c360_a_segment_membership_data.htm&release=264.0.0&type=5)**  
    Each time you publish a segment, a data model object (DMO) is created or updated to store segment membership information. To identify who's included in a segment, use the Segment Membership DMO (type Segment\_Membership). If there are no dependencies on the DMO, you can delete segment membership DMOs manually.
- **[Edit a Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_edit_segment.htm&release=264.0.0&type=5)**  
    After you create a segment in Data 360, you can edit its rules or properties to provide updates or change the purpose. Changing the segment name doesn’t change the segment API name.

#### See Also

- [_Salesforce Help_: Troubleshoot Segment Errors](https://help.salesforce.com/s/articleView?id=data.c360_a_segmentation_troubleshooting.htm&release=264.0.0&type=5 "Get tips for solving the most common segment errors in Data 360.")
- [_Salesforce Help_: Visual Segment Creation to Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_segments_to_data_cloud.htm&release=264.0.0&type=5 "Segmentation enables data analysts to curate relevant portions of data from their analyses in Tableau and seamlessly transfer them as segments to Data 360.")
- [_Tableau Help_: Visual Segment Creation to Data 360](https://help.tableau.com/current/online/en-us/segments.htm)