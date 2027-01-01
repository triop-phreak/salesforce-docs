---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d49b8710538117453adc37996860ddfa4f11e0fefc59270d81d50ed9c29aa13a
title: Connect to the Source Control Repository
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_connect_source_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_connect_source_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cff8ff3dc5d1dfe8c2541cfb94b02d9ef9a346c88c018c81e0f25e17db5ee9ae
description: Connect your GitHub or Bitbucket repository to Lifecycle Center. On connecting, Lifecycle Center creates feature branches and change requests. It then commits and merges changes to each pipeline stage.
products:
  - Salesforce Platform
release: "264"
---
# Connect to the Source Control Repository

Connect your GitHub or Bitbucket repository to Lifecycle Center. On connecting, Lifecycle Center creates feature branches and change requests. It then commits and merges changes to each pipeline stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32402e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32402e92 ">To connect source control: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32402e92 ">Lifecycle Center Admin, Lifecycle Center User, or Lifecycle Center Deployment
              Manager</td>

          </tr>
        </tbody>
      </table>

Before you begin, review the GitHub or Bitbucket prerequisites depending on your source control provider. See [Set Up GitHub as Your Source Control](https://help.salesforce.com/s/articleView?id=platform.devops_center_set_your_source_control.htm&release=264.0.0&type=5 "Configure your GitHub repository to store project files and manage team access.") and [Set Up Bitbucket as Your Source Control](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_bitbucket_as_source_control.htm&release=264.0.0&type=5 "Configure your Bitbucket Cloud repository to store project files and manage team access. Each Lifecycle Center pipeline requires its own Bitbucket Cloud repository as the single source of truth.").

1. From the Lifecycle Center Home page, find the Connect to Version Control card, and click **Connect**.
    
    ![Lifecycle Center Home page with the option to connect source control.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_devops_center_connect_source.png)
2. In the Connect to Version Control window, select your source control provider.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)
    
    Note The first time you connect, Lifecycle Center prompts you to authorize access to your source control provider.
3. Complete the login process for the selected source control provider.

Create a Lifecycle Center project and pipeline. Then, associate the pipeline with this repository. See [Create a Lifecycle Center Project](https://help.salesforce.com/s/articleView?id=platform.devops_center_create_project.htm&release=264.0.0&type=5 "Create a project to serve as the central workspace for your team’s change management collaboration.").

If your organization's GitHub repositories don't appear when you create the pipeline, see [Grant Access to Organization-Owned GitHub Repositories](https://help.salesforce.com/s/articleView?id=platform.devops_center_set_your_source_control.htm&release=264.0.0&type=5 "Request access to GitHub repositories owned by an organization to make them available for your Lifecycle Center pipelines. If you don't see your organization's repositories when setting up a pipeline, request access through your personal GitHub account.").