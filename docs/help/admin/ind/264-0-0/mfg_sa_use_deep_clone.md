---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1845468889c5fdf906f2a93bbf45f9be7084d20c1ab8564928e4f1a593accfdb
title: Use Deep Clone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_use_deep_clone.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_use_deep_clone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ba29a352c2111bc34e7417cb203e16b788382e32d51dc3ad65c3de952a08b96
description: Create renewals quickly and accurately by cloning key details from the original Sales Agreement, including products, pricing, schedules, and related data. Reduce manual effort, ensure data consistency, minimize errors, and improve efficiency for your sales team.
products:
  - Manufacturing
release: "264"
---
# Use Deep Clone

Create renewals quickly and accurately by cloning key details from the original Sales Agreement, including products, pricing, schedules, and related data. Reduce manual effort, ensure data consistency, minimize errors, and improve efficiency for your sales team.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60532e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60532e72 ">To deep clone a sales agreement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60532e72 ">
              <p style="margin-bottom:0;">Read, Edit permissions on Sales Agreement</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note When you use deep clone, you can clone up to a maximum of 6,000 records, including Sales Agreements, Sales Agreement Products, and Sales Agreement Product Attributes. If you exceed this limit, the cloning process fails, and you receive an error message in the in-app notifications.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note To keep the record type on the cloned Sales Agreement, make sure the record type is assigned to the profile or permission set of each user who performs a deep clone, and set a default record type.

1. From the quick actions menu on a sales agreement record, click **Deep Clone**.
2. Enter a name for the cloned agreement.
3. The start date and schedule count are prepopulated based on the original Sales Agreement. You can modify these values if needed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note
    
    If you enter a higher schedule count than the original agreement, the extra schedules will be added with empty values. If the schedule count is lower, only the corresponding number of schedules from the original will be copied. For example, if the original agreement has 5 schedules and the new one is created with 7, the extra 2 schedules will be added as empty rows without data. If the new one is created with 3 schedules, only the first 3 from the original will be copied.
4. Click **Save** to create the cloned Sales Agreement.
5. After saving, you will receive a notification confirming the deep clone is complete. Click the notification link to open and review the cloned Sales Agreement.
    
    When saved, the cloned Sales Agreement becomes a separate, independent record. You can manage, activate, or modify it like any other Sales Agreement. The original agreement remains unchanged.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note
    
    If the original Sales Agreement contains Actual Quantities, they are copied into a separate field, Cloned Actual Quantity, for historical reference. The Actual Quantity field in the cloned agreement is reset to zero so users can enter new values.