---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73dddf7fc5bbb7ac492460308b6b9c9027180a404c9d895285a87cb33908f747
title: Remove a Field from the Patient Card Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_remove_fields_from_patient_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_remove_fields_from_patient_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e4f3d6b924a9c43b09005b6b8ba5c818302b86d55a6e6daa8e6354045ea0fac
description: To remove a field from the Patient Card component, delete the corresponding Patient Card Configuration record.
products:
  - Health
release: "264"
---
# Remove a Field from the Patient Card Component

To remove a field from the Patient Card component, delete the corresponding Patient Card Configuration record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29147e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29147e66 ">To create, change, or delete records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29147e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Deleting a Patient Card Configuration record frees up its sort order value for use in other records. If you inactivate the record instead of deleting it, the field is removed from the Patient Card component but you can’t reuse the sort order.

1. From the App Launcher, find and select **Patient Card Configurations**.
2. Click the name of the record for the field you want to remove, for example, **Allergies**.
3. Click ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/actions_button.png), then click **Delete**.