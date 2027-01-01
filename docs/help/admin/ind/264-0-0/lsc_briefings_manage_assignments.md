---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4af06cbe2ea4dfeab2336144d2c2f95d4d3d9537554ceba81c2ad04f7e8cc75a
title: Manage Presentation Content Definition Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_briefings_manage_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_briefings_manage_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 040ae073c1486ef9e7f1b7d85f051eae7af748ff61500f931023f231a3e4935a
description: Use the Presentation Content Definition Assignments to control which user profiles can access and receive audio briefings in your org. This configuration helps ensure the right users get timely, relevant updates. Only one Presentation Content Definition record is required for Briefings.
products:
  - Life Sciences
release: "264"
---
# Manage Presentation Content Definition Assignments

Use the Presentation Content Definition Assignments to control which user profiles can access and receive audio briefings in your org. This configuration helps ensure the right users get timely, relevant updates. Only one Presentation Content Definition record is required for Briefings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61509e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61509e60 ">To set up and configure Briefings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61509e60 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find Box, find and select **Life Sciences for Customer Engagement Setup**.
2. In the Setup page, scroll to the Configure Briefings section.
3. Click **Manage Assignments**.
    
    Only the Profiles field is editable for this record, all other fields are read-only.
4. In the new Manage Presentation Content Definition Assignments window, select the user profiles as needed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Profile assignments determine which user profiles receive daily audio briefings; users not assigned to a profile won't receive any briefings.
5. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Daily audio briefings are only generated for the assigned profiles.