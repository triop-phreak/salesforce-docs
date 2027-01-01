---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81a66032c527d271d4e3768e080b6f6b5f07ff81780b41098b4a900cf6646902
title: Activate Picklist Value for Coverage Benefit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_configure_picklist_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_configure_picklist_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a40b4e0b2af85d515c4eb8287e86bd5e957e0d8c9d8080f53fdd42eada59ab6b
description: Activate the Pharmacy picklist value for all the pharmacy benefits verification requests.
products:
  - Life Sciences
release: "264"
---
# Activate Picklist Value for Coverage Benefit

Activate the Pharmacy picklist value for all the pharmacy benefits verification requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165227e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165227e66 ">To edit coverage benefit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165227e66 ">
              <p>Health Cloud Starter (for Life Sciences Cloud) permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Health Cloud Foundation (for Health Cloud) permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

You must include picklist values for these Salesforce objects and their fields.

1. From the object management settings for coverage benefit object, go to Fields and Relationships.
2. Select **Coverage Type**.
3. In the Inactive Values section, for Pharmacy, click **Activate**.

#### See Also

- [_Salesforce Help_: Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US)