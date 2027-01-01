---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84a6f92f06b6e37653cea012921c3a46388069ff45694d597e671503f267d712
title: Grant Access to Records for Social Determinants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_social_determinants_sharing_setings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_social_determinants_sharing_setings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69d4d50a42e3bf2a79015d207f1a5c8411e5c906d77d392de85627293dac9f81
description: Use sharing settings to specify the level of access your users have to records and fields used to assign and track information about social determinants. Organization-wide sharing settings specify the default level of access users have to each other’s records. You use organization-wide sharing settings to lock down your data to the most restrictive level.
products:
  - Health
release: "264"
---
# Grant Access to Records for Social Determinants

Use sharing settings to specify the level of access your users have to records and fields used to assign and track information about social determinants. Organization-wide sharing settings specify the default level of access users have to each other’s records. You use organization-wide sharing settings to lock down your data to the most restrictive level.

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

For example, users have object-level permissions to read and edit care barrier types, and the organization-wide sharing setting is Read-Only. By default, those users can read all care barrier type records but they can’t edit them unless they own the record or are granted other permissions.

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. Grant access to the following objects by setting their visibility to public access.
    
    - Care Barriers
    - Care Barrier Determinants
    - Care Barrier Types
    - Care Determinants
    - Care Determinant Types
    - Care Intervention Types
    
    If you don’t want your users to create barrier types or determinant types, restrict them to public read-only access to those objects.
3. Save your changes.