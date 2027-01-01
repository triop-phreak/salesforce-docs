---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 150755eb04eae9e744e4c409731fd59becf5ebd9823e927c0ee262beecabf8ec
title: Data Mask & Seed Policies Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_and_seed_policies_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_policies_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af5b9b79baaf8a437f8f73fff13b985b31b9c42fb179534f3adb1a396294031c
description: Use the Policies tab to create, view, edit, and delete masking policies for your org.
products:
  - Salesforce Platform
release: "264"
---
# Data Mask & Seed Policies Tab

Use the Policies tab to create, view, edit, and delete masking policies for your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Starter Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask add-on license.</td></tr></tbody></table>

## Policies Page

Use the Policies tab to create, view, edit, and delete masking policies for your production org, your sandboxes or both. Having created a policy in your sandbox, you can then run a masking job that uses that policy to mask sandbox object data.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)

Important Each time that you either create or refresh a sandbox, Data Mask & Seed automatically copies all policies from your production org into the newly created or refreshed sandbox. The production org policies that Data Mask & Seed copies overwrite your existing sandbox policies.

When you select the Policies tab, the UI opens the Policies page that shows the All Policies view. This view lists all existing masking policies associated with your sandbox or production org. When no masking policies are currently defined for the sandbox or production org, the page appears empty. For each listed policy, the UI presents the following columns of information, as available, from left to right:

- Name—you can click the name to open the policy page. The policy shown is in view-only mode
- Run on Refresh—this column shows in production org policies only. For details, see the Run on Refresh description in 'The Ribbon' section below
- Description—an optional description about the policy, provided by the user
- Last Run Date—date of the most recently run masking job that used the policy
- Last Modified Date—date of the most recent policy modification
- Last Modified By—username who most recently modified the policy
- Schedule—scheduled frequency of masking jobs that use the policy: Once, Daily, Weekly, Monthly, or Not Scheduled
- The far right column of each listed policy presents a down-arrow. Clicking it shows this list of task options:
    - Run—opens the Run Masking Job dialog. Run a masking job that uses the policy named in the dialog
    - Edit—opens the policy page. The policy shown is in edit mode and you can modify its content
    - Clone—creates a copy of the current policy and opens that copy in Edit mode. The name of the cloned policy is \[current policy name\] (1). Any subsequent clones are numbered sequentially: \[current policy name\] (2), \[current policy name\] (3), and so on. You can modify the cloned policy's content
    - Delete—opens the Delete policy dialog. You can delete the policy mentioned in the dialog

In the All Policies view, click a policy name to open the policy page. In the page, click the Edit button to transition the policy into Edit mode and you can modify its content. In the Policies page, you also create new masking policies. See [Create a Masking Policy](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_creating_masking_policy.htm&release=264.0.0&type=5 "Here’s how to create an initial masking policy to begin addressing your masking use case needs.").

Each policy specifies the objects that you want to mask and, more precisely, how you want to mask the field data contained in the object records of your sandbox. After creating a policy that addresses your masking use case needs, you can then run a masking job that uses that policy to mask your sandbox’s object data.

## Policy Page Layout

The policy page contains several different functional areas that you use when defining and updating policies.

## The Ribbon

Across the top of the policy page, is the page’s ribbon that provides these policy info and UI utilities:

- Breadcrumbs: Shows your current UI location—Policies > Policy Name. Clicking the Policies link returns you to the Policies page.
- Policy Name: Name of the policy shown.
- Locale: The locale selected for the policy, for example, Czech, Japanese, Spanish (Mexico), or English (United States).
- Run on Refresh: Identifies whether the policy is designated to run in a masking job, whenever a sandbox in the org is either created or refreshed. In your production org, you turn on the Run on Refresh feature of a policy. At any given time, you can turn on Run on Refresh in only one policy.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)
    
    Important If Run on Refresh is turned on for a policy in both the Data Mask managed package and the new Data Mask & Seed app, only the Data Mask & Seed policy runs on refreshed sandboxes.
- Schedule: Identifies whether the policy is scheduled to run in masking jobs. If so, the field shows the schedule’s run frequency, start date, and start time.
- Edit/Save: This button switches between Edit and Save. Clicking Edit transitions the policy from view-only into Edit mode and you can modify its content. Clicking Save saves any applied policy updates and transitions the policy back into view-only mode.
- Schedule: Only available when the sandbox policy is in view-only mode. This button opens the Schedule Policy dialog. You can define a masking job schedule for the sandbox policy. Schedule how often the masking policy runs (once, daily, weekly, or monthly), its start date, and start time. In a production org, you can’t run masking jobs. Therefore, the Schedule button is turned off for use in production org policies.
- Run Now: Only available when the sandbox policy is in view-only mode. This button opens the Run Masking Job dialog showing the Policy Name and Policy Description fields. Clicking Run starts a masking job that uses the policy to mask your sandbox. In a production org, you can’t run masking jobs. Therefore, the Run Now button is turned off for use in production org policies.
- Down-arrow: This button opens a list containing these options:
    - Edit policy settings—only available when the policy is in Edit mode. Select to open the Edit Policy dialog. You can update the Policy Name, Policy Description, and **Locale** fields. Updating the Locale changes the alphabet, language, and format that Data Mask & Seed uses when generating masked data for the policy's object fields. For a policy in a production org, you can also update (turn on or turn off) the Run on Refresh toggle.
    - Delete policy—select to open the Delete policy? dialog. You can delete the policy mentioned in the dialog.

## Objects Panel

On the left side of the policy page, the UI provides the Objects panel. The panel lists in alphabetical order all the objects currently included in the policy. Click the + Add button of the panel to select more objects for inclusion in the policy. When there are many objects to show, you can scroll through the list of objects. Select an object in the panel to show that object’s detail in the UI’s central area.

