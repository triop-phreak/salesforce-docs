---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 166b80fa8bb4179d1aa2f18f4164a78af20d58e87bda8ead52af4b4ea124cc14
title: Set Up Support Processes and Record Types for Payers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_utilization_management_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df7c1efadc94a3ace8a0a8c8784763ffa502b170ffd8a00b7ea33b6a5e695271
description: In order to use Omniscript processes included in Omnistudio, configure support processes and record types that support Utilization Management. Assign profiles and page layouts to record types to determine which record types apply when users create, edit, or view records.
products:
  - Health
release: "264"
---
# Set Up Support Processes and Record Types for Payers

In order to use Omniscript processes included in Omnistudio, configure support processes and record types that support Utilization Management. Assign profiles and page layouts to record types to determine which record types apply when users create, edit, or view records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38296e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38296e66 ">To set up support processes and record types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38296e66 ">Health Cloud Utilization Management permission set</td>

          </tr>
        </tbody>
      </table>

Create support processes for Utilization Management and then associate them with record types for the Case object. A support process determines the values that appear in a case record's Status field, depending on the case record type.

For example, a PreAuthorization support process includes these case status values: Intake, Admin Review, Nurse Review, MD Review, P2P Review, Determination, and Closed. A Concurrent Review support process includes these case status values: New, Admin Review, Nurse Review, MD Review, P2P Review, and Closed.

1. Create support processes for Utilization Management:
    1. From Setup, enter Support Processes in the Quick Find box and select **Support Processes**.
    2. Click **New** and select **Master** from Existing Support Process.
    3. Enter a name and description for the support process.
    4. Save your changes.
    5. Specify the Case Status values for this support process and save your changes.
2. From Setup, open the Object Manager, and go to the Case object.
3. Under Record Types, click **New**.
4. Select **Master** from Existing Record Type.
5. Provide a label, name, and description for the record type.
6. Select the relevant support process. For example, for the PreAuthorization case record type, select the PreAuthorization support process.
7. Select **Active** to activate the record type.
8. Select **Make Available** next to a profile to make the record type available to users with that profile.
9. For selected profiles, select **Make Default** next to a profile to make it the default record type for users of that profile.
10. Click **Next**.
11. Choose a page layout option to determine what page layout displays for records with this record type:
    1. To apply a single page layout for all profiles, select **Apply one layout to all profiles** and choose the page layout from the dropdown list.
    2. To apply different page layouts based on user profiles, select **Apply a different layout for each profile** and choose a page layout for each profile.
12. Save your changes.
13. Repeat the steps to create record types and assign profiles and page layouts in these objects: Care Request, Care Request Extension, Care Request Item, Care Diagnosis, and Care Request Drug.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)
    
    Important Create a record type named **PreAuthorization** in each of these objects to enable your users to manage authorization requests.

#### See Also

- [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US)
- [Configure Statuses for Authorization Requests](https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_status.htm&release=264.0.0&type=5 "Care requests move through a series of steps from submission to approval. To get a clear understanding of the progress and assignment of requests, it’s critical to track the real-time status.")