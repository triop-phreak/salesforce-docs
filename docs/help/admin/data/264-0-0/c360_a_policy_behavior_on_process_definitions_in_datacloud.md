---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5ab18b4a3d39f91bc5ca830197f0d52ec32abb5b7b51a16d97ba4fdc792beeb
title: Policy Behavior on Process Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_policy_behavior_on_process_definitions_in_datacloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_policy_behavior_on_process_definitions_in_datacloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dc0f9e10cccad7581a82f613b1d581014b4ff15e8d4919e5e0cceb546c9c86e
description: Data 360 process definitions describe the workflows and tasks used to manage data such as data streams, transformations, calculated insights, segments, and identity resolution. These definitions help standardize how data operations are created and executed. Data governance policies are enforced when users create or consume these definitions.
products:
  - Data 360
release: "264"
---
# Policy Behavior on Process Definitions

Data 360 process definitions describe the workflows and tasks used to manage data such as data streams, transformations, calculated insights, segments, and identity resolution. These definitions help standardize how data operations are created and executed. Data governance policies are enforced when users create or consume these definitions.

## Key Enforcement Callouts for Creating Process Definitions in Data Data 360

Here's how policy enforcement works when you create a process definition:

- Objects available for selection are filtered according to the user's context and policy.
    - Data graphs are available for use when the user has access to the ID, value, and fragment DMOs in addition to the underlying DMOs and CIOs used in the definition.
    - Calculated Insights are available for use when the user has access to the underlying DMOs and CIOs used in the definition. Access to the Calculated Insight output object is also required.
- Users with View All and Modify All permissions on the data object can view all metadata and can create process definitions.

Here are some additional nuances or exceptions related to field enforcement and the View All and Modify All permission experiences.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d189187e61">feature area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d189187e64">how are policies enforced</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e61 ">Activation</td>

            <td data-label="how are policies enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e64 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_bnh_3jw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_bnh_3jw_rfc">
                <li>Users with View All and Modify All permissions on the data object can save the
                  activation, but can’t construct the activation definition as they don’t have
                  direct access to the underlying entities required for the attribute library map
                  (ALM) to load.</li>

                <li>Field enforcement is in effect for this experience.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e61 ">Calculated Insight (CI)</td>

            <td data-label="how are policies enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e64 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_m4b_kjw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_m4b_kjw_rfc">
                <li>An object’s field list isn’t filtered to honor the policy. However, field
                  access is verified when validating or saving the CI. As such, users with
                  insufficient access to a field can't save the CI.</li>

                <li>Objects or fields that are manually referenced in the syntax fail to validate
                  if the user has insufficient privileges due to policy.</li>

                <li>Users with View All and Modify All permissions on the data object can see all
                  metadata when creating a CI. However, the CI fails to validate and save if the
                  user has insufficient privileges based on the policy.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e61 ">Code Extensions</td>

            <td data-label="how are policies enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e64 ">
              <ul>
                <li>Object and field enforcement doesn’t apply to this experience. You must
                  manually assign and audit the appropriate governance tags on target DLOs or DMOs
                  that your code extension scripts create or update, including the
                  <strong class="uicontrol">DataCustomCodeLogs__dll</strong> DLO.
                </li>

                <li>Row-level security (RLS) policies apply during code extension script
                  development when you query data from outside Data 360, but not during runtime
                  execution. As a result, you may see fewer records during development than are
                  processed during execution.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e61 ">Data Actions</td>

            <td data-label="how are policies enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e64 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_gjt_mjw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_gjt_mjw_rfc">
                <li>None</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e61 ">Data Graph</td>

            <td data-label="how are policies enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e64 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_kb5_njw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_kb5_njw_rfc">
                <li>Object and field enforcement is in effect for this experience.</li>

                <li>Creating a data graph on an engagement type DMO requires access to a “Date”
                  type field to establish recency criteria. Without these fields, users can’t save
                  the data graph.</li>

                <li>Users with View All and Modify All permissions on the data object can
                  initially view all metadata when selecting the primary DMO. But since object
                  enforcement applies on the Policy Builder canvas, the data graph fails to save
                  if the user who creates the data graph doesn't have access to the Primary
                  DMO.</li>

                <li>Exception to data graph behavior: Data graphs are available for use when the
                  user has access to the ID and value DMOs and all of their fields. There’s no
                  underlying access check on the DMOs or CIOs used in the data graph.</li>

                <li>If a DMO has a deny field-level security (FLS) policy, access to the entire
                  data graph is restricted.</li>

                <li>If a data graph includes restricted objects, it remains visible in the list
                  view while in draft state, but its definition isn’t accessible.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e61 ">Segmentation</td>

            <td data-label="how are policies enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e64 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_gfp_sjw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_gfp_sjw_rfc">
                <li>Object and field enforcement is in effect for this experience.</li>

                <li>Users with View All and Modify All permissions on the data object can save the
                  segment, but can’t construct the segment definition as they don’t have direct
                  access to the underlying entities required for the attribute library map (ALM)
                  to load.</li>

                <li>Row-level security (RLS) policies aren’t enforced during segment creation. As
                  a result, all records within the object are considered when a segment is
                  created.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e61 ">Transforms</td>

            <td data-label="how are policies enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e64 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_mzz_tfd_bgc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_mzz_tfd_bgc">
                <li>Object and field enforcement is in effect for this experience.</li>

                <li>To enable data preview in the Input node, users must first select a data
                  space. If no data space is selected, the preview is disabled. When joining
                  multiple DLOs, all input nodes must use the same data space to enable downstream
                  previews. If different data spaces are selected, the transform can still be
                  authored and saved, but preview functionality is disabled for subsequent
                  nodes.</li>

                <li>Users with View All and Modify All permissions on the data object can
                  initially preview all data and metadata when building a transform. However, the
                  transform fails to preview or save if the user lacks access to required fields
                  or objects based on data governance policies.</li>

                <li>If fields or objects are manually referenced in expressions or SQL syntax, the
                  transform fails to validate if the user does not have access based on the
                  applied policy.</li>

                <li>Row-level security (RLS) policies are enforced during transform preview, but
                  not during runtime execution. As a result, users may see fewer records during
                  preview than are processed during execution.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e61 ">Einstein Studio</td>

            <td data-label="how are policies enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e64 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_a3f_vjw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_a3f_vjw_rfc">
                <li>Object and field enforcement is in effect for this experience.</li>

                <li>Users with View All and Modify All permissions on the data object can
                  initially view all metadata when selecting a predictive model entity. But since
                  object enforcement applies on the Policy Builder canvas, search index fails to
                  save if the creating user doesn’t have access to the DMO used for the predictive
                  model entity.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e61 ">Search Index</td>

            <td data-label="how are policies enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e64 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_q3p_yjw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_q3p_yjw_rfc">
                <li>Object and field enforcement is in effect for this experience.</li>

                <li>Users with View All and Modify All permissions on the data object can
                  initially view all metadata when selecting the Search Index On entity. But since
                  object enforcement applies on the Policy Builder canvas, search index fails to
                  save if the creating user doesn’t have access to the DMO used for the Search
                  Index On entity.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e61 ">Identity Resolution</td>

            <td data-label="how are policies enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e64 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_wcj_1kw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_wcj_1kw_rfc">
                <li>None</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e61 ">High Scale Flow</td>

            <td data-label="how are policies enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e64 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_gj2_bgd_bgc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_gj2_bgd_bgc">
                <li>None</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Key Enforcement Callouts for Consuming Process Definitions in Data Cloud

