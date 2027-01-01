---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9502e9679461ccaa7d961a27f3f4b21f9b0a557815f81429cec0f2224a10340b
title: Add the History Tab to Claim Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_the_history_tab_to_claim_records_620367.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_the_history_tab_to_claim_records_620367.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c40edb295ff49c6a5383a1d26d1b72641a5bf327ca9fcb30e01d6e1d22486889
description: Add the History tab to records to make it available to users.
products:
  - Insurance
release: "264"
---
# Add the History Tab to Claim Records

Add the History tab to records to make it available to users.

1. On a claim, click the quick access menu (the gear icon) and select **Edit Page**.
2. Click the Tabs component, then click **Add Tab**.
    
    ![Illustrates Add Tab option in the Tabs component properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_editpage_addtab.png)
3. Click the new tab and enter label values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d388907e73">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Tab Label</strong>
                  </p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d388907e82">
                  <p style="margin-bottom:0;">
                    <kbd>Custom</kbd>
                  </p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Tab Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d388907e73 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Custom Label</strong>
                  </p>
                </td>

                <td data-label="Custom" class="slds-cell-wrap" style="vertical-align:top;" headers="d388907e82 ">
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