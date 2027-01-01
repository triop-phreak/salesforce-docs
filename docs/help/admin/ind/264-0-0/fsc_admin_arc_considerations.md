---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21b6fc60d35c2fba1b39ed7f80e4a380089baf3a7e0316dc627dabaa2eaf99a2
title: Actionable Relationship Center Considerations and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c14df19f091ab402546cb1af248e5ddcfdaa42eadd91dcd6db809b4f638ae2c9
description: Here are some things to keep in mind when you implement Actionable Relationship Center (ARC).
products:
  - Manufacturing
release: "264"
---
# Actionable Relationship Center Considerations and Limitations

Here are some things to keep in mind when you implement Actionable Relationship Center (ARC).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View supported product editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/images/icon_note.png)

Note Summer ’22 offered a new version of Actionable Relationship Center. For considerations and limitations related to this new version, you’re in the right place.

- Users must have at least read visibility to objects and fields referenced or displayed on a graph to view the corresponding cards and fields on the graph.
- There’s a limit of 5 junction records per record when duplicate record is enabled.
- You can create a maximum of 10 child nodes per parent node.
- You can’t delete a relationship graph that is referenced on a record page.
- On the Actions tab, you can add 1 object action per object. There’s no limit on the number of record or junction actions.
- External objects aren’t supported in ARC Relationship Graphs.
- You can add ARC Relationship Graph, ARC Details Panel, and ARC Highlights Panel components to Experience Cloud Templates.
- To add the ARC Relationship Graph, ARC Details Panel, ARC Highlights Panel, ARC Einstein Relationship Insights, and ARC Financial Services Cloud components to record pages, you must use Lightning App Builder. The components aren’t available in Aura, Visual Forces Pages, and Lightning Web Components.
- When you click and complete a standard record action on an ARC graph, such as edit or delete a record, the ARC graph refreshes. If you create a custom action and add it to an ARC graph, when you click and complete the custom action on an ARC graph, the ARC graph doesn’t refresh. To see the result of the custom action, refresh the page.
- On the Properties tab of an ARC node, if you create a filter with Field type Status, the Value must be the API name. To find API name in Setup, go to Object Manager, select the object, click Fields & Relationships, and then click the field label. Find the API name in Values.
- On the Properties tab of an ARC node, if you create a filter with Field type Record Type, the Value must be the Record Type Name. To find the Record Type Name in Setup, go to Object Manager, select the object, click Record Types, then click the record type label to find the Record Type Name field.
- When you package an ARC graph definition, if the ARC graph contains OmniScripts and FlexCards, they won’t be included in the package. When you install a package with FlexCards and OmniScripts, the package install fails. To install a packaged ARC graph definition that includes FlexCards and OmniScripts, first, import your FlexCards and OmniScripts into Salesforce using Vlocity Data Pack. Then install your packaged ARC graph definition.
- The ARC Highlights panel component doesn't support dynamic actions enabled in Lightning App Builder. The actions supported in the ARC Highlights Panel component must be configured in the page layout.
- ARC is supported only on desktop.
- Actions on record pages behave as described in [Actions in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.actions_in_lex.htm&type=5&language=en_US).
- ARC doesn't support Right-to-Left (RTL) Languages. See [Right-to-Left (RTL) Language Support](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_rtl.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/images/icon_note.png)

Note

ARC keyboard navigation is for horizontal hierarchy graph type. For vertical hierarchy graph type, use up and down arrow keys instead of left and right, and use left and right arrow keys instead of up and down.

