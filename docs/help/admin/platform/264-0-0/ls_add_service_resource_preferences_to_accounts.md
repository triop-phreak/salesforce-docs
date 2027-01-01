---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d592455be8a37e116c3ff86469a9a0ba70b14f072381a9bf5de5ce2321618165
title: Add Service Resource Preferences to Accounts for Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_add_service_resource_preferences_to_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_add_service_resource_preferences_to_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7c88abb6b204db4dcb91f91e9f99c5768160e78f895459e871b5c30770e8b80
description: To promote assignment of required service resources and prevent assignment of excluded service resources to service appointments, designate service resources as required or excluded on accounts.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Add Service Resource Preferences to Accounts for Salesforce Scheduler

To promote assignment of required service resources and prevent assignment of excluded service resources to service appointments, designate service resources as required or excluded on accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49020e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49020e69 ">To add service resource preferences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49020e69 ">
              <ul>
                <li>Read on service resources</li>

                <li>Edit on accounts</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To use the Required and Excluded preference types, in the scheduling policy, enable the Include Only Required Service Resources and Ignore Excluded Service Resources settings respectively.

Salesforce Scheduler uses resource preference types only when users select the By work type group, appointment type, or service territory option to schedule an appointment. When users select a work type group, appointment type, and service territory, Salesforce Scheduler uses the selected values to show available resources. If you’ve enabled the resource preference settings, Salesforce Scheduler uses the preference types to filter the list of resources that appear.

If you enable only the Ignore Excluded Service Resources setting, Salesforce Scheduler filters the list of available resources and shows service resources whose preference type isn’t set to Excluded.

If you enable only the Include Only Required Service Resources setting, Salesforce Scheduler filters the list of available resources and shows only resources whose preference is set to Required. If there aren’t any resources whose preference is set to Required, Salesforce Scheduler shows all the available resources.

If you enable Include Only Required Service Resources and Ignore Excluded Service Resources, Salesforce Scheduler filters the list of resources and shows only resources whose preference is set to Required. If there aren’t any resources whose preference is set to Required, Salesforce Scheduler shows all the available resources whose preference type isn’t set to Excluded.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note Users can schedule appointments with excluded resources by selecting the By name option or the By previously scheduled service appointments option in the Select Service Resources screen.

To add service resource preferences:

1. On account, click **New** in the **Resource Preferences** related list.
2. Select a service resource.
3. Select a preference type.
    
    Salesforce Scheduler doesn't use the Preferred option.
4. Save your changes.

#### See Also

- [Scheduling Policy Rules in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_scheduling_policies.htm&release=264.0.0&type=5 "Understand the scheduling policy rules that are available in Salesforce Scheduler.")