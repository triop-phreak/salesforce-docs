---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d31195bc227f9029efb2806f39b41b5f9f52b1704d3d9f18787ca0cb5c093ca4
title: Policy Behavior When Querying Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_policy_behavior_when_querying_data_in_datacloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_policy_behavior_when_querying_data_in_datacloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6332bb5665c49ab374ef84848a93caddd13221ad1a6b5b55e9d59f378e8de5d
description: When you query data in Data 360, whether through Data Explorer, Profile Explorer, or Tableau, governance policies control what you can retrieve. Even if metadata is visible in the UI, actual access is enforced at query time to protect sensitive data.
products:
  - Data 360
release: "264"
---
# Policy Behavior When Querying Data

When you query data in Data 360, whether through Data Explorer, Profile Explorer, or Tableau, governance policies control what you can retrieve. Even if metadata is visible in the UI, actual access is enforced at query time to protect sensitive data.

## Key Enforcement Callouts When Consuming Query API

Here's how governed data behaves in Data 360, including its unique policy rules and exceptions.

In general, when querying data:

- Users can query objects if they have access as defined by the policy.
    - Users can query DMOs if they have access to them. There's no underlying access check on DLOs.
    - Users can query data graphs if they have access to the ID and value DMOs and all their fields. There's no underlying access check on DMOs or CIOs used within the data graph.
    - Users can query calculated insights if they have access to the underlying calculated insight object.
- Field enforcement is applied at the query layer. Users can query fields only if they have access as defined by the policy.
- The View All and Modify All data object permissions don't apply when querying data.
- Users can create or edit masked fields if they have access to the underlying objects and fields. Masking applies at the query layer and doesn’t prevent data input or updates.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197799e73">feature area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197799e76">how policies are enforced</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d197799e73 ">Data Explorer</td>

            <td data-label="how policies are enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d197799e76 "><a name="c360_a_policy_behavior_when_querying_data_in_datacloud__ul_uqf_bhw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_when_querying_data_in_datacloud__ul_uqf_bhw_rfc">
                <li>If an FLS policy is applied to a Primary Key or Fully Qualified Key, the query
                  fails, even if the key isn't included as a selected column.</li>

                <li>Exception to data graph behavior: Users can only see the data graphs if they
                  have permission for all the underlying objects (DMOs/CIOs) and their
                  fields.</li>

                <li>Exception to CI behavior: Users can only see the CI if they have permission
                  for all the underlying objects (DMOs/CIOs).</li>

                <li>Users with View All and Modify All permissions on the data object see all
                  metadata when interacting with the UI. However, the query fails if the user has
                  insufficient privileges according to the policy.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d197799e73 ">Profile Explorer</td>

            <td data-label="how policies are enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d197799e76 ">
              <p>For unified objects:</p><a name="c360_a_policy_behavior_when_querying_data_in_datacloud__ul_yhv_2hw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_when_querying_data_in_datacloud__ul_yhv_2hw_rfc">
                <li>If an FLS policy is applied to a Primary Key or Fully Qualified Key, the query
                  fails, even if the key isn't included as a selected column.</li>

                <li>If a user tries to search for a field value that they don’t have access to
                  under RLS, they can’t view the data.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d197799e73 ">Query Editor</td>

            <td data-label="how policies are enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d197799e76 "><a name="c360_a_policy_behavior_when_querying_data_in_datacloud__ul_ayy_ghw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_when_querying_data_in_datacloud__ul_ayy_ghw_rfc">
                <li>If a user queries an object with access to only a subset of fields, for
                  example, SELECT *, the query returns results only for the fields they are
                  permitted to access.</li>

                <li>If a user explicitly references a field they don’t have access to, for
                  example, SELECT 'ssot__Individual__c', the query fails.</li>

                <li>If a user queries an object they don’t have access to, the query fails.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d197799e73 ">Tableau</td>

            <td data-label="how policies are enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d197799e76 "><a name="c360_a_policy_behavior_when_querying_data_in_datacloud__ul_wj2_jhw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_when_querying_data_in_datacloud__ul_wj2_jhw_rfc">
                <li>If a user queries an object where they only have access to a subset of fields,
                  the query returns metadata and data results for the permitted fields only.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>