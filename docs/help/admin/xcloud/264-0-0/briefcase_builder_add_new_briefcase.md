---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e0095fcefe55b7c72cbf99659ad3b4c16666a77ab589cbfe22860cc9c20af72
title: Create a Briefcase
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/briefcase_builder_add_new_briefcase.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_add_new_briefcase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 103131d05e8e622c7b876884e5dc23e65881f1458aa55df8d2850ebbf3c4a43f
description: Create a briefcase by using Briefcase Builder in Setup.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Create a Briefcase

Create a briefcase by using Briefcase Builder in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2158e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2158e47 ">To create a briefcase in Setup:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2158e47 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Briefcase Builder, and then select **Briefcase Builder**.
2. Click **New Briefcase**.
3. Enter a name and an optional description for your briefcase.
    
    ![The fields to enter the name, developer name, and description of the briefcase](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/briefcase_builder/images/briefcase_builder_create_name.png)
4. Select the data to add to the briefcase. Use object rules to configure which objects are included in your briefcase and how the objects’ records are related to each other.
    
    To add a top-level object rule, click the **+** button next to Briefcase Rules, and then click the object that you want to add. To add a related object rule, select its top-level object rule in the left pane, and then click **Add Related Object**.
    
    In each object rule, use filters to specify which records from the object to include in the briefcase.
    
    For more information on your options for object rules and filters, see [Data Selection](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_select_record_data.htm&release=264.0.0&type=5 "Learn how you can use object rules and filters to select the most relevant records for your mobile workforce.").
    
    ![The fields to configure an object rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/briefcase_builder/images/briefcase_builder_create_objects.png)
5. For the Offline App (Salesforce Mobile App Plus), you can optionally enable offline priming for file attachments.
    
    In the settings for an object rule, select **Enable file attachments**, and then enter the maximum number of files to return for each record. You can optionally filter file attachments by file size or file type.
    
    The total number of files returned by an object rule is calculated by the maximum files per record multiplied by the maximum records returned. The total number of files returned by a briefcase is the sum of files returned by all object rules in the briefcase. For example, an Account object rule with 10 maximum records and 2 maximum files per record returns up to 20 files. A Contact object rule with 20 maximum records and 3 maximum files per record returns up to 60 files. A briefcase with the Account and Contact rules returns up to 80 files.
    
    You can configure up to 100 file attachments across all active briefcases.
    
    ![The File Attachments section of a briefcase rule’s settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/briefcase_builder/images/briefcase_file_attachments.png)
6. If you have [custom metadata types](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_about.htm&type=5&language=en_US) available, you can optionally add custom metadata rules to your briefcase. For example, add a custom metadata rule to your briefcase to support a custom flow in the Salesforce Field Service mobile app.
    
    To add a custom metadata rule, click the **+** button next to Briefcase Rules, click **Custom Metadata**, and then select the custom metadata type that you want to add.
    
    ![The tab to select a custom metadata type for a briefcase rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/briefcase_builder/images/briefcase_builder_create_custom_metadata.png)
    
    For more information on custom metadata rules, see [Data Selection](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_select_record_data.htm&release=264.0.0&type=5 "Learn how you can use object rules and filters to select the most relevant records for your mobile workforce.").
7. Assign the briefcase to users, user groups, or profiles. These assignments determine who can access the records in the briefcase.
    
    Only user groups are supported. Chatter groups, or collaboration groups, aren’t supported.
    
    Users who perform various tasks can be assigned to multiple briefcases. When assigning multiple briefcases to one user, they get access to all the offline data combined from all the assigned briefcases. If a user doesn’t have access to the field used to define a dataset, then that user can’t access any records for that dataset.
8. Select the external client apps that you want to associate with this briefcase. For more information on considerations for the apps that you associate with the briefcase, see [App Selection](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_app_select.htm&release=264.0.0&type=5 "Learn important considerations about selecting external client apps to associate with your briefcases.").
9. To save and activate the briefcase, click **Activate**. To save the briefcase’s settings without activating it for use, click **Save**.