---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcd9c1d66302e8a5125964eb05b40809e24938cef8bb80754ad7ef3e87942e76
title: Evaluate a Measure to Create a Care Gap
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_integrated_care_management_evaluate_measure_to_create_care_gap.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_evaluate_measure_to_create_care_gap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2f03cfd2946ef14a2f482babbd1df840a5c4f62bb3f76b7c87ce2119aaa256a
description: Evaluate a clinical measure and identify gaps in patient care.
products:
  - Health
release: "264"
---
# Evaluate a Measure to Create a Care Gap

Evaluate a clinical measure and identify gaps in patient care.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d242194e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242194e66 ">To evaluate a measure</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242194e66 ">Read access on Clinical Measure</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242194e66 ">To create a care gap</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242194e66 ">Write access on Care Gap</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the care gap interface in the patient record page and click **New Care Gap**.
2. Select an active measure to evaluate.
3. Click **Next**.
4. Select a reporting period and review the measure details.
5. Click **Evaluate Measure**.

You can see the newly created care gap at the top of the list in the care gap interface. If the evaluated measure has an associated problem definition, the care gap name is the same as the associated problem definition name. If the measure has no associated problem definition, the care gap name is the same as the measure name.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note You can re-evaluate or manually close an open care gap directly on the interface by clicking ![The icon of the dropdown arrow button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/lex_icon_action_list_item_dropdown.png) for the care gap you want to edit.

#### See Also

- [_Salesforce Help:_ Guidelines on Care Gap Updates](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_care_gap_guidelines.htm&type=5&language=en_US)