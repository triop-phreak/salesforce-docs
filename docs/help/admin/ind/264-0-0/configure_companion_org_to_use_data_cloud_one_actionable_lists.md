---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c5bbaae16470779fba4c36d0a64f4823efead36a2662937b450e06374062b8f
title: Configure Companion Org to Use Data Cloud One Actionable Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_companion_org_to_use_data_cloud_one_actionable_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_companion_org_to_use_data_cloud_one_actionable_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70417787b788cd78734a6dc4fd00b51f87168500e886a0b9538749e98c555c96
description: Set up your Companion Org to leverage the power of Data Cloud One Actionable Lists. Companion org users gain the ability to use these lists for segmentation and action. To enable this, administrators must first activate Data Pipelines and Actionable Segmentation in Setup. By assigning the appropriate licenses and permissions, you enable users in the companion org to access and utilize segments defined in Data Cloud One, empowering them with actionable customer data.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Companion Org to Use Data Cloud One Actionable Lists

Set up your Companion Org to leverage the power of Data Cloud One Actionable Lists. Companion org users gain the ability to use these lists for segmentation and action. To enable this, administrators must first activate Data Pipelines and Actionable Segmentation in Setup. By assigning the appropriate licenses and permissions, you enable users in the companion org to access and utilize segments defined in Data Cloud One, empowering them with actionable customer data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the Data Processing Engine platform license, Data Spaces, Industry Sales Excellence, Segmentation and Activation, Sonic Embedded Store Base, Data Cloud One, and Customer Data Platform add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8848e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8848e72 ">To use Data Cloud One actionable lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8848e72 ">
              <p>Data Cloud One Admin </p>
              <p style="margin-bottom:0;">Data Pipelines Base User AND Custom Data Space</p>
            </td>

          </tr>
        </tbody>
      </table>

To enable and access Data Cloud features from your companion org, see [**Access Data Cloud One from a Companion Org**](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_app.htm&type=5&language=en_US).

[Enable and set up list builder for Data One Segment](https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment_enable_data_cloud.htm&type=5&language=en_US), which requires Data Cloud processing. Enable Actionable Segmentation, which doesn’t require Data Cloud processing.

To activate data pipelines and enable Actionable Segmentation in your companion org:

1. From Setup, search for Data Pipelines and select **Getting Started**.
    
    To see this option, you must be assigned the **Data Pipelines Base User** permission set license or the **Data Pipelines Add On** permission set.
2. Enable **Data Pipelines**.
3. From Setup, in the Quick Find box, enter Actionable Segmentation, and then select **Actionable Segmentation Settings**.
4. Enable **Actionable Segmentation**.
    
    When you enable **Actionable Segmentation** in **Setup**, an auto-installed app creation request is triggered and a **CRMA** application is created for **Actionable Segmentation**. This application provides the shared folder to save datasets associated with list definitions.
5. Create a new permission set for **Data Space Data Management** and then assign the required data spaces. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).
6. Create a new user profile and in the **Standard Object Permissions** section, enable the **Read**, **Create**, **Edit**, and **Delete** permissions for the **Actionable List**, **Actionable List Member**, **Actionable List Key Performance Indicator Assignments**, and **Actionable List Column** objects. See [Provide List Creators Access to Objects](https://help.salesforce.com/s/articleView?id=ind.provide_list_creators_access_to_objects.htm&type=5&language=en_US).
7. Add **Data Space** access to the **Data Cloud One** permission set so that the user can see the segments.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_tip.png)
    
    Tip If segments aren't appearing in Actionable List Builder, change the segment's status to **Published**. See [Enable and Set Up List Builder for Data Cloud Segment](https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment_enable_data_cloud.htm&type=5&language=en_US)