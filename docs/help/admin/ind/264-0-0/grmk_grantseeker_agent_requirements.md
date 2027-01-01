---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd1f6da36b6ccadf055017a3f1dac933cfcc4bfbc8166f1ebe8d09abae656a7f
title: Applicant and Grantee Support Agent Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_grantseeker_agent_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_grantseeker_agent_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d090ca88f82c8b34bbcf04135065261babda671000b095420b7e202e92194876
description: Review the licenses, permission sets, and org settings required before you set up the Applicant and Grantee Support Agent.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Applicant and Grantee Support Agent Requirements

Review the licenses, permission sets, and org settings required before you set up the Applicant and Grantee Support Agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

## Required Licenses and Permission Sets

The Applicant and Grantee Support Agent requires add-on licenses to supplement your org’s Grantmaking or Public Sector configuration. To see the licenses in your org, from Setup, in the Quick Find box, search for and then select **Company Information**. Look at the User Licenses and Permission Set Licenses related lists. To add licenses, contact your Salesforce account executive.

To review licenses for Grantmaking and other Public Sector Solutions products, see [Public Sector Solutions Products: User, Feature, and Permission Set Licenses](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Public_Sector_Solutions_Products_User_Feature_Permission_Set_Licenses.pdf).

The Applicant and Grantee Support Agent uses three user types, each one requiring a different set of permissions. For standard Grantmaking permission sets, see [Grantmaking Editions and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&type=5&language=en_US). You set up the Agent (bot) permission sets in a later step, see [Set Up the Applicant and Grantee Support Agent](https://docs.google.com/document/d/1QGh6nQPviZBoUCkWrrue2d3Syus5sxyDnQ1MuR7CiMU/edit?tab=t.n8f49yrkls6x#heading=h.hvbwgmxn2xgi).

**Agent user (bot)**

A dedicated agent user is created automatically when you set up the agent. You must clone a permission set and assign it to the agent user.

- Clone **Agentforce for Public Sector for AI Agents** and turn on the **Use Applicant and Grantee Support Agent as a Community User** system permission on the clone. This allows the agent to act on behalf of external Community users.

For the steps to create and assign these permission sets, see [Set Up the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_grantseeker_agent.htm&release=264.0.0&type=5 "Create your own Applicant and Grantee Support Agent from the template and configure the agent user's permissions.").

**Community users (Customer Community Plus license)**

Assign the following permission sets to grant seekers who access the agent through the Grantmaking Experience Cloud site.

- Data Cloud User
- Grantseeker Support Agent for Community
- Prompt Template User

**Platform users (Salesforce Platform license)**

Assign the following permission sets to internal staff who access the agent through the Experience Cloud site.

- Data Cloud User
- Grantseeker Support Agent for Company Community
- Prompt Template User

For the steps to assign these permission sets, see [Assign Applicant and Grantee Support Agent Permissions](https://help.salesforce.com/s/articleView?id=ind.grmk_assign_grantseeker_agent_permissions.htm&release=264.0.0&type=5 "Assign the required permission sets to the Community and Platform users who interact with the Applicant and Grantee Support Agent through your Grantmaking Experience Cloud site.").

## Required Org Settings

Turn on the following settings in Setup before you create the Applicant and Grantee Support Agent. For step-by-step instructions, see [Turn On Org Settings for the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_turn_on_org_settings_grantseeker_agent.htm&release=264.0.0&type=5 "Enable Einstein, Agentforce, Grantmaking, Chatter, and Digital Experiences settings in Setup before you create the Applicant and Grantee Support Agent.").

- Einstein
- Agentforce
- Grantmaking (including the Applicant and Grantee Support Agent sub-settings)
- Chatter
- Digital Experiences