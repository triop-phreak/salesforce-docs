---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 725badc85511654a65bc80183b0d343cb4420871a42a80f1249e18be5511cbbb
title: Launch Service Processes with Action Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/spd_launch_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.spd_launch_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 760398563cac02c84737bcfb1c6c9b29d593c5f82516cdf65f27f970c31e765e
description: Service agents can launch service processes created in the Service Process Studio using Action Launcher from a record details page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Launch Service Processes with Action Launcher

Service agents can launch service processes created in the Service Process Studio using Action Launcher from a record details page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions with the Industry Service Excellence licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1204e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1204e60 ">To set up and use Service Process Studio:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1204e60 ">
              <p>Industry Service Excellence permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.spd_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Service Process Studio and learn how to assign them.">Other required
                  object permissions</a></p>
            </td>

          </tr>
        </tbody>
      </table>

An org admin creates and activates a service process definition, and associates the request form linked to a service process definition to an Action Launcher Deployment. Service agents can search for and launch these services processes from the Action Launcher component on a record details page.

1. Give standard users or Contact Center Agents (CCA) access to OmniScripts so that the agents can see OmniScripts in the Action Launcher search results.
    
    See [Provide Access to OmniScripts](https://help.salesforce.com/s/articleView?id=ind.provide_access_to_omniscripts.htm&type=5&language=en_US).
2. Search and launch a service process from a record details page.
    
    See [Launch Actions](https://help.salesforce.com/s/articleView?id=ind.launch_action_launcher.htm&type=5&language=en_US).