---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 451857d0ef336cf3f2cce2ad98a12896113bbd420944a544c631a62095fcd7b6
title: Enable the Complaint Resolution Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_enable_complaint_resolution_agent_for_platform_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_enable_complaint_resolution_agent_for_platform_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cc87831e3e680bc247fbf6ae6ab299f0289920253e3497b6172148c5d7b7a20
description: Set the required org preferences and assign permission sets to platform users so they can use the Complaint Resolution Agent on the Employee Experience portal.
products:
  - Public Sector
release: "264"
---
# Enable the Complaint Resolution Agent

Set the required org preferences and assign permission sets to platform users so they can use the Complaint Resolution Agent on the Employee Experience portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Before you enable the Complaint Resolution Agent:

- Public Sector is enabled in your org.
- Your org has the Employee Experience for Public Sector add-on license.

To set up the Complaint Resolution Agent for platform users, complete the steps in this task and then complete the additional setup tasks in the order they appear: clone the permission set, set up Data Cloud, set up the Business Rule Engine, set up the Similar Complaints agent actions, and create the regulatory code retriever.

1. Enable the Complaint Management skills for the Employee Community.
    1. From Setup, in the Quick Find box, enter Public Sector Generative AI, and then select **Public Sector Generative AI**.
    2. Under **Einstein Generative AI for Public Sector**, turn on **Complaint Management Skills for Employee Community**.
2. Enable Investigative Case Management and Evidence Management.
    
    See [Investigative Case Management](https://help.salesforce.com/s/articleView?id=ind.psc_case_proceedings.htm&language=en_US) and [Evidence Management](https://help.salesforce.com/s/articleView?id=ind.psc_evidence_management.htm&language=en_US).
3. Enable Discovery Framework.
    1. From Setup, in the Quick Find box, enter Discovery Framework, and then, under **Assessments**, select **General Settings**.
    2. Turn on **Discovery Framework**.
4. Assign these permission sets to each platform user who uses the Complaint Resolution Agent.
    
    1. Rule Engine Runtime
    2. Agentforce for Public Sector for Employee Community
    3. Industries Assessment
    4. Public Sector Access
    5. Prompt Template User
    6. Prompt Template Manager
    7. Data Cloud User
    8. Complaints Management Access
    9. Runflow
    
    See [Assign Permission Sets to Users](https://help.salesforce.com/s/articleView?id=xcloud.assign_permission_set_to_user.htm&language=en_US).

Continue with the next setup tasks: [Clone the Employee Experience for Public Sector Permission Set](https://help.salesforce.com/s/articleView?id=ind.psc_clone_employee_experience_permission_set.htm&release=264.0.0&type=5 "Clone the Employee Experience for Public Sector permission set, add object access for assessment and complaint records, and assign the cloned permission set to platform users."), [Set Up Data Cloud for Complaint Resolution](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_data_cloud_for_complaint_resolution.htm&release=264.0.0&type=5 "Grant the Data Cloud Salesforce Connector access to complaint and regulatory code records, ingest the records into Data Cloud, and create a search index that the Complaint Resolution Agent can query."), [Set Up the Business Rule Engine for Complaint Resolution](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_business_rule_engine_for_complaint_resolution.htm&release=264.0.0&type=5 "Create the decision matrices and expression set that the Complaint Resolution Agent uses to score complaints and recommend a resolution priority."), [Set Up Similar Complaints Agent Actions](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_similar_complaints_agent_actions.htm&release=264.0.0&type=5 "Add the agent actions and prompt templates that let the Complaint Resolution Agent find similar complaints, similar unresolved complaints, and similar complaints against the same perpetrator."), and [Create the Regulatory Code Retriever](https://help.salesforce.com/s/articleView?id=ind.psc_create_regulatory_code_retrievers.htm&release=264.0.0&type=5 "Create a retriever in AI Models, formerly Einstein Studio, that returns active regulatory codes so the Complaint Resolution Agent can identify potentially violated codes.").

#### See Also

- [Configure Prerequisites for Complaint Management with Agentforce](https://help.salesforce.com/s/articleView?id=ind.psc_configure_prerequisites_for_complaint_resolution_with_agentforce.htm&language=en_US)