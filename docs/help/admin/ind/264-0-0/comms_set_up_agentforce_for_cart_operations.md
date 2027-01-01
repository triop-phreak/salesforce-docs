---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b65d5356b9c4fe1b1d41936bbb7f87b70ebf66d22e765052a17c0e82f34e42e4
title: Set Up Agentforce for Cart Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_agentforce_for_cart_operations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_agentforce_for_cart_operations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61dd76f1a709466a584f0e3692b608bda21d3eb9dded8a1f64f7432caa30456a
description: To give sales reps and other users access to the powerful generative AI features, invocable methods, and flows across Communications, Media, and Energy & Utilities managed package, admins must set up Agentforce, invocable methods, and deploy Agentforce static resource files. Sales reps can work with the invocable actions and flows provided in Communications, Media, and Energy & Utilities managed package.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up Agentforce for Cart Operations

To give sales reps and other users access to the powerful generative AI features, invocable methods, and flows across Communications, Media, and Energy & Utilities managed package, admins must set up Agentforce, invocable methods, and deploy Agentforce static resource files. Sales reps can work with the invocable actions and flows provided in Communications, Media, and Energy & Utilities managed package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d315166e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d315166e69 ">To enable Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d315166e69 ">
              <p>Manage AI Agents AND the admin user permission for the agent type that you want to
                create</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d315166e69 ">To add invocable method configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d315166e69 ">
              <p>Salesforce CPQ Admin User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce CPQ Admin User Access</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Vlocity CMT Administration**.
2. Select **CPQ Configuration Setup** under custom settings. .
3. To add a custom configuration, click **Add**.
4. Enter CpqCartAgentInvocableAction as the name and ON as the setup value.
5. Save your changes.
6. From Setup, in the Quick Find box, enter Agent and select **Agentforce Agents**.
7. Turn on Agentforce.
8. Download and deploy static resource files to use preconfigured flows.
    
    See [Download and Deploy Static Resource Files](https://help.salesforce.com/s/articleView?id=ind.comms_download_and_deploy_static_resource_files.htm&release=264.0.0&type=5 "To seamlessly use preconfigured flows in Communications, Media, and Energy & Utilities managed package, you’ve to download the static resource files and deploy the flow components to your target org by using IDX Workbench.").