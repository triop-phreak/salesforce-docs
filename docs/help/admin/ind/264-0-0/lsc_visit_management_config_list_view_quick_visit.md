---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 406d9115703ca06c7d8ee4614a3f1073f62466d52c4155937e4817262fb51249
title: Configure Actionable List View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_list_view_quick_visit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_list_view_quick_visit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cecaae9e816032a455961dba3ddf897890e20873d6c2772810f1e09d594465ce
description: Configure Actionable List View, also known as Quick Visit, so that field reps can perform routine tasks from a list view. Streamline mobile workflows with card-based lists and embedded quick actions to perform tasks.
products:
  - Life Sciences
release: "264"
---
# Configure Actionable List View

Configure Actionable List View, also known as Quick Visit, so that field reps can perform routine tasks from a list view. Streamline mobile workflows with card-based lists and embedded quick actions to perform tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193769e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193769e68 ">To manage visit settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193769e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, use the Quick Find box to find and select **App Manager**.
2. Edit your mobile app and make sure the **Visits** tab is added to Navigation Items.
3. Create or edit a visit list view. See [Create a Custom List View in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.customviews_lex.htm&language=en_US).
    
    The first five columns map to the mobile card layout. Row 1 shows the first column. Row 2 shows the second column. Row 3 shows the third, fourth, and fifth columns.
4. From the App Launcher, find and select **Life Sciences Commercial**.
5. Select **Admin Console**, and then select **Quick and Custom Action Administration**.
6. Select **Custom Actions**.
7. Select **New**.
    1. For Action Target, enter GoTo.
    2. For Target Parameters, enter the API name of the related list for the specific sidebar menu.
        
        If you leave this field blank, the action opens the Visit Engagement page without jumping to a specific section.
    3. For Quick Action, enter a unique API name and copy the name.
8. From the object management settings for visits, go to **Buttons, Links, and Actions**.
9. Select **New Action**.
    1. For Action Type, select **Lightning Component**.
    2. For Name, paste the exact Quick Action name copied step in 7c.
10. Add the new action to the visit page layout or Lightning record page.
11. Generate the metadata cache. See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.").