---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d50b7f5b97fe1411a1269eee946d9885647a1440edd123fa6f3312510f1e05de
title: Suppress Individual Prospects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_prospect_suppress_dne.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_suppress_dne.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f31bb2ea8e43d760b8fc830bdc1099b4174a710401e22e34f027b5270222a40d
description: Use the Do Not Email field on prospect records to suppress individual prospects from receiving marketing emails. The Do Not Email field is an internal suppression tool, and selecting it doesn’t change a prospect’s opt-in status. Prospects marked Do Not Email can still receive operational emails.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Suppress Individual Prospects

Use the Do Not Email field on prospect records to suppress individual prospects from receiving marketing emails. The Do Not Email field is an internal suppression tool, and selecting it doesn’t change a prospect’s opt-in status. Prospects marked Do Not Email can still receive operational emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30749e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30749e56 ">To edit prospect records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30749e56 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open a prospect record, and click **Edit**.
2. Click to expand the Mailability Fields section.
3. Click the **Do Not Email** dropdown, and select **True**.
4. Save your changes.

To allow this prospect to receive marketing emails again, repeat these steps but change the Do Not Email field to False.