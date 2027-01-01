---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 624663f56e74a4925092bf5eda8ff3a18d3dcca814df517c5a1d9f5037a42eed
title: Set Up a Work Type Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_set_up_work_type_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_work_type_extension.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dca4a69fdc8b449f1fefa2f708b03a6fdfcf3f3c5f1857358b25691d5a5bd7e
description: Add information about work types by using the work type extension setting. For example, use the Icon URL field to upload an icon for a work type.
products:
  - Life Sciences
release: "264"
---
# Set Up a Work Type Extension

Add information about work types by using the work type extension setting. For example, use the Icon URL field to upload an icon for a work type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92192e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92192e66 ">To access Multi-Step Scheduling features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92192e66 ">
              <p>Multi-Step Scheduling permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Multi-Step Scheduling
                features</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Work Type Extensions**.
2. Click **New**.
3. Select the work type for which you want to create a work type extension.
4. Optionally, select a parent work type.
5. Enter the URL of the icon representing the work type.
    
    Don't enter a static resource URL here. Icons referenced this way appear correctly in Lightning Experience but don't render for users on an Experience Cloud site. Instead, upload the icon image via the Documents tab in Salesforce Classic, select Externally Available Image, copy the document's image address, and use that URL as the icon's URL. For more information, see [Images Saved as Static Resources Don't Display on the Experience Cloud Site](https://help.salesforce.com/s/articleView?id=000387235&type=1&language=en_US).
6. If the work type requires scheduling, select **Scheduling Required**.
7. If the work type can be performed at child service territories that aren’t part of the parent service territory, select **Non Standard**.
8. Save your changes.