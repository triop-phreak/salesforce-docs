---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89d4360d681d0d4bf2b62871d3899e259d993563a3a8c9b931793db04673b203
title: Deactivate Tour Validation Rules (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_configure_tour_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_configure_tour_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61b7155104de1b887f2c1fd93da0f9a3c590f75cbba7f4868d63d38e74ced659
description: If you upgrade the Consumer Goods Cloud Managed package and are an existing user of the DSD and van sales capability, deactivate the validation rules for truck and trailer fields on the Tour object.
products:
  - Consumer Goods
release: "264"
---
# Deactivate Tour Validation Rules (Enhanced Model)

If you upgrade the Consumer Goods Cloud Managed package and are an existing user of the DSD and van sales capability, deactivate the validation rules for truck and trailer fields on the Tour object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64974e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64974e61 ">To deactivate validation rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64974e61 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

These are the validation rules that need to be deactivates.

- Tour\_Fields\_Validations1
- Tour\_Fields\_Validations2
- Tour\_Fields\_Validations3

1. From the object management settings for tours, go to **Validation Rules**
2. Click a validation rule, and then click **Edit**. You must deactivate the validation rules.
3. Deselect **Active**.
4. Save your changes.

#### See Also

- [Activate Validation Rules](https://help.salesforce.com/s/articleView?id=platform.fields_activating_field_validation_rules.htm&type=5&language=en_US)