---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21c5adf66b7fc7ebb650566693a40438cfef3376ca7d1c8101f71d891d2eec71
title: Create a Condition Search Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_condition_search_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_condition_search_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8718778835d189818b3b74f4d6f398e5971fc02fd8660db47d9ad039127d0a8f
description: Use condition search groups to group a set of condition search rules.
products:
  - Consumer Goods
release: "264"
---
# Create a Condition Search Group

Use condition search groups to group a set of condition search rules.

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
      </table>

1. From the App Launcher, find and open **Condition Search Groups**, and then click **New**.
2. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51810e88">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51810e91">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d51810e88 d51810e91 ">
                  <strong>Identification</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51810e88 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51810e91 ">The name of the condition search group.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51810e88 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51810e91 ">A brief description about the condition search group.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51810e88 ">Group Code</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51810e91 ">The group code used in the KPI definition that is mapped to the external
                  condition code.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51810e88 ">Aggregation Rule</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51810e91 ">
                  <p>Defines how the individual values from multiple condition search rules of
                    the condition search group are aggregated. The options are:</p>
                  <ul>
                    <li>Sum: Adds the values retrieved from different condition search rules.</li>
                    <li>Min: Considers the minimum value retrieved from different condition search
                      rules.</li>
                    <li>Max: Considers the maximum value retrieved from different condition search
                      rules</li>
                  </ul>
                  <p style="margin-bottom:0;">Sum is the default value.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d51810e88 d51810e91 ">
                  <strong>Description</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51810e88 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51810e91 ">Description of the condition search group in languages configured for the
                  sales org.</td>

              </tr>
            </tbody>
          </table>
3. Save your changes.