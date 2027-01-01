---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ae6f5548802883184202577343c06be6818d9892b2463cbe6bf87bf7f5084b5
title: Customize Care Team Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_customize_delivered_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_customize_delivered_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2797460a2ea254e1b2073a6595756f930c4c000c448bb448aa2349065d701bd7
description: The roles that people have in the healthcare world are incredibly varied. So you have the flexibility to change the standard Health Cloud roles to ones that reflect how your organization works.
products:
  - Health
release: "264"
---
# Customize Care Team Roles

The roles that people have in the healthcare world are incredibly varied. So you have the flexibility to change the standard Health Cloud roles to ones that reflect how your organization works.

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

What if your organization is an extended care facility and calls the people you manage residents rather than patients? Or instead of care coordinators, you have case managers who interact with patients or members. It’s easy to change the text that appears throughout the app.

1. From Setup, in the Quick Find box, enter **Custom Metadata**, then select **Custom Metadata Types**.
2. Select **Manage Records** next to Health Cloud Setting.
3. Select the label you want to change and click **Clone**.
    
    For example, Careplan Role Care Coordinator.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Care Management doesn't support a custom care team role label for Careplan Role Patient.
4. Modify the Setting Value field to reflect your customized role name, and select **Active**.
    
    When you activate your customized role name, it deactivates the original setting.
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note When you change the role settings, make sure to also update the corresponding roles in the Assigned To picklist for the Care Plan Template Task object. When you change role names, existing tasks retain the original role names in the Assigned to field. You can edit these tasks to change to the new name.