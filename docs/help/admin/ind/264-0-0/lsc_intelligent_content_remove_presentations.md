---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 383fcecbc1eb043597c6d7d28ce31a7726fdada94a1978dc5064cbccf6176e8f
title: Remove Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_remove_presentations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_remove_presentations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 043a7ea428c7d5543dc7849d7ebdc0113557983c14ab19898a1609afe65a5d47
description: Remove presentations from your org when you no longer need them.
products:
  - Life Sciences
release: "264"
---
# Remove Presentations

Remove presentations from your org when you no longer need them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d255351e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d255351e68 ">To remove presentations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d255351e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Removing a presentation from the Intelligent Content tile in the Admin Console updates the presentation record's status to Deleted but doesn't delete the record permanently. The presentation record remains in Salesforce for auditing and data integrity.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Intelligent Content**, and then select **Presentations**.
3. Sort or filter the list to find the presentation that you want to remove.
4. Click **Remove** (![Remove icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_intelligent_content_remove.png)).

After you remove the presentation, update the related files in Salesforce Files manually to make sure that:

- No presentation pages reference the files
- Your organization doesn't require the content for compliance, reporting, or audit purposes

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Always validate regulatory and data retention requirements before you delete files. Deleting files permanently can impact audit trails and historical reporting.