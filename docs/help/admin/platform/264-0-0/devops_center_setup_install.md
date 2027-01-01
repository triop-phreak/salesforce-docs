---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d7fdb98618aa49fbba099bc71f7faa1005e0c085700a877f6bbd405445b02ac
title: Enable and Install DevOps Center in the Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_setup_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c6cdcc4c6d6ba9317f27f6cfc3e31ccb6ad083f801788efd0baa5622e15eaf9
description: Enable DevOps Center to provide the permissions needed to install the DevOps Center package in the org. You can install DevOps Center in the org that is the final release org in your pipeline, or in another org that is unrelated to the orgs in the pipeline.
products:
  - Salesforce Platform
release: "264"
---
# Enable and Install DevOps Center in the Org

Enable DevOps Center to provide the permissions needed to install the DevOps Center package in the org. You can install DevOps Center in the org that is the final release org in your pipeline, or in another org that is unrelated to the orgs in the pipeline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Government Cloud Plus</strong> as interoperable. Turning on DevOps Center in Government Cloud Plus orgs can send data outside the authorization boundary. Contact your Salesforce account executive for more details.</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. DevOps Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_important.png)

Important You can’t install DevOps Center in a sandbox.

To install DevOps Center in a Professional Edition org, the org must have API access, which enables DevOps Center to access data from the source control system. If you attempt to install DevOps Center in a Professional Edition org without API access, an installation error occurs. Contact your Account Executive to request the API add-on.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_important.png)

Important Starting in April 2026, new downloads and installations of the DevOps Center managed package are no longer supported. If you previously installed it, you can continue using it and access it from the App Launcher. We recommend enabling and setting up Lifecycle Center, which provides agentic experience and enhanced workflows to streamline change and release management. See [Set up Next Generation DevOps Center](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_setup.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5701e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5701e81 ">To install and configure DevOps Center:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5701e81 ">“Download AppExchange Packages”</td>
          </tr>
        </tbody>
      </table>

1. From Setup, enter DevOps Center in the Quick Find box, then select **DevOps Center**.
    
    If you don’t see DevOps Center as an option under Setup in your Developer Edition org, it’s likely that the DE org was created before DevOps Center was introduced and doesn’t have the correct permissions. To continue, create another Developer Edition org.
2. Enable DevOps Center, and then review and accept the opt-in terms.
    
    You can disable the preference at any time. Disabling the preference means that you can’t install the app or updates. If DevOps Center is already installed, disabling the preference prevents access to the DevOps Center application.
3. Click **Install Package**.
    
    After the installer launches, you’re guided through the installation process to install the latest version of the DevOps Center managed package. You can come back to this Setup page to reinstall or upgrade the package.
4. Select **Install for Admins Only**, and then click **Install**.
5. Approve third-party access to login.salesforce.com and test.salesforce.com.

Next, create an external client app so that DevOps Center appears in App Launcher, then be sure to assign the appropriate DevOps Center permission sets to each team member.

- **[Confirm DevOps Center Package Installation](https://help.salesforce.com/s/articleView?id=platform.devops_center_confirm_installation.htm&release=264.0.0&type=5)**  
    When installation is complete, you receive a confirmation email. You can confirm the installation on the Installed Packages Setup page.
- **[Create an External Client App](https://help.salesforce.com/s/articleView?id=platform.devop_center_create_external_client_app.htm&release=264.0.0&type=5)**  
    External client apps provide single sign-on (SSO) and use OAuth protocols to authorize third-party applications. When you configure the app and assign appropriate permission sets, DevOps Center appears in the App Launcher.
- **[Add Team Members as Users in the DevOps Center Org](https://help.salesforce.com/s/articleView?id=platform.devops_center_add_team_member.htm&release=264.0.0&type=5)**  
    Add any team members who aren’t already users in the DevOps Center org. For each team member, specify the appropriate license and profile based on their role.
- **[Assign the DevOps Center Permission Sets](https://help.salesforce.com/s/articleView?id=platform.devops_center_assign_permsets.htm&release=264.0.0&type=5)**  
    Assign permission sets to everyone working on your project in DevOps Center. Consider who must change project-level settings (such as adding another work environment) and who needs access to only work items.
- **[Configure Session Settings](https://help.salesforce.com/s/articleView?id=platform.devops_center_configure_session_settings.htm&release=264.0.0&type=5)**  
    Due to the underlying technologies that support creating sessions that allow DevOps Center to interact with multiple environments in a project’s pipeline, IP addresses aren’t static. Therefore, you must disable the session setting, Lock sessions to the IP address from which they originated, to avoid seeing errors when attempting to commit and promote changes.
- **[Disable API Access Control Setting for Allowlisted Connected Apps](https://help.salesforce.com/s/articleView?id=platform.devops_center_disable_api_access_control.htm&release=264.0.0&type=5)**  
    For orgs with API Access Control settings enabled by Salesforce Support, you must disable the “For admin-approved users, limit API access to only allowlisted connected apps” because this setting blocks DevOps Center from interacting with required APIs.