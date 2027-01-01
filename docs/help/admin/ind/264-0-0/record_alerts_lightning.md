---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4cddcadb7bbea3a446b2c1d4d58bfcbb0d2ab3d4c87629d43135925a757421a
title: Configure Record Alerts in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_lightning.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_lightning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccbf0bf02facf3e2515f9aaf150dbe5f3308204126a0f303c492f25cd12bf9d9
description: Add the FlexCard component to the record page so that your users can view record alerts in their console.
products:
  - Manufacturing
release: "264"
---
# Configure Record Alerts in Lightning Experience

Add the FlexCard component to the record page so that your users can view record alerts in their console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2733e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2733e43 ">To use FlexCards and Integration Procedures for <span>Record Alerts</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2733e43 ">
              <p style="margin-bottom:0;">Omnistudio Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Follow the instructions to enable [Standard OmniStudio Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_omnistudio_content_and_runtime.htm&type=5&language=en_US).
2. In Lightning App Builder, on the record page that you're editing, drag the **FlexCard** standard component from the Components panel to the Lightning page canvas. Position it where you want it to appear.
3. In the properties panel, select the kind of FlexCard to use.
    
    For example, to aggregate record alerts across financial account transactions, financial accounts, and person accounts, select **ServiceExcellenceAlertCard**.
    
    If you don’t need your alerts to be aggregated when they’re displayed to the user, select **ServiceExcellenceGenericAlertCard**.
4. Specify the maximum number of alerts (up to 20) to display in the component.
    
    Use syntax like this: `{"Limit":5}`.
    
    ![Service Excellence Alert Card Configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-record_alerts-264-0-0-production-enus/6a47dcc1-7428-40ee-ac0e-477f5d751dd1/record_alerts/images/record_alerts_generic_lab.png)
5. If you're using the ServiceExcellenceAlertCard, specify the maximum number of aggregated alerts (up to 10) to show in the component.
    
    Use syntax like this: `"ChildLimit":5`.
    
    To aggregate alerts, use syntax like this:`"AggregateAlerts":true`, separated by commas and surrounded by curly brackets.
    
    For example:
    
    ```
    {"Limit":5, "ChildLimit":5, "AggregateAlerts":true}
    ```
    
    ![Service Excellence Alert Card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-record_alerts-264-0-0-production-enus/6a47dcc1-7428-40ee-ac0e-477f5d751dd1/record_alerts/images/record_alerts_lab.png)
    
    Field names are case-sensitive.
6. Save your changes. If your page is new, activate it.

#### See Also

- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)
- [Activate, Configure, and Publish Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.os_activateconfigureand_publish_flexcards.htm&type=5&language=en_US)