---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97db3222a1f03429b4dbe253a96e9ead1bbe8f711f3a8056a38a723dcef0130d
title: Override Status Validations on Sales Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_override_status_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_override_status_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68ea6f27b59f8c17f77cd328cbcc6008021ca2ebb15a8cc02044c2e02b1bdedc
description: Override predefined status validations on Sales Agreement to gain greater control and flexibility in managing sales agreements. This helps users modify active sales agreements, customize how actuals are calculated, and complete updates regardless of the Sales Agreement status. When disabled, standard system validations continue to apply. With this flexibility, teams can easily manage amendments, correct errors, handle renegotiations, support product lifecycle updates, and ensure that agreements are accurate and aligned with evolving business needs.
products:
  - Manufacturing
release: "264"
---
# Override Status Validations on Sales Agreements

Override predefined status validations on Sales Agreement to gain greater control and flexibility in managing sales agreements. This helps users modify active sales agreements, customize how actuals are calculated, and complete updates regardless of the Sales Agreement status. When disabled, standard system validations continue to apply. With this flexibility, teams can easily manage amendments, correct errors, handle renegotiations, support product lifecycle updates, and ensure that agreements are accurate and aligned with evolving business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75435e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75435e72 ">To override predefined status validations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75435e72 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Sales Agreements, and then select **Sales Agreements**.
2. On the Sales Agreement Setup page, in the Override Predefined Status Validations section, do one of these.
    1. To allow updates and calculations across all Sales Agreement statuses, turn on Override Predefined Status Validations.
    2. To apply standard status based validations, turn off Override Predefined Status Validations.
3. Click **Save**

When this setting is turned on, the Override Predefined Status Validation checkbox appears on each Sales Agreement record. Select this checkbox to override standard status based restrictions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note When Override Predefined Status Validations is enabled, you gain the flexibility to change the previously selected Actual Calculation Mode, which defines how actuals are calculated for a sales agreement record. However, once the Actual Calculation Mode is changed, previously calculated actuals will no longer be considered for the calculations.