## Central Area

In the central area of the policy page, the UI shows all the fields of the object currently selected in the Objects panel and the masking-related details about each of those fields. Per field, these details are:

- Fields column: Identifies each field by its unique API name and field type. For example, the field `AnnualRevenue` has the field type Currency or the field `BillingCity` has the field type Text. To view both a field's API name and its label, hover over the field name to show a tooltip.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)
    
    Important Data Mask & Seed can mask object fields that are encrypted with Shield Platform Encryption's Field Level Encryption (FLE). Masking processing modifies such object fields' actual value saved in the Salesforce database, which results in a new encrypted data value.
- Categories column: Identifies the classification category of the info in that field. For example, HIPAA, GDPR, or None (info not classified). Data Mask & Seed evaluates this column's value to detect PII and automatically assign an appropriate masking option.
- Sensitivity column: Identifies the sensitivity level assigned to the field. Data Mask & Seed highlights non-public sensitivity levels—**Internal**, **Confidential**, and **Restricted**. Data Mask & Seed evaluates this column's value to detect PII and automatically assign an appropriate masking option.
- Mask Unique column: Relevant to object fields configured for masking (their Mask With value isn’t set to Skip). The selected checkbox instructs Data Mask & Seed to mask the field with a unique value for each object record.
- Mask With column: Specifies the masking option applied to the object field during a masking job, such as Clear, City, Random Characters, State, Postal Code, or URL. When viewing or editing masking policies, the **Mask With** field always shows the Mask With option currently selected for the object field. **Exception:** For the selected Mask With options **Date**, **Date Range**, **Number Range**, **Currency**, **Percent**, **Geolocation Range**, **Pattern**, and **Custom Library**, the **Mask With** field shows the actual, user-configured value for these options. **Examples:**
    - For the **Pattern** Mask With option, the **Mask With** field shows **Pattern: FX-%4d-%4d-%4d**, which is the character pattern you defined to apply when masking the field.
    - For the **Custom Library** Mask With option, the **Mask With** field shows **Highest Mountain Peaks**, which is the specific custom library you selected to apply when masking the field.

**Proactive PII Detection**

Data Mask & Seed proactively identifies object fields that likely contain personally identifiable information (PII) and automatically assigns each identified field an appropriate masking option. Data Mask & Seed evaluates these conditions to determine whether a field contains PII (only one of these conditions is necessary to qualify the field as containing PII):

- The field API name or the field label matches a specific PII category. For example, the `LastName` API name, or an API name ending with `CountryCode`. **Note:** Label matching is exact. A renamed or translated label, such as the word 'Ville' (French word for City) instead of the word 'City,' doesn't match.
- The field type is either **Email**, **Phone**, or **URL**.
- The field **Categories** value has an assigned category, such as HIPAA or GDPR.
- The field **Sensitivity** level is a non-public value: **Internal**, **Confidential**, or **Restricted**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note You can always assign your own masking option to any policy object field, overriding the automatically assigned value.

Search Tools

Across the top of the central area, use any of these search tools either by themselves or in combination:

- Quick Find: Enter text. Searches the object for field names that match the provided text. The search is case-insensitive and matches partial field names. UI shows matching fields.
- Display by Field Type: Select a field type from the list. UI shows object fields matching the selected type.
- Display by Mask Status: Select a mask status from the list. UI shows object fields matching the selected mask status.

Action Buttons

At the top far right of the central area, the UI makes these buttons available when the policy is in Edit mode. Button actions are relevant for the object currently shown in the central area:

- **Remove Object**: Clicking this button removes the object from the policy.
- **Skip All**: When editing a policy object, clicking the **Skip All** button resets the **Mask With** field option to **Skip** for all fields of the object, including fields not currently in view.
- **Add Filters**: Clicking this button opens the Filter Records dialog. Use this dialog to define an object filter, composed of filter logic and one or more filter conditions. During a masking job, the filter is applied to the object to select only those object records that match the filter. After you add one condition to the filter, the button label changes from Add Filters to Edit Filters. Clicking this button opens the Filter Records dialog and you can edit the object’s filter. For details about adding or editing an object filter, refer to the article [Filter Object Records](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_filter_object_records.htm&release=264.0.0&type=5 "Add object filters in masking policies in order that masking job processing selects for masking only the specific object records that meet your use case criteria, such as accounts in a particular region or contacts created after a specific date.").
    - When the policy is in view-only mode and the object has a filter currently defined for it, the UI makes available the View Filters button in place of the Add or Edit Filter button. Clicking the View Filters button opens the Filter Records dialog in view-only mode.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)

Important Always remember to select Save to save your policy updates. You lose any unsaved changes when you navigate away from the policy page.

- **[Create a Masking Policy](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_creating_masking_policy.htm&release=264.0.0&type=5)**  
    Here’s how to create an initial masking policy to begin addressing your masking use case needs.
- **[Filter Object Records for Masking](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_filter_object_records.htm&release=264.0.0&type=5)**  
    Add object filters in masking policies in order that masking job processing selects for masking only the specific object records that meet your use case criteria, such as accounts in a particular region or contacts created after a specific date.
- **[Run a Masking Job](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_run_masking_policy.htm&release=264.0.0&type=5)**  
    After creating a policy in your sandbox that addresses your masking use case needs, you can then manually run a masking job using that policy to mask your sandbox’s object data.
- **[Scheduled Masking Policies](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_scheduled_masking_policies.htm&release=264.0.0&type=5)**  
    After creating a policy in your sandbox that addresses your masking use case needs, you can then schedule masking jobs to be automatically run using that policy to mask your sandbox’s object data.