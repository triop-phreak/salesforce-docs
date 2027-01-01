---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fb4fa765c62c9c5f2b8333a334a574fd54a37af190f3ffd7826726bab90bef1
title: Add Development Environments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_add_development_environments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_add_development_environments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e1c674d42856357ef684a951c8eab1f3943c6f3854109c25bc87fb7f7ab596e
description: Add source-tracked development environments for team members in Lifecycle Center. You can add a development environment manually from the pipeline, or automatically when your team members commit changes from DX Inspector.
products:
  - Salesforce Platform
release: "264"
---
# Add Development Environments

Add source-tracked development environments for team members in Lifecycle Center. You can add a development environment manually from the pipeline, or automatically when your team members commit changes from DX Inspector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30301e90">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30301e90 ">To add a development environment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30301e90 ">Lifecycle Center Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin, complete these tasks.

- Create source-tracked Developer or Developer Pro sandboxes from your production org. Turn on source tracking in production, and then refresh existing sandboxes. Or turn on source tracking in specific sandboxes in Sandbox Settings (refresh not required).
- Add team members as users to each development sandbox.
- Collect login credentials for each sandbox.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Scratch orgs have source tracking enabled by default.

1. Go to the Pipelines tab, and select your pipeline.
2. Locate the Development Environments stage in your pipeline.
3. Click **Add Development Environment**.
    
    ![Add Development Environment option in the pipeline.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_add_dev_environment.png)
4. In the **Add Environment** window, enter an environment name.
5. Click **Connect**.
6. Log in to the sandbox, and authorize the connection.
    
    The development environment appears on your pipeline.
7. (Optional) To view details about a development environment, go to the Work Items tab, open a work item, and view the associated development environment details.

Next, determine your pipeline configuration (how many stages), and then add the other environments associated with your pipeline stages.

#### See Also

- [Add a Release Environment](https://help.salesforce.com/s/articleView?id=platform.devops_center_add_release_environment.htm&release=264.0.0&type=5 "Connect your production org as the release environment in Lifecycle Center. Every project requires one release environment and at least one development environment.")
- [_Salesforce DX Developer Guide_: Enable Source Tracking in Sandboxes](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_setup_enable_source_tracking_sandboxes.htm)