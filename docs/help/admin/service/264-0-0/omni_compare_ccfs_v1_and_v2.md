---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 312bfba4ec66879360f3503a8e53326db3e6a82c9a3952ef78001a9f4f11c739
title: Compare Command Center for Service and Command Center for Service V2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omni_compare_ccfs_v1_and_v2.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omni_compare_ccfs_v1_and_v2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c629a698077324f140fd932ccf7d8481f695183681f6029b23e8c5ef2622cabb
description: Command Center for Service gives supervisors a standard set of tabs for monitoring Omni-Channel, and admins choose which tabs appear. Command Center for Service V2 gives supervisors a flexible, modular workspace that admins build in Lightning App Builder by dragging and dropping Lightning components, including new Omni Lightning components. Command Center for Service V2 requires Enhanced Omni-Channel. Review how the two experiences differ to decide which fits your contact center. New features ship only in Command Center for Service V2. The classic supervisor tabs are still available but won't receive further enhancements, and there's no announced retirement date yet.
products:
  - Service Cloud
release: "264"
---
# Compare Command Center for Service and Command Center for Service V2

Command Center for Service gives supervisors a standard set of tabs for monitoring Omni-Channel, and admins choose which tabs appear. Command Center for Service V2 gives supervisors a flexible, modular workspace that admins build in Lightning App Builder by dragging and dropping Lightning components, including new Omni Lightning components. Command Center for Service V2 requires Enhanced Omni-Channel. Review how the two experiences differ to decide which fits your contact center. New features ship only in Command Center for Service V2. The classic supervisor tabs are still available but won't receive further enhancements, and there's no announced retirement date yet.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Key Differences">
      <caption>Key Differences</caption>
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135533e41">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135533e44">Command Center for Service</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135533e47">Command Center for Service V2</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e41 ">Availability and setup</td>

          <td data-label="Command Center for Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e44 ">Available in orgs that use Omni-Channel.</td>

          <td data-label="Command Center for Service V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e47 ">
            <p>Available only in orgs that use Enhanced Omni-Channel. </p>
            <p style="margin-bottom:0;">Command Center for Service V2 must be enabled in Supervisor Settings.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e41 ">Provide users with view access</td>

          <td data-label="Command Center for Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e44 ">
            <p>Add Command Center for Service navigation item to app of choice.</p>
            <p style="margin-bottom:0;">Set the Command Center for Service tab to <strong class="uicontrol">Default On</strong> in the
              relevant profile, or set it to <strong class="uicontrol">Visible</strong> in a permission
              set.</p>
          </td>

          <td data-label="Command Center for Service V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e47 ">
            <p>Give relevant users the Access Command Center for Service V2 and Command Center for
              Service permissions.</p>
            <p>If using the Command Center page type, add Command Center for Service V2 navigation
              item to your app of choice. Activate the page in Lightning App Builder. If
              customizing the page, set the Command Center for Service V2 tab to Default On in the
              relevant profiles’ Object Settings.</p>
            <p style="margin-bottom:0;">If adding Omni Lightning components to other page types, follow page activation
              steps.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e41 ">Layout</td>

          <td data-label="Command Center for Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e44 ">A standard set of tabs. Admins select which tabs appear and their order in the
            <a href="https://help.salesforce.com/s/articleView?id=service.omnichannel_create_supervisor_configuration.htm&amp;language=en_US" target="_blank">supervisor configurations</a>.
          </td>

          <td data-label="Command Center for Service V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e47 ">
            <p>Admins design the layout in Lightning App Builder by dragging and dropping
              components on a Command Center page. Omni-Channel components can be added next to
              other Lightning components, such as Tableau Next.</p>
            <p style="margin-bottom:0;">A <a href="https://help.salesforce.com/s/articleView?id=service.omnichannel_cc_setup_v2.htm&amp;language=en_US" target="_blank">pre-built Command Center for Service V2 page</a>
              is available in Lightning App Builder as a starting point.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e41 ">Agentforce work</td>

          <td data-label="Command Center for Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e44 ">Monitored in a separate Agentforce tab.</td>

          <td data-label="Command Center for Service V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e47 ">Shown with human work in the In-Progress Work component. Users can filter to show
            only human or only AI agent work.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e41 ">In-Progress Work</td>

          <td data-label="Command Center for Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e44 ">In-Progress Work tab showing work broken up by queues. Skills in-progress work is
            not shown here &amp; is only visible in the Service Reps tab.</td>

          <td data-label="Command Center for Service V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e47 ">Unified In-Progress Work component shows all in-progress work regardless of
            whether it was routed via skills, queues, or Direct-to-agent.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e41 ">Queue-level metrics</td>

          <td data-label="Command Center for Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e44 ">In the In-Progress Work and Backlog tabs.</td>

          <td data-label="Command Center for Service V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e47 ">Can be added via the customizable Live Card Lightning component with queues
            selected as a dimension or applied as filters. Admins select the metric, timeframe,
            and visualization.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e41 ">Out of the box dashboards</td>

          <td data-label="Command Center for Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e44 ">Available in the Reports tab.</td>

          <td data-label="Command Center for Service V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e47 ">Can be added in the Lightning App Builder via Dashboard component.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e41 ">Actions (<a href="https://help.salesforce.com/s/articleView?id=service.omnichannel_show_default_actions_omni_supervisor.htm&amp;language=en_US" target="_blank">default</a> &amp; <a href="https://help.salesforce.com/s/articleView?id=service.omnichannel_set_up_custom_actions.htm&amp;language=en_US" target="_blank">custom</a><strong>)</strong></td>

          <td data-label="Command Center for Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e44 ">Actions supervisors can take are selected in Supervisor Configurations per added
            tab.</td>

          <td data-label="Command Center for Service V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e47 ">Actions supervisors can take are selected in Lightning App Builder per component
            (In-Progress Work, Backlog, Service Reps).</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e41 ">Metrics and Wallboard</td>

          <td data-label="Command Center for Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e44 ">The Wallboard tab shows a fixed view of how service reps are keeping up with
            their workload. It cannot be edited.</td>

          <td data-label="Command Center for Service V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e47 ">Customizable Live Cards show real-time or historical metrics. Admins select the
            metric, timeframe, and visualization. The default Command Center for Service V2 page
            includes a Wallboard tab built from Live Cards.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e41 ">Backlog</td>

          <td data-label="Command Center for Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e44 ">Work is shown in separate Queues Backlog and Skills Backlog tabs, depending on
            how it was routed. Direct-to-agent work items are shown in the Skills Backlog. </td>

          <td data-label="Command Center for Service V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e47 ">Unified Backlog component for skills-based, queue-based, and direct-to-agent work
            items.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e41 ">Column customization</td>

          <td data-label="Command Center for Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e44 ">Users cannot edit which columns are shown in the In-Progress Work, Backlog,
            Service Reps tabs.</td>

          <td data-label="Command Center for Service V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e47 ">Admins can edit which columns are shown per component (In-Progress Work, Backlog,
            Service Reps).</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e41 ">Filters and visibility</td>

          <td data-label="Command Center for Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e44 ">
            <p>The supervisor configuration determines which service reps, queues, and skills
              supervisors see.</p>
            <p>Wallboard tab filters are applied across relevant visuals. Filters must be
              reapplied after refresh,</p>
            <p style="margin-bottom:0;">Users cannot filter by Service Channels or Teams.</p>
          </td>

          <td data-label="Command Center for Service V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d135533e47 ">
            <p>The supervisor configuration determines which service reps, queues, and skills
              supervisors see.</p>
            <p>Supervisors can filter each component, and filter selections are saved across
              sessions, until cleared.</p>
            <p style="margin-bottom:0;">Users can <a href="https://help.salesforce.com/s/articleView?id=service.omnichannel_create_supervisor_configuration.htm&amp;language=en_US" target="_blank">filter by Service Channels and Teams</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>