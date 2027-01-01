---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2814edb2e97bff6a80621037fcd0953ae43f117de54d174adcd0b43196a5cca9
title: Edit Totals Derived From Past KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_adjust_past_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_adjust_past_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8d0cc2e900056120dc85c1f9560c8875cbe5283c27eaffe7fc151398b1b7b4c
description: If you enable editing for past KPIs and the edit mode is All or Total, remove the corresponding validation rule for the KPI definition object.
products:
  - Consumer Goods
release: "264"
---
# Edit Totals Derived From Past KPIs

If you enable editing for past KPIs and the edit mode is All or Total, remove the corresponding validation rule for the KPI definition object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47903e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47903e66 ">To update the KPI definition settings in object manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47903e66 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the object manager settings for KPI definition, go to **Validation Rules**.
2. Edit the **Validate\_Enable\_Past\_Weeks** validation rule.
3. Clear **Active**.
4. Save your changes.

#### See Also

- [Create KPI Definitions](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_kpi_definitions.htm&release=264.0.0&type=5 "Create KPI definitions, ensuring that each KPI is tailored to specific business needs and accurately reflects performance metrics.")