---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6da960080a8d41c0dd5be7d6701309ca42881896e04f7d3f5926428413cb3757
title: Policy Behavior When Consuming Data Streams and Data Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_policy_behavior_consuming_streams_objects_in_datacloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_policy_behavior_consuming_streams_objects_in_datacloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45654dd6dc1d9cab362ddc6429a5e035555ca136b364f476a94790dedccc7a31
description: When you view or work with data objects in Data 360, access policies determine what you can see and use.
products:
  - Data 360
release: "264"
---
# Policy Behavior When Consuming Data Streams and Data Objects

When you view or work with data objects in Data 360, access policies determine what you can see and use.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25050e36">object type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25050e39">what users can do</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e36 ">Data Stream</td>

          <td data-label="what users can do" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e39 "><a name="c360_a_policy_behavior_consuming_streams_objects_in_datacloud__ul_npm_wcw_rfc"><!-- --></a>
            <ul id="c360_a_policy_behavior_consuming_streams_objects_in_datacloud__ul_npm_wcw_rfc">
              <li>Users can view a data stream only if they have access to the underlying data
                lake object (DLO).</li>

              <li>Users can see the data stream mapping if they have access to the data space.
                However, the mapped field counts show only fields relevant to the user, excluding
                any fields on data model objects (DMOs) they can't access.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e36 ">DLO</td>

          <td data-label="what users can do" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e39 "><a name="c360_a_policy_behavior_consuming_streams_objects_in_datacloud__ul_i3h_ycw_rfc"><!-- --></a>
            <ul id="c360_a_policy_behavior_consuming_streams_objects_in_datacloud__ul_i3h_ycw_rfc">
              <li>Users can use only those DLOs that are permitted by their policies.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e36 ">DMO</td>

          <td data-label="what users can do" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e39 "><a name="c360_a_policy_behavior_consuming_streams_objects_in_datacloud__ul_sh4_fdw_rfc"><!-- --></a>
            <ul id="c360_a_policy_behavior_consuming_streams_objects_in_datacloud__ul_sh4_fdw_rfc">
              <li>Users can use DMOs that their access policies permit.</li>

              <li>Users can use DMO relationships that their access policies permit.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e36 ">CIO</td>

          <td data-label="what users can do" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e39 "><a name="c360_a_policy_behavior_consuming_streams_objects_in_datacloud__ul_uc4_hdw_rfc"><!-- --></a>
            <ul id="c360_a_policy_behavior_consuming_streams_objects_in_datacloud__ul_uc4_hdw_rfc">
              <li>Users can view a calculated insight object (CIO) only if they have access to the CIO object.</li>

              <li>You can apply field-level security (FLS) policies to a CIO to restrict which
                fields are visible to each user.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Key Enforcement Callouts When Consuming Data Objects

Here are some key callouts on how governed data behaves in Data 360, including its unique policy rules and exceptions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25050e135">object type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25050e138">what users can do</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e135 ">DLO</td>

            <td data-label="what users can do" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e138 "><a name="c360_a_policy_behavior_consuming_streams_objects_in_datacloud__ul_h14_r2w_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_consuming_streams_objects_in_datacloud__ul_h14_r2w_rfc">
                <li>Users with View All and Modify All on the DLO can view all metadata. Data
                  space assignment and policy control query access.</li>

                <li>Users can view masked fields in object-level pages such as Data Explorer,
                  Profile Explorer, and Query Editor, depending on their access.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e135 ">CIO</td>

            <td data-label="what users can do" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e138 "><a name="c360_a_policy_behavior_consuming_streams_objects_in_datacloud__ul_d5j_x2w_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_consuming_streams_objects_in_datacloud__ul_d5j_x2w_rfc">
                <li>CIOs don’t have their own dedicated tab, so enforcement in the UI relies on
                  the CI process definition along with the CIO.</li>

                <li>When an FLS policy restricts access to a dimension and you query an
                  aggregatable metric, the metric value automatically excludes the restricted
                  dimension and rolls up to the defined dimension level.</li>

                <li>When an FLS policy restricts access to a dimension, any non-aggregatable
                  metric is automatically restricted, even if no tags or explicit policies are
                  defined.</li>

                <li>When you add a CIO to a semantic data model and apply an FLS policy that
                  restricts access to a dimension, users are also restricted from viewing any
                  metric that uses the same aggregation function.</li>

                <li>When you apply a masking policy, metric results in semantic data model queries
                  can vary based on the rounding behavior that the policy defines.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e135 ">DMO</td>

            <td data-label="what users can do" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e138 "><a name="c360_a_policy_behavior_consuming_streams_objects_in_datacloud__ul_xnk_2fw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_consuming_streams_objects_in_datacloud__ul_xnk_2fw_rfc">
                <li>Users with View All and Modify All permissions on the DMO can access DMO
                  metadata, but the policy determines whether it permits the query.</li>

                <li>Users can still view masked fields in object-level pages such as Data Explorer,
                  Profile Explorer, and Query Editor, depending on user access. For users where
                  masking applies, these fields appear as masked.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e135 ">Search Index</td>

            <td data-label="what users can do" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e138 ">When you create a search index, the system automatically generates derived
              objects such as chunk and vector DMOs, to store the searchable data. These derived
              objects inherit the security policies, including object-level, field-level, and
              record-level security, applied to the source DMO. This ensures that search results
              and retrieval augmented generation (RAG)-driven insights consistently respect the
              governance rules of the original data.</td>

          </tr>
          <tr class="">
            <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e135 ">Data Graph</td>

            <td data-label="what users can do" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e138 ">
              <ul>
                <li>Policies are enforced at a granular level when users access data through a
                  data graph. Users can view only the portions of the data graph that they have
                  permission to access. Data 360 excludes restricted DMOs and fields from the
                  results.</li>

                <li>Tags on a data graph are inherited from source DMOs and aren’t directly
                  assigned. The data graph UI doesn’t currently display propagated tags.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Security Propagation in Chunk and Index DMOs

Security controls applied to source DMOs are enforced on their derived chunk and index DMOs through tag propagation, row-level filtering, and query-time joins. Data 360 also propagates masking to chunk text at the span level.

- Object-Level Security: Data 360 carries object-level security from the source DMO to the derived chunk and index DMOs through classification tag propagation. Access to a chunk or index DMO requires access to the source DMO.
- Field-Level Security: Data 360 enforces field-level security on the chunk DMO through row-level filtering rather than tag propagation. Because the chunk DMO represents each source field as a separate row, Data 360 uses the Data Source field to identify the source field. When FLS denies access to a source field, Data 360 filters out the corresponding row from the chunk DMO.
- Record-Level Security: Data 360 enforces record-level security at query time through joins to the source object. The chunk DMO uses one join, from the chunk to the source object. The index DMO uses two joins: from the index DMO to the chunk DMO, and from the chunk DMO to the source object. Users access only derived rows for source records they already have access to.
- Span Masking: Data 360 applies field-level masking from the source field to the corresponding text in the chunk DMO by using span masking. Span masking masks only the affected portion of the text rather than the entire field.