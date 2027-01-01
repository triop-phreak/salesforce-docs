---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b0b422459a2419448ebb9c92c6be4de39bbd31872b8563b8047c601652e8986
title: Steps to Bulk Delete Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_segment_user_bulk_delete_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_user_bulk_delete_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ff6abe3a611e5a75b9396f33f40401e0b0a347329e32979f9a90982e5270493
description: Complete these steps to permanently delete profiles that are members of a Personalization segment. Once deleted, the user data cannot be recovered.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Steps to Bulk Delete Profiles

Complete these steps to permanently delete profiles that are members of a Personalization segment. Once deleted, the user data cannot be recovered.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26411e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26411e38 ">To bulk delete users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26411e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_important.png)

Important Don’t use this method to process user deletions relating to the California Consumer Privacy Act (CCPA) or the European Union's General Data Protection Regulation (GDPR). The Personalization system provides a dedicated API specifically for deleting users for CCPA, GDPR, and other right-to-be-forgotten regulations. For more information, see the developer documentation at [User Lookup & Deletion API](https://developer.salesforce.com/docs/marketing/personalization/guide/user-look-up-deletion-api.html?q=user%20delete).

When deleting profiles, keep these considerations in mind.

- Personalization disables the segment so that additional users don’t join it while the deletion job is in progress.
- Personalization shows job status notifications on the segment detail screen for the segment associated with this job.
- Only one bulk user deletion job can run at a time per dataset.
- Depending on the size of the segment, the deletion process could take anywhere from a few minutes to up to five days.

Before you proceed, review [Considerations and Consequences for Bulk Deleting Profiles](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_user_bulk_delete_about.htm&release=264.0.0&type=5 "Before you bulk delete profiles, be sure to review these considerations and consequences."). Ensure that you fully understand and accept the implications of performing this task.

1. In the **Audiences** section of the main navigation, select **User Segments** | **User Segments**.
2. Double-click the desired segment.
    
    You can select a segment, a subscriber list, or a manual segment.
3. Click **Delete All Users in Segment**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note If you do not see this button, you are not logged in with sufficient permissions to perform this task.
4. Personalization prompts you to confirm that you want to proceed. Read the confirmation message. If you accept the consequences of deleting the users, click the checkbox to indicate your consent.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_warning.png)
    
    Warning You can’t stop the bulk deletion process after it starts.
5. To permanently delete all users in the selected segment, click **Confirm Delete**.
6. To view the in-progress status of the bulk deletion job, select **User Segments** | **User Segments**, select the **Show Disabled** checkbox, and double-click the segment.
    
    Selecting the checkbox ensures you can see the segment that was disabled at the beginning of the deletion process. Disabled segments show up in a lighter weight font.
7. After performing a bulk deletion, the segment remains disabled. To re-enable it, follow the instructions in [Enable a Disabled Segment for Marketing Cloud Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_enable.htm&release=264.0.0&type=5 "Re-enable a segment that has been disabled. For example, a segment can be disabled following a bulk deletion of profiles associated with the segment.").