---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c73401a9ea42c232f19d8d9f630c19a133a3d4faa8afb4a345b87aaab727dd87
title: Customize Service Level Objective and Network Usage Data Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_customize_service_level_objective_and_network_usage_data_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_customize_service_level_objective_and_network_usage_data_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fbe360513d8590df4a4fd38181108fcaada88881ca9935f0360ac1fd9e711d3
description: To ensure that you prompt includes all the fields required for analysis, customize service level objective (SLO) data fields and network usage data fields.
products:
  - Communications
release: "264"
---
# Customize Service Level Objective and Network Usage Data Fields

To ensure that you prompt includes all the fields required for analysis, customize service level objective (SLO) data fields and network usage data fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17619e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17619e71 ">To customize SLO and network data fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17619e71 ">
              <p>Salesforce org: Communications Cloud Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><samp class="parmname">Data 360</samp> org: Data Cloud Admin OR Data Cloud User</p>
            </td>

          </tr>
        </tbody>
      </table>

## Customize Service Level Objective Data Fields

To ensure that your prompt includes all the fields that you need for analysis, customize the service level objective data fields. The customization ensures that the prompt includes all the relevant data to perform a comprehensive SLO analysis.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. From the list of flows, click **Get Service Level Objective and Network Data**.
3. From the Save As New Version dropdown, click **Save As New Flow**.
4. Enter a name for the flow label.
5. Save your changes.
6. Click **Get Asset Service Level Objectives** element, and then click **Edit Element**.
7. Under the Select Fields to Store in Variable section, add or delete the fields required for your customization.
8. In the Add Asset Service Level Objective Fields to Prompt Instructions element, update the field names based on the modification of fields in the previous step.
9. Open the toolbox.
10. Under the Text Templates section, click **​AssetServiceLevelObjectiveField**.
11. In Body, update the fields queried in the Get Service Level Objective and Network Data element, and then click **Done**.
12. Click **Add Asset Service Level Objective Field Values to Prompt Instructions**.
13. In Prompt Instructions, update the fields that you previously added.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Make sure these fields follow the same sequence as the field names that you added in Add Asset Service Level Objective Fields to Prompt Instructions.
14. Save your changes, and then click **Activate**.

## Customize Network Usage Data Fields

To ensure your prompt includes all the fields that you need for analysis, customize the network usage data fields. The customization ensures that the prompt includes all the relevant data to perform a comprehensive SLO analysis.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. From the list of flows, click **Get Service Level Objective and Network Data**.
3. From the Save As New Version dropdown, click **Save As New Flow**.
4. Enter a name for the flow label.
5. Save your changes.
6. Open the toolbox.
7. Under the Formulas section, click **​​NetworkUsageStartDateThreshold**.
8. Update the formula field as required for your customizations.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_warning.png)
    
    Warning To remain within the Apex CPU limit, the number of records retrieved can't exceed 2000. Salesforce recommends to use network usage data collected over a 15-day period, with data collected at 20-minute intervals.
9. Save your changes.
10. Click **Get Network Usages** element.
11. Under the Select Fields to Store in Variable section, add or delete the fields required for your customization.
12. In the Add Network Usage Fields to Prompt Instructions element, update the field names based on the addition and deletion of fields in the previous step.
13. Open the toolbox.
14. Under the Text Templates section, click ​**​NetworkUsageFields**.
15. In Body, update the fields queried in the Get Service Level Objective and Network Data element, and then click **Done**.
16. Click **Add Network Usage Field Values to Prompt Instructions**.
17. In Prompt Instructions, update the fields that you previously added.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Make sure these fields follow the same sequence as the field names that you added in Add Network Usage Fields to Prompt Instructions.
18. Save your changes, and then click **Activate**.