---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c46d28724a3f2f5dcabb13bec1cbdbef8a137a8e3d52dad0a96dc50a05c01864
title: Request an Extension for a Release Update
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/release_updates_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.release_updates_extension.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c4867201597eaa6f8d90b53afc53f4af0126ad9f77b55e4fc72165b0171ea28
description: For some release updates, Salesforce offers a self-service option to postpone the enforcement. To determine whether a self-service extension is available, check the release update details. If an extension is available, you can request an extension from the details page of the release update.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Request an Extension for a Release Update

For some release updates, Salesforce offers a self-service option to postpone the enforcement. To determine whether a self-service extension is available, check the release update details. If an extension is available, you can request an extension from the details page of the release update.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d39273e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39273e60 ">To view release updates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39273e60 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39273e60 ">To request a self-service extension for a release update:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39273e60 ">Manage Release Updates OR Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This feature is only available for some release updates. For those updates, the self-serve option to request an extension is available 60 days before enforcement.

To request a self-service extension for a release update in more than one org, complete these steps in each org.

1. From Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**.
2. Find the release update card, and verify that the Enforcement Scheduled value is within the next 60 days.
    
    ![A release update card with a circle around the Enforcement Scheduled date in the bottom left corner.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/release_update_card_enforcement_scheduled.png)
    
    When a release update supports the option to request an extension, that option becomes available 60 days before enforcement. If the Enforcement Scheduled date is more than 60 days away, check again later.
3. Click **Get Started**. For an in-progress update, click **Resume**.
4. Review the information in these expandable sections: "What's changing," "What improvements can I see," and "How is my org impacted."
    
    When you postpone the enforcement of a release update, you delay the improvements. For security updates, delaying enforcement can leave your org exposed to known threats and increase the risk to your data.
    
    Proceed only if you accept the risk of delaying enforcement.
5. In the Enforcement Details section, click **Request an extension**.
    
    ![Enforcement Details section of a release update](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/release_update_extension_available.png)
    
    If the enforcement day is more than 60 days away, the Enforcement Details section shows “Extension currently unavailable.” Check again later.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note If any of these conditions are true, you can't request a self-service extension for the update.
    
    - The Enforcement Details section isn't visible in the section titled "Understand and minimize the impact of these changes with our step-by-step guide."
    - The org received the maximum number of extensions for this release update.
    - The Enforcement Details section shows "Extension currently unavailable" or "Extension limit reached."
6. Complete the prompts.
7. Click **Request Extension**.
    
    A message confirms your updated enforcement date. On the Release Updates page in Setup, the release update card reflects the updated enforcement date for your org. The Complete Steps By date also changes, extending the period when you can enable or disable a supported test run. The Setup Audit Trail also includes a record of the extension.

Complete the steps for the release update before the new enforcement date. On that date, Salesforce enforces the update. See [Manage Release Updates](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_manage.htm&release=264.0.0&type=5 "Review the requirements for each release update, and then test the changes. For updates with scheduled enforcement, complete the required steps before Salesforce enforces the changes. Track your progress for each release update directly in Setup.").

#### See Also

- [Release Updates](https://help.salesforce.com/s/articleView?id=xcloud.release_updates.htm&release=264.0.0&type=5 "Salesforce periodically releases updates that improve the performance, security, logic, and usability of your org, but that can affect your existing customizations. Each update gets a card on the Release Updates page in Setup.")
- [Get Information About a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_view.htm&release=264.0.0&type=5 "Each release update gets a card on the Release Updates page in Setup. Understand how the updates appear in Setup and how to view key information, such as when Salesforce enforces each update, at a glance.")
- [Manage Release Updates](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_manage.htm&release=264.0.0&type=5 "Review the requirements for each release update, and then test the changes. For updates with scheduled enforcement, complete the required steps before Salesforce enforces the changes. Track your progress for each release update directly in Setup.")