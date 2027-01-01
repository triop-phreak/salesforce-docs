---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 900553b0e6003e7d5b261201c87176fa8e1b6a055f6511e642208c11b3c88dbb
title: Assign Applicant and Grantee Support Agent Permissions to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_assign_grantseeker_agent_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_assign_grantseeker_agent_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb6bb59e44eeae81494f64b307e494cc97cdfc9f4a81f27fd6625be27926b73a
description: Assign the required permission sets to the Community and Platform users who interact with the Applicant and Grantee Support Agent through your Grantmaking Experience Cloud site.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Assign Applicant and Grantee Support Agent Permissions to Users

Assign the required permission sets to the Community and Platform users who interact with the Applicant and Grantee Support Agent through your Grantmaking Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10336e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10336e67 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10336e67 ">Assign Permission Sets system permission</td>

          </tr>
        </tbody>
      </table>

This topic covers permissions for the **human users** who interact with the agent—Community users (external grant seekers) and Platform users (internal staff). It doesn’t cover the agent user (bot). The agent user's permission sets are configured as part of the initial agent setup. See [Set Up the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_grantseeker_agent.htm&release=264.0.0&type=5 "Create your own Applicant and Grantee Support Agent from the template and configure the agent user's permissions.").

The Grantmaking Experience Cloud site supports two types of human users:

- **Community users** hold a Customer Community Plus license and access the agent as external grantseekers through the Experience Cloud site. Community users are created when grantseekers self-register on your site. Complete [Configure the Experience Site for the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_configure_site_grantseeker_agent.htm&release=264.0.0&type=5 "Register your Salesforce site domain, create the Grantmaking Experience Cloud site, and configure profile access and self-registration for grantseekers.") before assigning permissions to Community users.
- **Platform users** hold a Salesforce Platform license and access the agent as internal staff through the Experience Cloud site. Platform users must already exist as Salesforce Platform license holders in your org before you can assign permissions to them.

Access to the agent's content retrievers works differently depending on user type. Community users require a Data Cloud governance policy to reach the retriever data model objects that were tagged in [Create a Document Library for the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_create_document_library_grantseeker_agent.htm&release=264.0.0&type=5 "Upload PDF files to an Agentforce Data Library so the Applicant and Grantee Support Agent can retrieve answers from your grant documents.") and [Create a Knowledge Article Library for the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_create_knowledge_library_grantseeker_agent.htm&release=264.0.0&type=5 "Create and publish Knowledge Articles, then connect them to the Applicant and Grantee Support Agent through an Agentforce Data Library."). Platform users are covered automatically by Salesforce's default All Data Access ruleset policy and don't require extra data configuration.

For a full list of all permission sets used by the Applicant and Grantee Support Agent, see [Applicant and Grantee Support Agent Requirements](https://help.salesforce.com/s/articleView?id=ind.grmk_grantseeker_agent_requirements.htm&release=264.0.0&type=5 "Review the licenses, permission sets, and org settings required before you set up the Applicant and Grantee Support Agent.").

1. Create a Data Cloud governance policy to grant external users access to the retrievers.
    
    This step is required for Community users. It creates a Data Access policy that allows authenticated external users to query the retriever data model objects you tagged when setting up your content libraries.
    
    1. From the App Launcher, open **Data Cloud** and click **Data Governance**.
    2. In the left panel, select **Policies**, then click **New**.
    3. Select **Data Access** and click **Next**.
    4. Enter a name for the policy, set Authorization Level to **Authenticated External User**, and click **Next**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/images/icon_note.png)
        
        Note If the **Authorization Level** field isn't visible, your org may be missing a required Data Cloud license or the Data Cloud Governance feature may not be fully provisioned. Confirm that the required licenses are provisioned in your org. See [Applicant and Grantee Support Agent Requirements](https://help.salesforce.com/s/articleView?id=ind.grmk_grantseeker_agent_requirements.htm&release=264.0.0&type=5 "Review the licenses, permission sets, and org settings required before you set up the Applicant and Grantee Support Agent.").
    5. In the Policy Builder, configure the Rules tab.
        
        - **Resource**: Object
        - **Action**: Allow Access
        - **Take Action On**: All objects
    6. Click the **Users** tab and set Take Action On to **All users**.
    7. Click **Save and Activate**.
2. Assign permissions to community users.
    
    Complete these substeps for each user who accesses the Applicant and Grantee Support Agent with a Customer Community Plus license.
    
    1. From Setup, enter Users in the Quick Find box, then select **Users**.
    2. Open the community user's record.
    3. In the Permission Set Assignments section, click **Edit Assignments**.
    4. Add the following permission sets and click **Save**.
        
        - Data Cloud User
        - Applicant and Grantee Support Agent for Community
        - Prompt Template User
3. Assign permissions to platform users.
    
    Complete these substeps for each user who accesses the Applicant and Grantee Support Agent with a Salesforce Platform license.
    
    1. From Setup, enter Users in the Quick Find box, then select **Users**.
    2. Open the platform user's record.
    3. In the Permission Set Assignments section, click **Edit Assignments**.
    4. Add the following permission sets and click **Save**.
        
        - Data Cloud User
        - Applicant and Grantee Support Agent for Company Community
        - Prompt Template User

Users with the assigned permission sets can access and interact with the Applicant and Grantee Support Agent on your Grantmaking Experience Cloud site.