---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f585be9c37ece58d2fe39e8fe8ae0ac88c54122d96b23ad07cc44ce43f36c09
title: Set Up GitHub as Your Source Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_set_your_source_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_set_your_source_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc6747733dbb8bc98551a36dda987bca073da6aee75ff20863bb20f0d11e3374
description: Configure your GitHub repository to store project files and manage team access.
products:
  - Salesforce Platform
release: "264"
---
# Set Up GitHub as Your Source Control

Configure your GitHub repository to store project files and manage team access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10649e91">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10649e91 ">To set up a source control: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10649e91 ">Lifecycle Center Admin</td>

          </tr>
        </tbody>
      </table>

Structure the repository as a [Salesforce DX project](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_workspace_setup.htm). You can identify a Salesforce DX project by the sfdx-project.json file in the root directory. Create the required repository in these ways:

- Lifecycle Center automatically creates the repository when you create a pipeline.
- Use an existing repository or create one manually from the dx-empty template.

As a best practice, configure branch protection rules for branches like main, staging, and integration to prevent the source control from deleting them after a merge. For existing repositories, verify that protection rules are active and make sure that they prevent the deletion of stage branches after a change request merge.

If you have a branch protection rule defined for your production or main branch that requires a pull request or restricts who can push, add the source control account that you connect to Lifecycle Center to the bypass list. When you promote changes to the final pipeline stage, Lifecycle Center updates the production branch directly instead of through pull requests. Without a bypass, the rule blocks the promotion and it fails. For rulesets, add the account to the bypass list with **Always allow**. See [GitHub: Managing rulesets for a repository](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository).

Each Lifecycle Center pipeline requires its own GitHub repository to act as the single source of truth. Lifecycle Center uses the GitHub REST API and OAuth 2.0 to ensure secure communication.

#### See Also

- [_GitHub documentation_: About GitHub and Git](https://docs.github.com/en/get-started/start-your-journey/about-github-and-git)

## Add a Team Member to the Project Repository

If you’re a team manager or Salesforce admin, complete these steps:

1. Ask each team member to create a GitHub account (if they don’t have one) and to send you their GitHub username.
2. Log in to GitHub and update the project repository settings for access to invite the team member as a collaborator.
3. Confirm that the team member received the email invitation from GitHub and accepted it.

## Join a Project Repository as a Collaborator

If you’re a team member, complete these steps:

1. Create a GitHub account if you don’t have one.
2. Send your GitHub username to the team manager or Salesforce admin who’s setting up Lifecycle Center.
3. Check your email for an invitation to collaborate on the repository, and then accept it. 
    
    If you haven’t received an email invitation, contact the person who set up Lifecycle Center.

## Grant Access to Organization-Owned GitHub Repositories

Request access to GitHub repositories owned by an organization to make them available for your Lifecycle Center pipelines. If you don't see your organization's repositories when setting up a pipeline, request access through your personal GitHub account.

When you authorize GitHub from Lifecycle Center, GitHub shows an authorization request from the Salesforce DX OAuth app. Before you approve the request, verify that the app name is **Salesforce DX** and that the app owner is **alm2-dx-sfdc**. Lifecycle Center needs this authorization to fetch repositories, create branches, and sync changes on your behalf.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note The GitHub account **alm2-dx-sfdc** is an official Salesforce-managed account, and it owns the Salesforce DX OAuth app that Lifecycle Center uses.

The Salesforce DX app requests the repo scope, which grants access to all repositories that your GitHub account can access. The repo scope is the narrowest scope that GitHub OAuth apps offer for private repositories. Lifecycle Center uses this scope to access the list of repositories available to your GitHub account during pipeline setup. To limit access, connect with a dedicated GitHub user that has Write access to only your Salesforce repository.

If your GitHub organization uses OAuth app access restrictions, the app reaches the organization's repositories only after an organization owner approves the app.

1. If you haven't already, connect GitHub from Lifecycle Center and authorize the Salesforce DX app.
    
    The app appears in your GitHub settings only after you authorize it. See [Connect to the Source Control Repository](https://help.salesforce.com/s/articleView?id=platform.devops_center_connect_source_control.htm&release=264.0.0&type=5 "Connect your GitHub or Bitbucket repository to Lifecycle Center. On connecting, Lifecycle Center creates feature branches and change requests. It then commits and merges changes to each pipeline stage.").
2. Log in to your personal GitHub account, and go to **Settings**.
3. Click **Applications**, then click **Authorized OAuth Apps**.
4. Click **Salesforce DX**.
5. Next to the organization that owns the repository, click **Request access**, and then click **Request approval from owners**.
    
    The organization owner receives a notification to approve your request.

For how an organization owner approves the request, see [GitHub: Approving OAuth apps for your organization](https://docs.github.com/en/organizations/managing-oauth-access-to-your-organizations-data/approving-oauth-apps-for-your-organization).

After the organization owner approves your request, go to Lifecycle Center and start creating your project. If the organization's repositories still don't appear, see [Troubleshoot Common Lifecycle Center Issues](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_troubleshoot_common_issues.htm&release=264.0.0&type=5 "Use this quick reference when a work item, environment sync, or source control connection doesn't work as expected in Lifecycle Center.").