---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b587d45dca1b5a856d5ee660873415d9b71b006e18cdffe6b861ec9816a4ccd
title: Configure Decision Tables to Override Default Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_advanced_therapy_management_orchestration_override_default_configurations_with_decision_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_orchestration_override_default_configurations_with_decision_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9cb2c919146fbafd0d1ea0e1407e08caf87da33065908f10fe74d3fd7f2b711
description: Override default lead times, field optionality, and custody verification type for a specific set of conditions by first creating decision tables.
products:
  - Life Sciences
release: "264"
---
# Configure Decision Tables to Override Default Settings

Override default lead times, field optionality, and custody verification type for a specific set of conditions by first creating decision tables.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121730e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121730e66 ">To access the Advanced Therapy Management app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121730e66 ">Health Cloud Advanced Therapy Orchestration permission set</td>

          </tr>
        </tbody>
      </table>

The conditions required to conduct a particular therapy aren't uniform across specialties and geographies. The lead time for a work type step varies depending on country, region, or any other criteria. Similarly, the tasks for a therapy may require different fields to be optional or mandatory, based on a set of conditions. To accommodate for variances in lead time and field optionality, create decision tables. Decision tables configure metadata of input and output parameters to override default settings. In Advanced Therapy Management, decision tables generate metadata for lead time override, field optionality override, and custody verification type override.

1. From Setup, in the Quick Find box, enter Advanced Therapy Management Settings, and then select **Advanced Therapy Management Settings**.
2. Under Configure Decision Tables, click **Generate Decision Tables**.
3. Activate each decision table.