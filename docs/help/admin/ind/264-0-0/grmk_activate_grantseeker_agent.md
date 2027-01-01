---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d8617f82216ed0f56591d884430071d945b4df43166a04dd3b5af080d86ef93
title: Activate the Applicant and Grantee Support Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_activate_grantseeker_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_activate_grantseeker_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c85607ba42b376b6c5bfe123eb70dd467e64a39b9942c3b2cf789cbff7f264f1
description: Commit and activate the Applicant and Grantee Support Agent so it's ready to deploy to your Grantmaking Experience Cloud site.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Activate the Applicant and Grantee Support Agent

Commit and activate the Applicant and Grantee Support Agent so it's ready to deploy to your Grantmaking Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6189e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6189e67 ">To activate an Agentforce agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6189e67 ">Manage Bots system permission</td>

          </tr>
        </tbody>
      </table>

Before activating, make sure that you have set up and tested at least one content library. See [Create a Document Library for the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_create_document_library_grantseeker_agent.htm&release=264.0.0&type=5 "Upload PDF files to an Agentforce Data Library so the Applicant and Grantee Support Agent can retrieve answers from your grant documents.") and [Create a Knowledge Article Library for the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_create_knowledge_library_grantseeker_agent.htm&release=264.0.0&type=5 "Create and publish Knowledge Articles, then connect them to the Applicant and Grantee Support Agent through an Agentforce Data Library.").

1. From Setup, enter Agents in the Quick Find box, then select **Agentforce Agents** and open your Applicant and Grantee Support Agent.
2. Click **Commit Version**.
3. Click **Activate**.

The Applicant and Grantee Support Agent is active and ready to deploy to your Grantmaking Experience Cloud site.

**Error when committing the version**

If you receive an error when clicking **Commit Version**, open the agent in Script view and check whether the Agent Script contains the following section:

```
model_config:
    model: "model://sfdc_ai__DefaultEinsteinHyperClassifier"
```

If present, remove that section from the script, save your changes, and try committing again.

Now set up your Grantmaking Experience Cloud site and embed the agent chat window. See [Configure your Grant Site for the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_configure_site_grantseeker_agent.htm&release=264.0.0&type=5 "Register your Salesforce site domain, create the Grantmaking Experience Cloud site, and configure profile access and self-registration for grantseekers.").