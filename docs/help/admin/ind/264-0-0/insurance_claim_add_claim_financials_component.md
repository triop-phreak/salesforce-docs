---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0069c5629f4c5d7fa4bd3381cdbbc40fc27098ffa49af448ce536a70824c1df
title: Add the Claim Financials Component to the Claim Record Details Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_add_claim_financials_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_add_claim_financials_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4d996c6921f869985342db2924cf90b9eb05c899a8f3ee41ee56b72728c1e73
description: Use Lightning App Builder to add the Claim Participants Lightning web component to the claim record details page.
products:
  - Insurance
release: "264"
---
# Add the Claim Financials Component to the Claim Record Details Page

Use Lightning App Builder to add the Claim Participants Lightning web component to the claim record details page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21066e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d21066e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Claims**.
2. Select a claim from the list view.
3. On the claim details page, from Setup, select **Edit Page**.
4. To add a tab, click **Add Tab** in the Tabs component properties.
5. Customize a tab by clicking it in the properties pane. You can select a different standard label, or click **Custom** and enter the tab name you want. For example, Financials.
6. From the Components pane to the left, in the **Search** field, enter **Claim Financials**.
7. To add the component to a tab, select the tab on the canvas, and then drop the component directly below it.
8. Save your changes.
9. Click **Activation**.
10. In the Activation window that opens, follow the prompts.
11. Save your changes.
12. Exit the Lightning App Builder and return to your Record page.