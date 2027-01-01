---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae8ce32a41e1539a700f7b9be9d1c68fadae85dc6103c5efe09e83f1336fb7d5
title: Policy Behavior When Creating Data Streams and Data Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_policy_behavior_creating_streams_objects_in_datacloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_policy_behavior_creating_streams_objects_in_datacloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc2ac224e1e49086b871f591461ce8870e48485722a1876b16fe0d3b9f04c3c0
description: When you create data streams, data lake objects (DLOs), or data model objects (DMOs), Data 360 enforces access policies to make sure you can only interact with the objects and fields you're allowed to use.
products:
  - Data 360
release: "264"
---
# Policy Behavior When Creating Data Streams and Data Objects

When you create data streams, data lake objects (DLOs), or data model objects (DMOs), Data 360 enforces access policies to make sure you can only interact with the objects and fields you're allowed to use.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53665e36">object type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53665e39">what users can do</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d53665e36 ">Data Stream</td>

          <td data-label="what users can do" class="slds-cell-wrap" style="vertical-align:top;" headers="d53665e39 "><a name="c360_a_policy_behavior_creating_streams_objects_in_datacloud__ul_onj_d1w_rfc"><!-- --></a>
            <ul id="c360_a_policy_behavior_creating_streams_objects_in_datacloud__ul_onj_d1w_rfc">
              <li>Users with permission to create data lake objects can deploy bundles.</li>

              <li>After a successful deployment, the resulting data streams, DLOs, and DMOs are
                subject to the policy. If the user who initiated the deployment doesn't have
                access to the outputs of the bundle, they can't view them afterward.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d53665e36 ">DLO</td>

          <td data-label="what users can do" class="slds-cell-wrap" style="vertical-align:top;" headers="d53665e39 "><a name="c360_a_policy_behavior_creating_streams_objects_in_datacloud__ul_yvc_k1w_rfc"><!-- --></a>
            <ul id="c360_a_policy_behavior_creating_streams_objects_in_datacloud__ul_yvc_k1w_rfc">
              <li>Users can create a new DLO from an existing DLO. The DLOs available for
                selection are those permitted by their access policies.</li>

              <li>After creating a DLO, users still need permission to see it in the list view,
                unless they have View All and Modify All permissions.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d53665e36 ">DMO</td>

          <td data-label="what users can do" class="slds-cell-wrap" style="vertical-align:top;" headers="d53665e39 "><a name="c360_a_policy_behavior_creating_streams_objects_in_datacloud__ul_ckx_zbw_rfc"><!-- --></a>
            <ul id="c360_a_policy_behavior_creating_streams_objects_in_datacloud__ul_ckx_zbw_rfc">
              <li>Users can create a new DMO from an existing DMO. The DMOs available for
                selection are those permitted by their access policies.</li>

              <li>After creating the DMO, users must be granted access to it in order to see it in
                the list view, unless they have View All and Modify All permissions.</li>

              <li>Users can create DMO relationships from a list of objects and fields that are
                permitted by their access policies.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d53665e36 ">Calculated Insight Object (CIO)</td>

          <td data-label="what users can do" class="slds-cell-wrap" style="vertical-align:top;" headers="d53665e39 "><a name="c360_a_policy_behavior_creating_streams_objects_in_datacloud__ul_rmw_2cw_rfc"><!-- --></a>
            <ul id="c360_a_policy_behavior_creating_streams_objects_in_datacloud__ul_rmw_2cw_rfc">
              <li>Users with permission to create CIOs can use DMOs as inputs to build their
                insights. Policies applied to DMOs can impact the DMOs, fields, and rows that the
                users can access when defining a CIO.</li>

              <li>After creating a CIO, users can apply tags and define policies to further secure
                access to CIO data.</li>

              <li>Tags are automatically propagated from a DMO to a CIO if the CIO dimension
                fields exactly match the corresponding DMO fields. If the CIO dimension is derived
                from a formula, tags aren’t automatically propagated.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>