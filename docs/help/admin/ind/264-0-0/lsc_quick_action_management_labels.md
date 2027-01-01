---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97f2f7c58b6c20edabe45215b3ce7ba87fd003ff68c727ab2243bcd61fc35f3f
title: Action Labels and Custom Label Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_labels.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_labels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 437be16639d3fb0fded0e544173718f783299b82714f70412f5196762e528a15
description: Reference for how the Life Sciences Cloud mobile app retrieves action labels and maps action names to Custom Labels.
products:
  - Life Sciences
release: "264"
---
# Action Labels and Custom Label Mapping

Reference for how the Life Sciences Cloud mobile app retrieves action labels and maps action names to Custom Labels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Standard Actions (Record Page)

The app gets Standard Action labels directly from the standard action metadata. Override these labels in the Translation Workbench.

## Configurable Actions

As of Summer '26, the label lookup behavior for Quick Actions and Custom Actions has changed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d262225e83">Action Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d262225e86">Before Summer '26</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d262225e89">Summer '26 and Later</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d262225e83 ">Quick Actions</td>

            <td data-label="Before Summer '26" class="slds-cell-wrap" style="vertical-align:top;" headers="d262225e86 ">The app used the Action Name as the Custom Label key (for example,
              <code>NewVisit</code>).
            </td>

            <td data-label="Summer '26 and Later" class="slds-cell-wrap" style="vertical-align:top;" headers="d262225e89 ">
              <p style="margin-bottom:0;">The app first looks up a custom label that uses the MasterLabel as the key. If there's no
                match, the app uses the built-in action name mapping for backward
                compatibility. If neither produces a match, the app shows the MasterLabel
                value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d262225e83 ">Custom Actions</td>

            <td data-label="Before Summer '26" class="slds-cell-wrap" style="vertical-align:top;" headers="d262225e86 ">The app used the MasterLabel directly from the Custom Action record.</td>

            <td data-label="Summer '26 and Later" class="slds-cell-wrap" style="vertical-align:top;" headers="d262225e89 ">
              <ul>
                <li>The app looks up a Custom Label that uses the MasterLabel as the key.</li>

                <li>If there's no Custom Label, the MasterLabel value stays as-is.</li>

              </ul>
              <p>There's no action name fallback for Custom Actions (URL, App, Utterance).</p>
              <p style="margin-bottom:0;">When the app shows a Custom Action on a record page via a Standard Action
                counterpart, it uses the Standard Action's translated label instead.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note To translate a Quick Action label on mobile, create a Custom Label in your org whose API name matches the MasterLabel of the Quick Action record. The app picks it up automatically after a metadata sync. The key used on mobile (MasterLabel) differs from the key used on the web (SObject + Action Name), so configure both labels separately.

## How Quick and Custom Action Labels Are Determined

The label for a Quick or Custom Action depends on whether it appears on mobile or the web. In both cases, create a custom label to control the displayed text.

**On Mobile**

The Life Sciences Cloud mobile app determines the label for a Quick or Custom Action in this order. The app first checks whether your org has a custom label whose API Name matches the value in the action's **Label** field. If a match exists, the custom label's translated value appears.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note To control how an action label appears on mobile, create a custom label whose API Name matches the action's Label. The mobile app picks up the label after the next metadata sync.

If no custom label matches, the app checks whether the action's API name corresponds to a standard Life Sciences Cloud action, such as New Visit, Start Remote Session, or Activity Plan Adjustment Request. If a match exists, the app shows the default translated label for that standard action.

If neither produces a match, the value entered in the action's **Label** field is shown as-is.

**On Web**

The app reads Quick Action labels on the web from the SObject's Buttons, Links, and Actions configuration. For example, if the SObject is Account and the Quick Action is Inquiry, the label shown is the one configured on the Account object under Buttons, Links, and Actions.

To override a Quick Action label translation on the web, use the Translation Workbench's Import Translated Files feature.

If the Quick Action doesn't exist on the corresponding object, the web follows the same lookup order described in the On Mobile section.

## Quick Action to Custom Label Mapping

The app maps action names to custom labels for backward compatibility. This table shows what label text appears for each action in the Life Sciences Cloud mobile app.

  
| Action Name | Custom Label Key | Value |
| --- | --- | --- |
| `activityplanadjustmentrequest` | ActivityPlanAdjustmentRequest | Activity Plan Adjustment Request |
| `createmedicalinsight` | NewInsight | New Insight |
| `email` | Email | Email |
| `inquiry` | Inquiry | Inquiry |
| `intelligentcontent` | IntelligentContent | Intelligent Content |
| `lastvisit` | LastVisit | Last Visit |
| `newvisit` | NewVisit | New Visit |
| `nextbestcustomer` | NextBestCustomer | Next Best Customer |
| `reportcomplianceactivity` | ReportComplianceActivity | Report Compliance Activity |
| `startremotesession` | StartRemoteSession | Start Remote Session |
| `survey` | Survey | Survey |
| `viewconsent` | ViewConsent | View Consent |
| `viewonline` | ViewOnline | View Online |