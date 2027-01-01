---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3709b10172ae9450be73b786dc1b72abe600ace152dd1c787b7efe81618aa45f
title: Review Summary Context Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries_review_context_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_review_context_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24ec443c3652d1f2e38e734b2a65819c8de4f37b1dd7d7b7fa7968827bf884d4
description: To support generative AI summaries, confirm the context definitions used by the member, patient, and provider summaries are active.
products:
  - Health
release: "264"
---
# Review Summary Context Definitions

To support generative AI summaries, confirm the context definitions used by the member, patient, and provider summaries are active.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31967e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31967e64 ">To review context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31967e64 ">Context Service Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Context Definitions**.
2. Locate the **Member Summary**, **Patient Summary**, **Provider Summary**, and **Facility Summary** context definitions.
3. Verify that each context definition is active and that the nodes, attributes, and tags macth your orgs configuration.

#### See Also

- [_Salesforce Help_: Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&language=en_US)