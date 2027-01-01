---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe14f8c1ba7ee181a8b21a3cbe6ca8253681be13fe4377349e79cd3f92cc04ab
title: Create an Actionable List from a Data Cloud Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/list_builder_for_data_cloud_segment_create_actionable_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment_create_actionable_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2eaaa68a721c743a4fc3be4447db9068637826a54ce726efae9a9666bd299ac0
description: Use the List Builder for Data Cloud Segment feature to create an actionable list from a Data Cloud segment.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an Actionable List from a Data Cloud Segment

Use the List Builder for Data Cloud Segment feature to create an actionable list from a Data Cloud segment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access List Builder for Data Cloud Segment in their Salesforce org, including Companion org, through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7146e77">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7146e77 ">To create lists from a Data Cloud segment:</td>
              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7146e77 ">
                <p>Actionable Segmentation permission set,</p>
                <p>Data Cloud for Marketing Manager permission set OR
                  Data Cloud for Marketing Specialist permission set,</p>
                <p>and</p>
                <p style="margin-bottom:0;">Data Cloud
                  Data Aware Specialist OR Data Cloud Marketing Admin</p>
              </td>
            </tr>
          </tbody>
        </table>

Ensure that you created and published the segment that you want to use to create the actionable list. See [Create and Activate Segments](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&type=5&language=en_US).

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_warning.png)

Warning To avoid data loss in a segment, don’t publish a Data Cloud segment manually more than five times in an hour.

- When creating a new Batch Data Transform with DLOs, specifically during the creation of the Output Node, make sure that the `SfdcOrganizationId` column is selected in the Output Transform DLO.
- ![Transform DLO](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_segmentation/258_output_transform_dlo.png)
- When creating an Output Transform DLO from an existing Standard DLO and then mapping it to a Standard DMO, make sure that SfdcOrganizationId in the Output Transform DLO is mapped to ExternalSourceId in the Standard DMO. See [See Batch Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_create.htm&type=5&language=en_US).

1. From the App Launcher, find and select **List Builder for Data Cloud Segment**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_tip.png)
    
    Tip Alternatively, click **New** from the Actionable List list view.
    
    The New Actionable List window opens.
2. To create your actionable list, select a source, and then click **Proceed**.
3. Select **Data Cloud Segment**.
4. Enter a name and a description for your actionable list, and then click **Next**.
    
    See [Considerations for Naming Actionable Lists](https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment_create_actionable_list.htm&release=264.0.0&type=5 "Here are some things to keep in mind when you name an actionable list.").
5. To view data segments and fetch data for the actionable list, select a data space.
    
    You can select only the data spaces that you have access permission for.
6. Select a segment on the Account, Asset, Contact, Lead, Object, Opportunity, or Vehicle object, and then click **Next**.
    
    You can search for a segment by using the segment name or the object name. You can also sort the segment list by using the Segment Name, Created Date, and Last Publish Completed columns.
7. To keep the actionable list updated, set up the list to synchronize with the related segment periodically.
    
    During synchronization, the records removed from the Data Cloud segment are suppressed in the associated actionable list. The status of the suppressed records changes to inactive in the actionable list. When the records are reincorporated to the segment, the records revert to the active status. After every synchronization, a bell notification shows the status of the synchronization. You can synchronize the actionable list only if the associated segment has a publishing schedule. You can check the status of the synchronization in Monitor Workflow Services. See [View the Status and Details of Definition Runs](https://help.salesforce.com/s/articleView?id=ind.dpe_monitor_workflow_services.htm&type=5&language=en_US).
8. Find and select up to 10 fields that you want to show in the actionable list.
    
    By default, the preview shows 20 records containing the default columns of the object associated with the selected Data Cloud segment. To remove a field, click ![Cross icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/list_builder_for_data_cloud_segment/list_builder_for_data_cloud_segment_cross_icon.png) on the field. You can't remove the ID field. To see the records, you must have access to the records.
9. After you select the fields, to see 20 records from the actionable list, click **Update Preview**, and then click **Next**.
    
    You can view the full list in the Actionable List Members component after the list is created.
10. To configure the engagement statuses, add new statuses, select the status icons, and then select the default status.
    
    List creators and agents use these statuses in the Actionable List Members and Outreach List components, respectively, to track their engagement with the prospects.
11. To complete the creation of the actionable list, click **Proceed**.
    
    You can check the actionable list creation status in Monitor Workflow Services. See [View the Status and Details of Definition Runs](https://help.salesforce.com/s/articleView?id=ind.dpe_monitor_workflow_services.htm&type=5&language=en_US). You receive a bell notification and email notification regarding the status of the actionable list creation. After you create the list, you can access the list from the list view for Actionable Lists.
    
    The Actionable List Members component appears.

#### See Also

- [Bulk Actions for List Creators](https://help.salesforce.com/s/articleView?id=ind.actionable_list_members_create_bulk_actions.htm&type=5&language=en_US)
- [View Actionable List Members](https://help.salesforce.com/s/articleView?id=ind.view_actionable_list_members.htm&type=5&language=en_US)

## Considerations for Naming Actionable Lists

Here are some things to keep in mind when you name an actionable list.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
          </colgroup>
          <tbody>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <ul>
                  <li>The actionable list name can't exceed 60 characters, including spaces.</li>

                  <li>All spaces in the name is replaced with underscores.</li>

                  <li>The name must contain at least one letter.</li>

                  <li>Begin the name with a letter. A digit or underscore at the beginning of the name is
                    removed.</li>

                  <li>All special characters except the underscore in the name are removed.</li>

                  <li>Consecutive underscores in the name are replaced with a single underscore.</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>