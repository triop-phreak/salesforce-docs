---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 597f58b57fda5158de1f8d35eab836da5346777f1e179cfec0d9e4fc6174b604
title: Create a Batch Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_batch_create_batch_persnl.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_batch_create_batch_persnl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a66fa222088c54cde1da3ab5326a606953d1ad36e59e1cda9290a2794b5ff2a
description: Create and configure a batch personalization to generate personalization decisions for a customer segment.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create a Batch Personalization

Create and configure a batch personalization to generate personalization decisions for a customer segment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6537e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6537e40 ">To create batch personalizations</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6537e40 ">
              <p>Personalization Batch Decision</p>
              <p style="margin-bottom:0;">Market Segment Definitions</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, search for and select **Batch Personalizations**.
2. Click **New**.
3. In the New Batch Personalization window, select a data space.
    
    The data space you select determines the target segments that are available for you to select from.
4. Select a target segment.
    
    You can select individual or unified individual segments. The segment you select can impact the personalization points available for selection in the subsequent step.
    
    - Selecting a segment rooted on the individual object makes all personalization points available for selection.
    - Selecting a segment rooted on the unified individual object makes only personalization points that have data graphs built against the same unified individual object available for selection.
5. Select a personalization point to evaluate the target segment against and click Next.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_important.png)
    
    Important If the personalization point is configured against a profile data graph rooted on the unified individual object, all individual IDs of that object receive the same decision output. To avoid unnecessary credit consumption for duplicate decisions, Batch Personalizations select only one underlying individual ID to generate the decision output.
6. (Optional) Select contact points to filter your target segment for batch personalization and click **Next**.
    
    Contact point filtering makes sure that batch personalization generates decisions for only individuals who can be contacted using outbound channels like email, SMS, and so on.
    
    Contact points available for selection are based on the contact point DMOs defined on the profile data graph used in the personalization point.
    
    You can select multiple contact points. Decisions are processed only for ‌profiles with at least one of the selected contact points. If you don't select a contact point, decisions are made for every profile in the target segment.
7. Enter a batch personalization name and an optional description.
    
    The batch personalization API name, output DMO label, and output DMO name are auto-generated. The output DMO name is used to name the DMO where batch personalization decisions are saved.
    
    The output DMO is used in Data 360 DMO Activations to send the batch personalization decision output to a 3rd party system like MCE, Azure, SFTP, GCP, or S3. For more information about DMO activations, see [Activation for Data 360 Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_dmo_activation.htm&type=5&language=en_US).
8. (Optional) Update the batch personalization schedule.
    
    By default, this field is set to the existing schedule of the selected segment. To change the schedule, edit the publish schedule of the segment selected for this batch personalization. Possible refresh options include 1hr, 4hrs, 12hrs, 24hrs, and no refresh.
9. Select a refresh type.
    
     
    | Option | Description |
    | --- | --- |
    | Full | This option generates new decisions for all members in a segment. |
    | Incremental | This option generates decisions only for the new members added to the segment after the last run. |
10. (Optional) To trigger the linked DMO activation when a batch personalization completes, select **DMO Activation Trigger**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note Selecting this checkbox doesn’t automatically create an associated DMO activation. Use Data 360 Activations to create a DMO activation against the batch personalization output DMO.
11. (Optional) Select the status of batch personalization.
    
    You can either activate or pause a batch personalization. Only an active batch personalization generates decisions when the associated segment refreshes. You can have 20 active batch personalization jobs.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note To determine whether a batch personalization job is active, check the Batch Status attribute in the batch personalization object. This attribute indicates only the object synchronization status. It doesn't dictate whether the batch personalization job runs.
12. Save the batch personalization.
13. Active batch personalizations automatically run when the selected segment refreshes. To manually trigger a batch personalization, select Run Batch Personalization from the action menu.
    
    Batch personalization decisions are stored in the related output DMO for 30 days. All decisions are recorded in the personalization log for analytics and attribution reporting.

After creating a batch personalization, make sure you create a corresponding DMO activation in Data 360 to send the outputs of the batch personalization to a third party system. For more information, see [Activation for Data 360 Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_dmo_activation.htm&type=5&language=en_US).