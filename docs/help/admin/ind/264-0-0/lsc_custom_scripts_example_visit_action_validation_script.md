---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8c8f65907a272e8c5d17075728884b864b938265eb723e57cc1bcbd5b45d679
title: Visit Action Validation Scripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_example_visit_action_validation_script.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_example_visit_action_validation_script.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13a6f24c0f617d4b55f99c896f5ac0ae4b51c3ef088593a6ba180732a4086d5a
description: Visit action validation scripts help make sure that users follow business rules before saving, signing, or submitting a visit. These scripts run when the user selects the Save, Sign, or Submit action.
products:
  - Life Sciences
release: "264"
---
# Visit Action Validation Scripts

Visit action validation scripts help make sure that users follow business rules before saving, signing, or submitting a visit. These scripts run when the user selects the Save, Sign, or Submit action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Validation runs only for the Save, Submit, and Sign visit actions. The Sign value covers both digital signatures and paper signatures. Validation also runs for child attendee visits and for saves triggered by actions such as starting a remote session or opening an attendee visit. It doesn't run for the Withdraw action.

## Create a Custom Script and Add It to Your Org

First, configure a visit action validation script by [creating a Lightning web component](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-introduction.html). In the component's JavaScript file, add the content from either visit action validation example script.

Then, from the Custom Scripts page in the Workflow Configuration tile in the Admin Console, [add the visit action validation script to your org](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_create_custom_scripts.htm&release=264.0.0&type=5 "Custom scripts help you make sure that Life Sciences records meet your business rules. Each time a user performs an action that's part of a Life Sciences workflow, validation scripts run to prevent incorrect actions or alert users about errors. Checklist scripts show an info icon on Update Record actions so that users can see the next steps to take in the workflow. Visit action validation scripts validate business rules when a user saves, signs, or submits a visit.") with these attributes:

- For the Script Name, enter visitSampleScript.
- For the component name, enter your Lightning component name, for example, visitSampleScript.
- For the Type, select **Visit Action Validation**.

For validation to work as intended, create only one visit action validation script per org. Custom scripts don't have an Active field. Your visit action validation script is activated when you save the custom script in the Admin Console. To deactivate the script, return to the Admin Console to delete it.

Keep these considerations in mind:

- The same visit action validation script runs in the mobile app and on the desktop site, so be sure to test on both.
- If you change the Lightning component and save it, return to the Custom Scripts page in Workflow Configuration in the Admin Console. In the row for the Visit Action Validation script, select **Refresh**.
- Visit action validation scripts can return both warnings and errors. If the script returns only warnings, users see all warnings in one window, and they can choose to continue. If a script returns both errors and warnings, the errors take precedence and the action is blocked.

## Query with Permission Sets

To return different validation responses for different user groups, query the PermissionSetAssignment object in your script to check which permission sets are assigned to the current user. For example, you can return errors for one team and warnings for another based on their assigned permission sets.

When you query permission sets, the script runs as the current user. To query Permission Set and Permission Set Assignment objects, make sure that sales reps are assigned the View Setup and Configuration permission.

## Mobile App Configuration for Visit Action Validation Scripts

If you use visit action validation scripts that reference custom objects—for example, objects that store visit limit definitions—add those objects to the metadata cache configuration so that the data syncs for offline evaluation. Set the Type to **Data**, and select **Web-to-Mobile Sync**.

If your scripts query permission set assignments to apply different validation modes to different user groups, also add PermissionSetAssignment to the metadata cache. See [Mobile App Configuration for Visit Management](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_db_schema_metadata_cache.htm&release=264.0.0&type=5 "Configure object schemas and generate a metadata cache so users can manage visits on the mobile app and the desktop site.").

## Script Execution on the Mobile App and Desktop Site

The same visit action validation script runs on both the mobile app and the desktop site. To make sure that your script runs on desktop, use `async`/`await`. Scripts that use `async`/`await` still work on the mobile app, which converts them to run synchronously.

The mobile app and the desktop site handle script execution differently.

- On the desktop site, `db` actions are asynchronous. The framework awaits a `[promise]` to return results.
- On the mobile app, at runtime, the `async`/`await` keyword is stripped, and `db` calls complete synchronously. The script returns results directly in an object array. See [Understand the Format and Output for Life Sciences Custom Scripts](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_format.htm&release=264.0.0&type=5 "Understand the format and output for custom scripts in Life Sciences Customer Engagement.").
- Because the mobile app strips `async`/`await` at runtime, calling `Promise.all()` on the mobile app returns an unresolved Promise instead of the expected results. Detect the platform in your script and call `Promise.all()` only on the desktop site. On the mobile app, use the results directly. See [Example: Validate Visit Data on Save, Sign, and Submit](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_visit_data_example.htm&release=264.0.0&type=5 "This example script validates visit data when a user saves, signs, or submits a visit. It checks for required samples, product details, messages, sample dependencies, and attendee account types.").

The examples detect which platform the script is running on to return results in the correct format and fetch object fields from the query results correctly. See [Example: Validate Visit Data on Save, Sign, and Submit](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_visit_data_example.htm&release=264.0.0&type=5 "This example script validates visit data when a user saves, signs, or submits a visit. It checks for required samples, product details, messages, sample dependencies, and attendee account types.") and [Example: Validate Visit Limits](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_visit_limits_example.htm&release=264.0.0&type=5 "This example script enforces visit limits and uses custom metadata and permission sets. It checks per-rep and per-product visit limits, returns warnings and errors based on the user's permission set, and validates child attendee visits.").

- **[Example: Validate Visit Data on Save, Sign, and Submit](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_visit_data_example.htm&release=264.0.0&type=5)**  
    This example script validates visit data when a user saves, signs, or submits a visit. It checks for required samples, product details, messages, sample dependencies, and attendee account types.
- **[Example: Validate Visit Limits](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_visit_limits_example.htm&release=264.0.0&type=5)**  
    This example script enforces visit limits and uses custom metadata and permission sets. It checks per-rep and per-product visit limits, returns warnings and errors based on the user's permission set, and validates child attendee visits.