## Keyboard Navigation for ARC

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:34.48275862068966%">
          <col style="width:65.51724137931035%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d2767e138">UI Element/keyboard keys</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d2767e141">Available Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="UI Element/keyboard keys" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e138 ">Control Panel Container</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e141 "><a name="fsc_admin_arc_considerations__ul_gxw_byx_xcc"><!-- --></a>
              <ul id="fsc_admin_arc_considerations__ul_gxw_byx_xcc">
                <li>Press Tab, Enter, or Space to enter a container, where the focus is on the
                  field's toggle.</li>

                <li>Press the Down arrow key to focus on the root record.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="UI Element/keyboard keys" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e138 ">Control Panel Buttons</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e141 "><a name="fsc_admin_arc_considerations__ul_bcm_dyx_xcc"><!-- --></a>
              <ul id="fsc_admin_arc_considerations__ul_bcm_dyx_xcc">
                <li>Press Esc to focus on the control panel container.</li>

                <li>Press Enter to execute the button action.</li>

                <li>Press the Left or Right arrow key or Tab+Shift+Tab to traverse buttons.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="UI Element/keyboard keys" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e138 ">Root</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e141 "><a name="fsc_admin_arc_considerations__ul_hrr_hyx_xcc"><!-- --></a>
              <ul id="fsc_admin_arc_considerations__ul_hrr_hyx_xcc">
                <li>Press the Right arrow to go to the first relationship root container.</li>

                <li>Press the Up arrow to go to the control panel.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="UI Element/keyboard keys" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e138 ">Chevron icon</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e141 "><a name="fsc_admin_arc_considerations__ul_lyf_jyx_xcc"><!-- --></a>
              <ul id="fsc_admin_arc_considerations__ul_lyf_jyx_xcc">
                <li>Press Enter or Space to expand or collapse the next-level records
                  (containers).</li>

                <li>Press Tab to go to the action button.</li>

                <li>Press the Down or Up arrow to traverse the records.</li>

                <li>Press Esc to focus on the relationship container. </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="UI Element/keyboard keys" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e138 ">Relationship Action Button</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e141 "><a name="fsc_admin_arc_considerations__ul_iq1_21y_xcc"><!-- --></a>
              <ul id="fsc_admin_arc_considerations__ul_iq1_21y_xcc">
                <li>Press Enter to execute the button.</li>

                <li>Press Tab or the Down arrow key to go to the first record in the
                  container.</li>

                <li>Press Shift+Tab to focus on the chevron icon.</li>

                <li>Press Esc to focus on the relationship container.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="UI Element/keyboard keys" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e138 ">Relationship Container</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e141 "><a name="fsc_admin_arc_considerations__ul_v1c_b1y_xcc"><!-- --></a>
              <ul id="fsc_admin_arc_considerations__ul_v1c_b1y_xcc">
                <li>Press the Up or Down arrow keys to traverse sibling relationship containers
                  (containers in the same level)</li>

                <li>Press Tab, Enter, or Space to focus on the container, where the focus is on
                  the chevron icon.</li>

                <li>Press the Left arrow key to focus on the parent node.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="UI Element/keyboard keys" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e138 ">Record</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e141 "><a name="fsc_admin_arc_considerations__ul_yw5_mzx_xcc"><!-- --></a>
              <ul id="fsc_admin_arc_considerations__ul_yw5_mzx_xcc">
                <li>Press Enter to fetch child relationships, where the focus is on the first
                  relationship container.</li>

                <li>Press Esc to return to the relationship container.</li>

                <li>Press the Up or Down arrow key to traverse sibling record name.</li>

                <li>Press Tab to enter a tile and focus on the record name. Press Tab again to go
                  to the available record actions. Press Tab a final time to go to the next
                  record's name.</li>

                <li>Press Shift+Tab to go to the previous element.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="UI Element/keyboard keys" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e138 ">Show More Button</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d2767e141 "><a name="fsc_admin_arc_considerations__ul_dqn_wzx_xcc"><!-- --></a>
              <ul id="fsc_admin_arc_considerations__ul_dqn_wzx_xcc">
                <li>Press Enter to execute the button, where the focus goes to the previous record
                  before the button was clicked.</li>

                <li>Press Esc to focus on the relationship container. </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>