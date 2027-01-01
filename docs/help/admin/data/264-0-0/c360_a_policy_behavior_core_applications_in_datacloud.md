---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d8072e7238f29283cc505b9e8397d5807714d3b7df388f929ea7688f457f7d9
title: Policy Behavior on Core Applications in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_policy_behavior_core_applications_in_datacloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_policy_behavior_core_applications_in_datacloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2d9ff746584c262bbe239a3959e07185f6d232bd6d2936ede66e9834cc50304
description: Core applications such as Related Lists and Copy Field Enrichment follow specific policy behaviors. While some features honor user-level access controls, others run in system mode and require additional security measures at the CRM level.
products:
  - Data 360
release: "264"
---
# Policy Behavior on Core Applications in Data 360

Core applications such as Related Lists and Copy Field Enrichment follow specific policy behaviors. While some features honor user-level access controls, others run in system mode and require additional security measures at the CRM level.

## Key Enforcement Callouts for Creating Core Application Configurations in Data 360

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131587e43">feature area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131587e46">how policies are enforced</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d131587e43 ">Related List</td>

            <td data-label="how policies are enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d131587e46 "><a name="c360_a_policy_behavior_core_applications_in_datacloud__ul_chv_fmw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_core_applications_in_datacloud__ul_chv_fmw_rfc">
                <li>The Data Cloud architect permission set includes View All and Modify All
                  permissions. As a result, the Data Cloud architect can have unrestricted access
                  when configuring the related list metadata.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d131587e43 ">Copy Field Enrichment</td>

            <td data-label="how policies are enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d131587e46 "><a name="c360_a_policy_behavior_core_applications_in_datacloud__ul_ej3_hmw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_core_applications_in_datacloud__ul_ej3_hmw_rfc">
                <li>The process runs in system mode, so all records are copied from Data 360
                  objects to the target CRM objects. You can then apply CRM security on top.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>