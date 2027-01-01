---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d229fa87f0a86f578152888899622d9bada5d3d353a21b0947cd17cffad68347
title: Enable Care Coordinators to Create Multiple Care Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_add_multiple_care_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_add_multiple_care_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e255b9fa9f9018129bce8879b6984f9fe67dca319eaf9caeee0fa409f8147efa
description: Give care coordinators the ability to create one or more care plans per patient and organize a patient’s care into focused, manageable components. Before care coordinators can create multiple care plans, you must enable the option in your org.
products:
  - Health
release: "264"
---
# Enable Care Coordinators to Create Multiple Care Plans

Give care coordinators the ability to create one or more care plans per patient and organize a patient’s care into focused, manageable components. Before care coordinators can create multiple care plans, you must enable the option in your org.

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
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note This option is enabled by default in new orgs. You can disable the setting to allow only a single care plan per patient.

1. From Setup, enter Custom Settings in the Quick Find box, then select **Custom Settings**.
2. In the list of custom settings, click Manage next to the Health Cloud Feature Toggles custom settings.
3. Click **Edit** next to Multiple Care Plans.
4. Select the **Enabled** checkbox.
5. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you disable the Multiple Care Plans checkbox, there are no triggers blocking the creation of multiple care plans. It simply changes what you see in the console. You no longer have the option to create a new care plan from Patient Navigation and you can only see the one care plan record. We don’t recommend enabling and disabling the checkbox multiple times as it can cause issues with data.