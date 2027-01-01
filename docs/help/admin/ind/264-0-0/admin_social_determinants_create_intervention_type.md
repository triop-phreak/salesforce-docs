---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 192473e232d31da2e5db74bb24b9da6043f183b98935c87c084412ff90cef1d8
title: Create Intervention Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_social_determinants_create_intervention_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_social_determinants_create_intervention_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7993c0d5b24d8a24054a0e6eab1db8f290157cc8913bd34f0237a51f8292e961
description: Intervention types make up the standard, defined list of available referrals, programs, or other interventions maintained in your organization, including the related codes and code types.
products:
  - Health
release: "264"
---
# Create Intervention Types

Intervention types make up the standard, defined list of available referrals, programs, or other interventions maintained in your organization, including the related codes and code types.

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

1. From the App Launcher, find and select **Care Intervention Types**, and click **New**.
2. Enter the name of the intervention such as Meals on Wheels.
3. To make the intervention type available to use, select **Active**.
4. Optionally, select an intervention type, a medical code type for the intervention type, and enter the code associated with the medical code type.
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Create a custom lookup field on the Activity object that looks up to the Care Intervention Type object. Set the field-level security for all profiles that use this field.