A process definition appears in the list view for the feature area when a consuming user:

- Has access to the data space
- Has access to all of the dependent objects that are used in the definition

A user with View All and Modify All permissions for the data object can view all process definitions in the list view.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d189187e322">feature area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d189187e325">how policies are enforced</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e322 ">Activation</td>

            <td data-label="how policies are enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e325 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_scd_vkw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_scd_vkw_rfc">
                <li>Users must have access to all underlying CIOs and DMOs, including entities in
                  the relationship path.</li>

                <li>When working with data graphs or segments, users must have access to all
                  entities within the data graph or segment.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e322 ">Calculated Insight (CI)</td>

            <td data-label="how policies are enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e325 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_ap2_xkw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_ap2_xkw_rfc">
                <li>To view the CI process definition, users must also have access to the
                  underlying DMO, DLO, and CIO.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e322 ">Data Actions</td>

            <td data-label="how policies are enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e325 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_wvj_ykw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_wvj_ykw_rfc">
                <li>Users can view the data actions only if they have permission to access all the
                  related objects.</li>

                <li>Data actions shown on the data action target are filtered to only those that
                  the user has permission to view.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e322 ">Data Graph</td>

            <td data-label="how policies are enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e325 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_wvg_blw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_wvg_blw_rfc">
                <li>Users must have access to the ID, value, and fragment DMOs in addition to the
                  underlying DMOs/ CIOs used in the definition.</li>

                <li>Users with View All and Modify All permissions can initially see all data
                  graph process definitions in the list view, but they can’t view the data graph
                  definition in Policy Builder if they don’t have access to all the necessary
                  inputs.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e322 ">Segmentation</td>

            <td data-label="how policies are enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e325 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_vhb_dlw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_vhb_dlw_rfc">
                <li>For the waterfall segment, the segment name appears in the filter criteria,
                  but the user can’t access the original segment's definition.</li>

                <li>Activations displayed on the segment record home are filtered to include only
                  those where the user has access to all related dependent objects.</li>

                <li>Users with View All and Modify All permissions can initially see all segment
                  process definitions in list view, but they can’t view the segment definition if
                  they don’t have access to all necessary inputs.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e322 ">Transforms</td>

            <td data-label="how policies are enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e325 ">
              <ul>
                <li>Transforms are hidden from the list view if the user lacks access to the
                  underlying object or all of its fields.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e322 ">Search Index</td>

            <td data-label="how policies are enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e325 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_ldx_flw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_ldx_flw_rfc">
                <li>Users must have access to all the DMOs in the relationship path.</li>

                <li>Users must have access to the search, index, chunk, and attachment DMOs.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e322 ">Identity Resolution</td>

            <td data-label="how policies are enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e325 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_ap2_3lw_rfc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_ap2_3lw_rfc">
                <li>Users must have access to the unified result and the unified link DMOs in
                  addition to the DMOs used in the rule.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature area" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e322 ">High Scale Flow</td>

            <td data-label="how policies are enforced" class="slds-cell-wrap" style="vertical-align:top;" headers="d189187e325 "><a name="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_irr_hgd_bgc"><!-- --></a>
              <ul id="c360_a_policy_behavior_on_process_definitions_in_datacloud__ul_irr_hgd_bgc">
                <li>When a scheduled flow is triggered the governance policies applied at the time
                  of creation of the flow is enforced.</li>

                <li>Row-level security (RLS) policies aren’t enforced when flow is triggered on
                  schedule.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>