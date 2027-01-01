---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0365b6a56a84d6dc4a6a6ef1b5cce36f9d3a39cb946c89d14b7ee7c4d5e49e52
title: Enable Agents for Employee Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_enable_agents_for_employee_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_enable_agents_for_employee_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d79947d22daf13c63ad9d54da3468136233acda1a72badf880f3aacae172392
description: Assign permission sets, enable org-wide preferences, create sharing rules, and activate the Public Sector agents on the Employee Experience portal so platform users can access the Complaint Resolution, Skills-Based Candidate Sourcing, and LPI Assistance agents.
products:
  - Public Sector
release: "264"
---
# Enable Agents for Employee Users

Assign permission sets, enable org-wide preferences, create sharing rules, and activate the Public Sector agents on the Employee Experience portal so platform users can access the Complaint Resolution, Skills-Based Candidate Sourcing, and LPI Assistance agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Before you enable the agents:

- Public Sector is enabled in your org.
- Your org has the Employee Experience for Public Sector add-on license.
- For the LPI Assistance Agent, the relevant policy documents are uploaded to the Agentforce Data Library so the agent can answer questions about policies and licensing.

1. Assign these permission sets to each platform user.
    
    1. Rule Engine Runtime
    2. Agentforce for Public Sector for Employee Community
    3. Industries Assessment
    4. Public Sector Access
    5. Prompt Template User
    6. Data Cloud User
    
    See [Assign Permission Sets to Users](https://help.salesforce.com/s/articleView?id=xcloud.assign_permission_set_to_user.htm&language=en_US).
2. Clone the **Employee Experience for Public Sector** permission set and grant **Read** access to these objects through Object Settings. Then assign the cloned permission set to platform users.
    1. Assessment Question
    2. Assessment Question Set
    3. Assessment Question Version
    4. Assessment Question Assignment
3. On the Platform User profile, turn on **Run Flows** and **Run Decision Tables**.
4. Create sharing set rules for these objects so platform users can access the records that the agents need.
    
    1. Assessment Question
    2. Assessment Question Set
    3. Assessment Question Assignment
    4. Regulatory Authorization Type
    5. Regulatory Authority
    
    See [Sharing Set Overview](https://help.salesforce.com/s/articleView?id=xcloud.networks_setting_light_users.htm&language=en_US).
5. Enable the Licensing, Permitting, and Inspections skills for the Employee Community.
    1. From Setup, in the Quick Find box, enter Einstein Generative AI for Public Sector, and then select **Einstein Generative AI for Public Sector**.
    2. Turn on **Licensing, Permitting, and Inspections Skills for Employee Community**.
6. Enable the Complaint Management skills for the Employee Community.
    1. From Setup, go to **Feature Settings** | **Public Sector Solutions** | **Einstein Generative AI Settings** | **Agentforce for Public Sector: Employee Community**.
    2. Turn on **Complaint Management Skills**.
7. Activate the agents on your Employee Experience portal.
    
    See [Employee Experience for Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_employee_experience_for_pss.htm&language=en_US).