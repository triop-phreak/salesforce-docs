---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f98804a359a4d397eb747b8866d4ad46b72622cadee598aa9b3de87d23129724
title: Set Up Compliance Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/privacy_center_agent_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.privacy_center_agent_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4b697ef5659b858de0bfcc30469fe56b7bcd807dc99a3780cce4f35f3a64bc9
description: When you first open the app, a Welcome page opens. Use the setup assistant to configure your compliance environment.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Set Up Compliance Agent

When you first open the app, a Welcome page opens. Use the setup assistant to configure your compliance environment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 editions. This feature is available to customers with a Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d24275e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24275e66 ">To set up and use Compliance Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24275e66 ">Manage Privacy Agent</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24275e66 ">To view Compliance Agent issues and audit logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24275e66 ">View Privacy Agent</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, search for and select **Compliance Agent**.
2. On the Welcome page, click **Get Started**.
3. To set up Agentforce, click **Go to AI Setup** and follow the setup instructions.
    
    You can't complete the remaining steps until you complete this step.
4. Configure countries and regions.
    
    Add your operating locations to support regulation-based checks. Click **Go to Setup**. If you skip this step, your compliance scans are limited.
5. Set up permission sets.
    
    Review and assign permission sets to give users access to Agentforce in Privacy Center. Assign **Manage Privacy Agent** to users who manage and configure settings, and **View Privacy Agent** to users who want to view issues and the audit log.
6. Select your regulatory frameworks.
    
    Under **Compliance Framework Configuration**, select the standard regulations that apply to your organization, and save your changes. This triggers background rule generation and creates your org's compliance ruleset.
7. After rule generation completes, next to **Run an Org Scan**, click **Scan**.
    
    The scan identifies metadata health issues and configuration problems in your org.
8. After the org scan completes, next to **Run a Compliance Scan**, click **Scan**.
    
    The scan identifies regulatory violations. Your compliance score and initial issues appear on the home page when the scan finishes.
9. Next to **Check Read-Only Access to Audit Records**, click **Verify**.
    
    This step confirms that only system administrators can edit or delete audit records.
10. Click **Mark Complete**.
    
    The app transitions all users to the home page. To return to the setup assistant, select **Open Setup Assistant** on the home page.

After setup completes, manage your compliance framework to review or update your regulations.

#### See Also

- [Discover and Resolve Compliance Issues in Agentforce in Privacy Center](https://help.salesforce.com/s/articleView?id=xcloud.privacy_center_agent_remediate.htm&release=264.0.0&type=5 "Review compliance issues identified by Compliance Agent and apply AI-recommended solutions to bring your org into compliance.")