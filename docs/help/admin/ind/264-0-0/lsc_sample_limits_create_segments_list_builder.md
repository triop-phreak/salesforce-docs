---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a29ff9c2ac42f8b195653b89d399e7de52812a589ff666339c478741d119e26
title: Create Account Segments with List Builder for Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limits_create_segments_list_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_create_segments_list_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f832cba79aff107b947bf15d6e05aa84676b3659a770856c2081df97c7e2461
description: Create account segments by using Data 360 segments and Salesforce List Builder. This approach allows you to generate actionable lists directly from Data 360 segment data.
products:
  - Life Sciences
release: "264"
---
# Create Account Segments with List Builder for Data 360

Create account segments by using Data 360 segments and Salesforce List Builder. This approach allows you to generate actionable lists directly from Data 360 segment data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d146400e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146400e66 ">To manage sample limits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146400e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146400e66 ">To create lists from a Data Cloud segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146400e66 ">
              <p>Actionable Segmentation permission set</p>
              <p>AND</p>
              <p>Data Cloud for Marketing Manager
                permission set OR Data Cloud for Marketing Specialist permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data
                Cloud Data Aware Specialist OR Data Cloud Marketing Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, complete these steps.

- [Enable and configure the required add-ons and permissions](https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment_permissions.htm&language=en_US).
- [Enable and set up List Builder for Data 360 segments](https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment_enable_data_cloud.htm&language=en_US).

Then you can use List Builder to create actionable lists.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Sample Limits**, and then **Segmentation**.
3. Select **Manage Segmentation**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note From the App Launcher, you can also find and select **Actionable Lists**.
    
    The Actionable Lists page opens.
4. On the Actionable Lists page, create a new actionable list.
5. Select **Data Cloud Segment** as the source, and then click **Next**.
6. Enter a name and a description for the actionable list.
7. In the Actionable List Type field, select **Healthcare Provider List**.
8. To finish creating the actionable list, complete [the remaining steps](https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment_create_actionable_list.htm&language=en_US).

After you create an account segment, return to the Sample Limits tile in the Admin Console to initialize sample limits for those accounts.

#### See Also

- [Create Actionable Lists by Using List Builder for Data Cloud Segment](https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment.htm&language=en_US)
- [Initialize Sample Limits for Accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_initialize_job.htm&release=264.0.0&type=5 "To initialize the sample limit templates that are assigned to healthcare professional (HCP) and healthcare organization (HCO) accounts for the first time, run the Assign Sample Limit Templates to Accounts job. When you initialize the templates, provider sample limit records are created for each account and product based on the sample limit template and rules.")