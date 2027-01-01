---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc0feeba30b3dfc7da90d03f671bccad7e93733f27891c2c5e64f122f256656e
title: Customize Picklists and Fields for Social Determinants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_social_determinants_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_social_determinants_picklists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 445d1c5c3a960951592baea5d5656e16125c4406ec3ec343a9ddf9ac402f0e3c
description: You can specify picklist values that are meaningful to your organization and users for the Care Determinant Type, Care Barrier Type, and Care Intervention Type objects. If your company uses custom values for the Status and Priority fields, you can add or change them as well.
products:
  - Health
release: "264"
---
# Customize Picklists and Fields for Social Determinants

You can specify picklist values that are meaningful to your organization and users for the Care Determinant Type, Care Barrier Type, and Care Intervention Type objects. If your company uses custom values for the Status and Priority fields, you can add or change them as well.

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
      </table>

1. From the management settings for the object whose picklist values you want to edit, go to the Fields & Relationships related list, and click the name of the picklist field to update.
    
    For example, for the Care Determinant Type object, you can add or edit values for the Type field.
2. In the Picklist Values section, click **Edit** next to a value.
3. Change the value’s name, and optionally make the value the default for the master picklist.
4. Optionally, click Search Layouts and remove the date and time fields from the Default layout.
    
    Removing the fields ensures that only the barrier type name appears in the search box.