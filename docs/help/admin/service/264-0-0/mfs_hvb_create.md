---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43ac0dfff3bd08c9129ee0d47fed296468d54cd2e1f78ce9532e8812f93872ac
title: Create a High-Volume Briefcase for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_hvb_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_hvb_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16ec848367bb1477e17110bcab6c185ad7ffb33d134588ad4dc7276eac082094
description: Create a High-Volume Briefcase by using Briefcase Builder.
products:
  - Field Service
release: "264"
---
# Create a High-Volume Briefcase for Field Service

Create a High-Volume Briefcase by using Briefcase Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48430e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48430e71 ">To create a High-Volume Briefcase in Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48430e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Briefcase Builder, and then select **Briefcase Builder**.
2. Click **New Briefcase** in the High Volume Briefcase section, and choose **High Volume**.
    
    ![The options high volume briefcase and new briefcase are highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_hvb_new_briefcase.png)
3. Enter a name and an optional description for your Briefcase.
4. Select the data to add to the Briefcase.
    
    Use object rules to configure which objects are included in your Briefcase and how the objects’ records are related to each other. To add a top-level object rule, click the + button next to Briefcase Rules, and then click the object that you want to add. To add a related object rule, select its top-level object rule in the left pane, and then click
    
    **Add Related Object**.
    
    In each object rule, use filters to specify which records from the object to include in the Briefcase.
    
    ![Object rules window opened with Filter By option highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_hvb_object_rules.png)
    
    If you have custom metadata types available, you can optionally add custom metadata rules to your Briefcase. For example, add a custom metadata rule to your Briefcase to support a custom flow in the Salesforce Field Service mobile app.
5. To add a custom metadata rule, click the **+** button next to Briefcase Rules, click **Custom Metadata**, and then select the custom metadata type that you want to add.
    
    ![Briefcase rules option is open. In the objects field, Custom Metadata is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_hvb_custom_metadata.png)
6. Assign the Briefcase to users, profiles, or user groups. These assignments determine who can access the records in the Briefcase.Users who perform various tasks can be assigned to multiple Briefcases. When assigning multiple Briefcases to one user, they get access to all the offline data combined from all the assigned Briefcases. If a user doesn’t have access to the field used to define a dataset, then that user can’t access any records for that dataset. Chatter groups, or collaboration groups, aren’t supported.
7. To save and activate the Briefcase for use, click **Activate**. To save the Briefcase’s settings without activating it, click **Save**.