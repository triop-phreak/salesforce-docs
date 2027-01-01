---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d67f0496b6bd6aae698f808bb26062ffa5f3da8dbefd5dc7e9edb2587a602efd
title: Add the History Tab to Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_the_history_tab_to_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_the_history_tab_to_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3601c1c3c358be1155c0402cd5caaaa7e145275ddfe0e1febe5033f85107902
description: Add the History tab to records to make it available to users.
products:
  - Insurance
release: "264"
---
# Add the History Tab to Records

Add the History tab to records to make it available to users.

1. On a quote, claim, or policy, click the gear icon, then select Edit Page.
2. Click the Tabs component, then click **Add Tab**.
    
    ![Illustrates Add Tab option in the Tabs component properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_editpage_addtab.png)
3. Click the new tab and enter:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d310551e73">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Tab Label</strong>
                  </p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d310551e82">
                  <p style="margin-bottom:0;">
                    <kbd>Custom</kbd>
                  </p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Tab Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d310551e73 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Custom Label</strong>
                  </p>
                </td>

                <td data-label="Custom" class="slds-cell-wrap" style="vertical-align:top;" headers="d310551e82 ">
                  <p style="margin-bottom:0;">
                    <kbd>History</kbd>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![Custom Tab Label defined as History](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_editpage_tablabelhistory.png)
4. Find the **Insurance History** component, then drag it to the new History tab.
    
    ![Illustrates how to add a component to a tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_editpage_draginshistory.png)