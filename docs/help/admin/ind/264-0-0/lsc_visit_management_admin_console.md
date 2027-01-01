---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8490da84e0e3a091549592396718db6787d49f2776dde6a3f49d9fc3b31f699
title: Configure the Visit Management Admin Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_admin_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_admin_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95ec3b8e717b9f11b9c55a9d209cf2a27bf1e3530a286c7a2dd734700e96e4bd
description: To configure what information fields users can see and how they can interact with and manage visit records, use the Admin Console.
products:
  - Life Sciences
release: "264"
---
# Configure the Visit Management Admin Console

To configure what information fields users can see and how they can interact with and manage visit records, use the Admin Console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d126974e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126974e66 ">To manage visit settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126974e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

- Use the Admin Console to customize the visit user experience at the org, user profile, or individual user level. See [Configure Visit Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_visit_settings.htm&release=264.0.0&type=5 "To customize the visit user experience at the org, user profile, or individual user level, configure the visit settings in the Admin Console.").
- Activate the trigger handlers that ensure data integrity, locking, and synchronization for the web-based app. See [Activate Trigger Handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_activate_trigger_handlers.htm&release=264.0.0&type=5 "Activate the trigger handlers that ensure data integrity, locking, and synchronization for Life Sciences Customer Engagement on the desktop site.").
- Schedule a job to make sure that the territory information in the Next Visit and Last Visit fields of account profiles is always current. See [Schedule Visit Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_sched_visit_jobs.htm&release=264.0.0&type=5 "Schedule a job to make sure the territory information in the Next Visit and Last Visit fields of account profiles is always current.").

After configuring the Admin Console, generate the metadata cache to sync changes between the desktop site and Life Sciences Cloud mobile app. See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.").

- **[Configure Visit Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_visit_settings.htm&release=264.0.0&type=5)**  
    To customize the visit user experience at the org, user profile, or individual user level, configure the visit settings in the Admin Console.
- **[Activate Trigger Handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_activate_trigger_handlers.htm&release=264.0.0&type=5)**  
    Activate the trigger handlers that ensure data integrity, locking, and synchronization for Life Sciences Customer Engagement on the desktop site.
- **[Schedule Visit Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_sched_visit_jobs.htm&release=264.0.0&type=5)**  
    Schedule a job to make sure the territory information in the Next Visit and Last Visit fields of account profiles is always current.