---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91393342ef6bed98f73505a877f8b151f4cc52cbcb4e8ad268193442f72dbb6f
title: Agents and Data Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_data_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0d532a3a34856c02ff92dfcbb14a1cc9487806213e82cc1c66f0ab12bf0a377
description: As an Einstein customer, it’s important for you to know what data is being used by agents.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agents and Data Usage

As an Einstein customer, it’s important for you to know what data is being used by agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

This table lists the customer data that's used by each standard agent action. Agentforce is integrated with the Einstein Trust Layer, which is a secure AI architecture natively built into Salesforce. The Trust Layer uses a zero-data retention policy, so no data is stored or used for model training by third-party LLMs. To learn more about the Trust Layer and other agent guardrails, see [Trust and Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_trust.htm&release=264.0.0&type=5 "With Salesforce, it’s easy to build safe AI agents because agents are designed to help mitigate the risks associated with generative AI technology.").

Some Einstein features use global models trained on customer data. These models looks for aggregated, anonymous trends across multiple Salesforce customers. Global models don't apply to the Agentforce platform and agent actions, but other AI features that are called by agents can use them, if you add them to your agent. If a feature uses a global model, you can opt out and have control over whether your data contributes. For more information on how to control how your data is used, see [Manage Salesforce Access to Customer Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_consent_optout.htm&release=264.0.0&type=5 "Choose whether to allow Salesforce to access Customer Data in your org. If shared, Salesforce has your consent to use Customer Data for specific purposes.").

To learn more about the objects and data used in Agentforce Coworker, see [Einstein and Data Usage in Agentforce Coworker.](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-einstein-data-usage.html)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:37.5%">
          <col style="width:62.5%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102749e101">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102749e104">Customer Data and Salesforce Objects Used</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Answer Questions with Knowledge</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Knowledge</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Answer Policy Question</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">KnowledgeArticles, User</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Associate Related Records For Incident</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Incident, ProblemIncident, Problem</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Associate Related Records for Problem</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Incident, ProblemIncident, Problem</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Check Incident Attributes</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Incident, ConfigurationItem, IncidentConfigurationItem</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Check Problem Attributes</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Problem, ProblemConfigurationItem, ConfigurationItem</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Create Incident For Employee</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Incident</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Create Incident Resolution Summary</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Incident, ActionPlan, ActionPlanItem, ChangeRequest, ChangeRequestCnfgItem,
              ChangeRequestRelatedIssue, ConfigurationItem, EntityMilestone,
              IncidentConfigurationItem, Knowledge, Problem, ProblemConfigurationItem,
              ProblemIncident, IncidentFeed, Task, LinkedArticle</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Create Incident Root Cause Summary</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Incident, ActionPlan, ActionPlanItem, ChangeRequest, ChangeRequestCnfgItem,
              ConfigurationItem, EntityMilestone, IncidentConfigurationItem, Problem,
              ProblemConfigurationItem, IncidentFeed, Task, Knowledge</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Create Problem Resolution Summary</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Problem, ActionPlan, ActionPlanItem, ChangeRequest, ChangeRequestCnfgItem,
              ChangeRequestRelatedIssue, ConfigurationItem, EntityMilestone, Incident,
              IncidentConfigurationItem, Knowledge, ProblemConfigurationItem, ProblemIncident,
              ProblemFeed, Task, LinkedArticle</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Create Problem Root Cause Summary</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Problem, ConfigurationItem, Incident, IncidentConfigurationItem,
              ProblemConfigurationItem, ProblemIncident, ProblemFeed</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Create Service Catalog Request</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">ServiceRequest</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Delete Configuration Item</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User, Location</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Evaluate Problem Creation Requirement</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Problem, ConfigurationItem, IncidentConfigurationItem,
              ProblemConfigurationItem, ProblemIncident</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Execute Service Catalog Item Flow</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Generate Post-incident Review</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Incident, ProblemIncident, Incident, Problem, ChangeRequestRelatedIssue,
              ChangeRequest, EntityMilestone, FeedItem, FeedComment</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Get Assigned Software For Employee</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Get Available Software For Employee</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Get Configuration Item Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User, Location</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Get Eligible Service Catalog Items</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product2</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Get Incidents Based on Description</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Case, Incident, ServiceRequest</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Get Product Launch Card</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product2</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Get Service Catalog Attributes</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Get User Profile Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Identify Meeting Attendees</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Identify Service Catalog Item</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product2</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Post Swarming Summary to Feed Item</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">IncidentFeed, ProblemFeed, Slack Channel Summary Text</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Propose Resolution Summary for Incident</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Incident, ActionPlan, ActionPlanItem, ConfigurationItem,
              IncidentConfigurationItem, ProblemConfigurationItem, IncidentFeed, ProblemFeed,
              Problem, Knowledge</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Propose Resolution Summary for Problem</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Problem, ActionPlan, ActionPlanItem, ConfigurationItem,
              IncidentConfigurationItem, ProblemConfigurationItem, ProblemFeed, IncidentFeed,
              Knowledge, Incident</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Reopen a Ticket</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Incident, ServiceRequest</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Retrieve Assigned Assets</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Asset</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Review Approval Work Item</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">ApprovalWorkItem, ApprovalSubmissionDetail</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Schedule Outlook Meeting</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Search Configuration Items</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User, Location</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Summarize Approval For Employee</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">ApprovalWorkItem, ApprovalSubmissionDetail, Related Record, FeedItem,
              FeedComment</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Summarize Change Request</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">ChangeRequest, ActionPlan, ActionPlanItem, ChangeRequestCnfgItem,
              ChangeRequestRelatedIssue, ConfigurationItem, EntityMilestone, Incident,
              IncidentConfigurationItem, Knowledge, Problem, ProblemConfigurationItem, Release,
              ReleaseRelatedRecord, ChangeRequestFeed, Task, LinkedArticle</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Summarize Incident</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Incident, ActionPlan, ActionPlanItem, ChangeRequest, ChangeRequestCnfgItem,
              ChangeRequestRelatedIssue, ConfigurationItem, EntityMilestone,
              IncidentConfigurationItem, Knowledge, Problem, ProblemConfigurationItem,
              ProblemIncident, IncidentFeed, Task, LinkedArticle</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Summarize Incident for Employees</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Incident, EntityMilestone, IncidentFeed</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Summarize Multiple Incidents</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Incident, ConfigurationItem, IncidentConfigurationItem, IncidentFeed</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Summarize Open Approvals For Employee</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">ApprovalWorkItem, ApprovalSubmissionDetail, Related Records, FeedItem,
              FeedComment</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Summarize Problem</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Problem, ActionPlan, ActionPlanItem, ChangeRequest, ChangeRequestCnfgItem,
              ChangeRequestRelatedIssue, ConfigurationItem, EntityMilestone, Incident,
              IncidentConfigurationItem, Knowledge, ProblemConfigurationItem, ProblemIncident,
              ProblemFeed, Task, LinkedArticle</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Summarize Releae</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Release, User, ReleaseRelatedRecord, Incident, Problem, ChangeRequest,
              IncidentConfigurationItem, ChangeRequestCnfgItem, ProblemConfigurationItem,
              ConfigurationItem, LinkedArticle, FeedItem, FeedComment, ActionPlan, Task</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce IT Service | Update Configuration Item</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User, Location</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Answer Questions with Salesforce Documentation</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Salesforce Help Documentation</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Answer Questions with Knowledge</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Knowledge</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Draft or Revise Email</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Contact, Lead, Opportunity, User, Call Summary, the output of another
              action</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Extract Fields and Values from User Input</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any User Interface API-supported standard or custom objects. Specific data
              usage depends on the fields and values the user wants to extract from the
              input.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Get Policies by Object</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any searchable standard objects supported by the User Interface API and any
              searchable custom objects. Specific data usage depends on the records that the user
              wants to find.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Get Policies by Policy Type</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any searchable standard objects supported by the User Interface API and any
              searchable custom objects. Specific data usage depends on the records that the user
              wants to find.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Get Policy Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any searchable standard objects supported by the User Interface API and any
              searchable custom objects. Specific data usage depends on the metadata and record
              field values the user wants information about.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Get Record Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any searchable standard objects supported by the User Interface API and any
              searchable custom objects. Specific data usage depends on the record the user wants
              information about.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Identify Object by Name</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any searchable standard objects supported by the User Interface API and any
              searchable custom objects. Specific data usage depends on the records that the user
              wants to find.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Identify Record by Name</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any User Interface API-supported standard or custom objects. Specific data
              usage depends on the metadata and record field values such as name and ID the user
              wants to extract from the input.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Query Records</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any searchable standard objects supported by the User Interface API and any
              searchable custom objects. Specific data usage depends on the records that the user
              wants to find.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Query Records with Aggregate</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any searchable standard objects supported by the User Interface API and any
              searchable custom objects. Specific data usage depends on the records that the user
              wants to find.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Send Email with Verification Code</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact, User</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Summarize Record</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any User Interface API-supported standard or custom objects. Specific data
              usage depends on the record that the user wants to summarize.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Update Record</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any User Interface API-supported standard or custom objects. Specific data
              usage depends on the fields that the user wants to update.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Verify Customer</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Summarize Vehicle Performance</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Vehicle, Vehicle Performance Summary, Vehicle Telematics Event, Vehicle Fault
              Code Mapping, Vehicle Trip, Vehicle Trip Driver Behavior, Record Alert, Case, Work
              Order, Claim Item, Claim Coverage, Asset, Asset Warranty, Product2, Product Related
              Material, Service Appointment, Vehicle Definition</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Create Payment Deferral Case</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Case, Service Catalog Request, Service Catalog Request Extended Attribute
              Value</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Create Payment Due Date Modification Case</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Case, Service Catalog Request, Service Catalog Request Extended Attribute
              Value</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Create Vehicle Appraisal</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Appraisal, Appraisal Item, Vehicle</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Get Automotive Financial Accounts for Service Processes</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Financial Account, Financial Account Party, Financial Account Party
              Financial Asset, Party Financial Asset, Asset, Vehicle</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Get Available Appointment Slots</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Get Dealers for Search Criteria</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Dealer Vehicle Definition Searchable Field</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Get Financial Accounts for a Customer</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Account Party, Financial Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Get Updated Terms for Payment Deferral</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Get Updated Terms for Payment Due Date Modification</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Get Vehicles for a Customer</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Asset, Vehicle</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Schedule Automotive Appointment</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Search Vehicle Definitions</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Vehicle Definition Searchable Field</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Summarize Customer Account</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Asset, Vehicle, Account Contact Relation, Party Relationship Group,
              Engagement Interaction, Subagent Assignment, Subagent, Contact, Driver Performance
              Summary</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Summarize Customer Finance Profile</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Financial Account, Financial Account Party, Applicant, Application
              Form, Case, Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive | Summarize Financial Account for Customer</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Asset, Financial Account, Financial Account Balance, Financial Account Fee,
              Financial Account Party, Financial Account Party Financial Asset, Financial Account
              Statement, Financial Account Transaction, Party Financial Asset</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive and Manufacturing | Create Quote from Opportunity</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity, Opportunity Product, Quote, Quote Line Item</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive and Manufacturing | Create Opportunity with Products and Preferred
              Seller</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Product2, Opportunity, Opportunity Product, Opportunity Preferred
              Seller, Price Book</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive and Manufacturing | Create Service Quote</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Asset, Asset Warranty, Price Book, Product2, Work Type, Quote, Quote Line Item,
              Quote Line Work Source</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive and Manufacturing | Create Service Work Order</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Quote, Quote Line Item, Quote Line Work Source, Work Order, Work Order Line
              Item</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive and Manufacturing | Get Asset Warranties</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Asset, Asset Warranty</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive and Manufacturing | Get Price Books</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product2, Price Book</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive and Manufacturing | Get Pricebooks From WorkType</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Work Type, Product2, Price Book</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive and Manufacturing | Get Products</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Work Type, Product2</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive and Manufacturing | Get Product Price Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Price Book, Price Book Entry, Product2</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive and Manufacturing | Get Products with Coverage</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Asset, Product2, Asset Warranty, Service Contract, Entitlement</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive and Manufacturing | Get Service Quote</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Asset, Quote Line Work Source, Quote</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive and Manufacturing | Search Product And Parts</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product2 (Product records), Product Searchable Field</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Automotive and Manufacturing | Summarize Asset Performance</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Asset, Record Alert, Case, Work Order, Asset Warranty, Claim, Service
              Appointment</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Agentforce Platform | Summarize Record</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any User Interface API-supported standard or custom objects. Specific data
              usage depends on the record that the user wants to summarize.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">B2B Commerce | Add Order to Cart</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Cart, Products</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">B2B Commerce | Get Most Recent Orders</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Order Summary</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">B2B Commerce | Get Shopper Effective Accounts in Commerce</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Accounts, Effective Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">B2B Commerce | Look Up Order Summary for Commerce</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Order Summary, Order Summary Line Items</td>

          </tr>


          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">B2C Commerce | Commerce B2C Add Item to Cart</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Basket</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">B2C Commerce | Commerce B2C Edit Cart</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Basket</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">B2C Commerce | Commerce B2C View Cart</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Basket</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">B2C Commerce | Commerce B2C Apply Coupon</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Basket</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">B2C Commerce | Get B2C Order Confirmation</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Order</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">B2C Commerce | Get B2C User Access Token</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Shopper Login</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">B2C Commerce | Get B2C Product Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">B2C Commerce | Search Commerce Products</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Collections and Recovery | Compile Script for Next Call Based on Previous
              Collections Interactions</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Contact, Financial Account, Collection Plan, Content Document Link,
              Note, Voice Call</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Collections and Recovery | Create Case and Related Case Proceeding
              Records</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Contact, Collection Plan, Case Proceeding, Case Proceeding
              Participant, Case, Event</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Collections and Recovery | Create Promise to Pay</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Contact, Collection Plan, Payment Schedule, Payment Schedule
              Item</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Collections and Recovery | Generate and Send Payment Link</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Contact, Financial Account, Collection Plan, Payment Link</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Collections and Recovery | Get Payment Method Sets for Merchant Account</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Get Payment Method Sets for Merchant Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Communications | Get Account Record</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Contact</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Communications | Get All Invoices</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Communications | Get Invoice Charges</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Communications | Get Invoice Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Communications | Create Billing Dispute Case</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Case</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Communications | Get Account Balance</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Communications | Get Payment History</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Communications | Get Service Level Objective Insights For Asset</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p>Salesforce Objects: Account, Asset</p>
              <p style="margin-bottom:0;">Data Model Objects: Asset Service Level
                Objective, Network Usage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Communications | Get Group Suggestions</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Quote, Quote Line Item Recipient</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Communications | Get Quote Location Count</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Quote, Quote Line Item Recipient</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Communications | Get Recipient Grouping Criteria</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Quote, Quote Line Item Recipient</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Communications | Get Quote Location Fields</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Quote, Quote Line Item Recipient</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Communications | Create Quote Recipient Groups</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Quote, Quote Line Item Recipient, Quote Recipient Group, Quote Recipient Group
              Member</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Communications | Update Quote Recipient Group Name</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Quote, Quote Recipient Group</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Consumer Goods Cloud | Get Retail Execution Account Performance Data</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p>Account, Product2</p>
              <p style="margin-bottom:0;">Custom Objects: Order__c, Order_Item__c,
                Unit_of_Measure__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Consumer Goods Cloud | Get Retail Execution Customer Tasks By Account</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p>Account</p>
              <p style="margin-bottom:0;">Custom Objects: Account_Task__c User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Consumer Goods Cloud | Get Retail Execution Orders By Account</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p>Account</p>
              <p style="margin-bottom:0;">Custom Objects: Order__c, Order_Item__c Product2, Order_Template__c,
                Order_Item_Template__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Consumer Goods Cloud | Get Retail Execution Orders By Visit</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p>Visit</p>
              <p style="margin-bottom:0;">Custom Objects: Order__c, Order_Item__cAccount, Product2,
                Order_Template__c, Order_Item_Template__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Consumer Goods Cloud | Get Retail Execution Visits By Account</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p>Account, Visit</p>
              <p style="margin-bottom:0;">Custom Objects: Visit_Job__c, Asset_Audit__cProduct2, Asset,
                POS__c, POS_Template__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Digital Lending | Retrieve Loan Product Categories</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Picklist Value Info and Product</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Digital Lending | Retrieve Products By Category</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Digital Lending | Retrieve Product Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product, Term, Term Related Object, Product List Rate, and Product Fee</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Digital Lending | Retrieve Programs By Product</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product, Program, and Program Product</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Digital Lending | Analyze Estimated Loan Amount</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Digital Lending | Retrieve Program Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Program, Term, Term Related Object, Product List Rate, and Product Fee.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Create Quote Line Item for Recipient Group</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Quote, QuoteLineItem, Product2, ProductSellingModel, QuoteRecipientGroup,
              QuoteLineItemRcpnt</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Get Energy Products</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product2, ProductCatalog, ProductCategory, Pricebook2, PricebookEntry,
              ProductSellingModel</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Get Fully Priced Products</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">WebStore, ProductCategory, Product2, Pricebook2, PricebookEntry,
              ProductSellingModel, ProductAttribute, ProductClassificationAttribute</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Get Tariff Configurations</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">AttributeDefinition, AttributePicklistValue</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Get Available Service Points</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">ServicePoint, EnergyServiceAgreementItem</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Get Contacts by Account</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, AccountContactRelation, Contact</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Get Account Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, AccountContactRelation, Contact</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Account Summarization</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, AccountBillingAccount, BillingAccount, EnergyServiceAgreement,
              ServicePoint, Location, Case, CaseRelatedSubject, EngagementInteraction</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Get Billing Accounts for an Account</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, AccountBillingAccount, BillingAccount</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Fetch All Premises by Billing Account</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">EnergyServiceAgreementItem, ServicePoint</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Fetch Energy Service Agreements By Billing Account and
              Location</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">EnergyServiceAgreement, EnergyServiceAgreementItem, ServicePoint</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Get Meter Readings From Billing System</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Get Recent Open Cases</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Case, CaseRelatedSubject, BillingAccount, Location, ServicePoint</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Get Customer Service Addresses</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, AssociatedLocation, Location, Address</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Submit Customer Enrollment</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Contact, BillingAccount, AccountBillingAccount, Order, OrderItem,
              OrderItemRecipient, OrderAction, Product2, Pricebook2, PricebookEntry</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Energy &amp; Utilities | Generate Tariff Pricing Request</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Create Academic Interest (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Contact, User, Academic Term, Academic Interest</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Create Admissions Application (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Academic Term, Action Plan Template, Individual Application, Individual
              Application Task, Learning Program, Preliminary Application Reference, Program Term
              Application Timeline</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Create Campus Tour Registration (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Campaign, Campaign Member, User</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Create Course Offering Channel</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Course Offering, Course Offering Participant</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Create Inquiry (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, User, Case, Educational Information Request, Academic Interest</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Create Prior Learning Evaluation (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Prior Learning Evaluation, Course Credit Transfer Application, Learning
              Equivalency, Learning Equivalency, Achievement Mapping, Learning Achievement,
              Learning Outcome Item, Learning, Learning Equivalency Learning, Learning Program,
              Learning Course</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | EDU Cloud: Send Email Verification (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">EDU Cloud: Verify Email Code (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Get Academic Term Data (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Academic Term, Program Term Application Timeline</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Get Course Syllabus Canvas Layout</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Course Offering, Course Offering Participant, Learning Course</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Get External Learning Data (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, External Learning</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Get Institution Data (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Get Learning Equivalencies (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">External Learning, Learning Program, Learning Equivalency</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Get Learning Program Data (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Academic Term, Learning Program, Learning, Program Term Application
              Timeline</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Get Program Term Application Timeline Data (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Academic Term, Learning Program, Learning, Program Term Application
              Timeline</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Get Campus Tour Campaigns (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Campaign</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Summarize Advising Case</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact, Case, Interaction Summary, Assessment, Program, Pulse Check, Action
              Plan, Care Plan, Record Alert</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Find Advising Cases</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact, Case</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Find Campus Resources</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p>Program, Learning Course, Action Plan Template, Care Plan Template, and
                Involvement Group.</p>
              <p style="margin-bottom:0;">Customers can use a data model object to store resources that
                they want to recommend to students through advisors.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Get Learning Courses (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Learning Course</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 "> Education Cloud | Suggest Student Goals (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Academic Term, Involvement Group Member, Person Competency, Person Trait,
              Person Affinity, Assessment, Assessment Question Response, Contact Profile, Academic
              Term Enrollment, Learner Program, Learning Program Plan, OmniProcess</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Create Goal (Beta)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Goal Assignment </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Create Course Load Summary</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Course Offering, Course Offering Schedule, Course Offering Participant,
              Contact, Academic Session, Academic Term, Learning Course, Learning, Account,
              Location</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Create At-Risk Report</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p>CRM: Course Offering, Course Offering Participant, Academic Term Enrollment,
                Contact, Account, Learning Course, Learning, Course Offering Participant Activity
                Grade, Course Offering Rubric Criterion, Course Offering Participant Result</p>
              <p style="margin-bottom:0;">Data streams: Course Offering Participant Activity Grade, Course Offering Rubric.
                See <a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_visual_indicator.htm&amp;type=5&amp;language=en_US" target="_blank">Visual Indicator</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Create Course Offering Participant Insights</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p>CRM: Course Offering, Course Offering Participant, Academic Term Enrollment,
                Contact, Account, Learning Course, Learning, Course Offering Participant Activity
                Grade, Course Offering Rubric Criterion, Course Offering Participant Result</p>
              <p style="margin-bottom:0;">DMO:
                Course Offering Activity Grade, Course Offering Participation, Course Offering
                Participant, Course Offering Rubric</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Create Record Alert</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Course Offering Participant, Contact, Case, Record Alert</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Create Record Alert Channel</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Record Alert, Case, Case Team Member, Slack Channel Related Record, Course
              Offering Participant, Course Offering, Contact, Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Close Record Alert and Related Channel</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Record Alert, Slack Channel Related Record</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Get Attendance Info</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Voice Call, Contact, Attendance Source Type, Attendance Entry, Attendance
              Recording, Course Offering</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Education Cloud | Resolve Attendance Source Data</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Voice Call, Contact, Attendance Entry, Attendance Recording, Attendance Policy,
              Attendance Policy Source Type, Attendance Source Data, Attendance Source Type, Code
              Set</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Assign Appointment to Service Resource for Field
              Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Scheduling Policy, Service Appointment, Service Resource</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Cancel Appointment for Field Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact, Service Appointment, Engagement Subagent</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Create Appointment for Field Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact, Service Appointment, Work Type, Work Order</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Create Appointment List Filter for Field Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">CreateFilterEvent__e (platform event), Service Appointment</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Get Appointment Information for Field Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact, Service Appointment </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Get Appointment Time Slots for Field Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact, Service Appointment, Operating Hours, Scheduling Policy </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Get Appointments By Criteria for Field Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Flow Definition, User, Service Appointment, Service Resource, Assigned
              Resource, Contact, Account, Operating Hours, Service Territory Member, Service
              Territory, Work Type</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Get Appointments to Fill Gaps for Field Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Scheduling Policy, Service Appointment, Service Resource</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Get Current Time for Field Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Service Appointment, Service Territory, Operating Hours</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Get Engagement Subagents for Field Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Messaging Session, Engagement Subagent</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Get Work Types for Field Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Work Type </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Rebook and Notify for Field Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Flow Definition, Service Appointment</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Refine Post-Work Summary for Field Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Work Order</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Schedule Appointment for Field Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact, Service Appointment, Scheduling Policy, Engagement Subagent</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Summarize Scheduling Issues for Field Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">CreateFilterEvent__e (platform event), Dashboard, Report, Service
              Appointment</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Summarize Service Appointment Notes</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Service Appointment</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Field Service | Update Appointment Times for Field Service</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact, Service Appointment </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Case to Block Card</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Case, Financial Account, Issued Card</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Case for Fee Reversal</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Case, Financial Account, Financial Account Fee</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Case for Financial Account Address Update</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Case</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Case For Manage Card Settings</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Case, Financial Account, Issued Card</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Case for Order Checkbook</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Case, Financial Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Case for Stop Check Payment</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Case, Financial Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Case For Transfer Funds</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Case, Financial Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Case For Travel Notification</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Case</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Interaction</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Account Plan Objective, Interaction</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Interaction Summary</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Account Plan Objective, Interaction, Interaction Summary</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Interaction Attendee</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact, Interaction, Interaction Attendee, User</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Account Plan Objective</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account Plan, Account Plan Objective, Contact</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Account Plan Objective Measure</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account Plan Objective, Account Plan Objective Measure</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Action Plan</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Action Plan, Action Plan Template, Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Action Plan Item</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Action Plan, Action Plan Template, Action Plan Item, Account, Task</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Financial Goal</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Goal, Financial Goal Party, Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Financial Plan</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Action Plan, Action Plan Template, Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Interest Tag</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Interest Tag, Interest Tag Record Assinment, Tag Category Assignment, Tag
              Category, Subagent, Subagent Assignment, Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create or Update Agenda Draft</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Note, Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Person Life Event</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Person Life Event</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Record Alerts</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Record Alert, Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Create Opportunity</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Extract Action Plans</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Action Plan</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Extract Financial Goals</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Goal</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Extract Financial Plans</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Plan</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Extract Person Life Events</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Person Life Event</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | FinServ Package Create Financial Goal</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Goal, Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | FinServ Package Create Life Event</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Life Event</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | FinServ Package Extract Financial Goals</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Goal</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | FinServ Package Extract Life Events</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Life Event</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | FinServ Package Get Client Life Events </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Life Event, Account, Account Contact Relation</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | FinServ Package Structure Financial Advisor Meeting
              Notes</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | FinServ Package Summarize Financial Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Account, Financial Account Role, Financial Holding, Financial Goal,
              Account, Account Contact Relation</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | FinServ Package Summarize Financial Goals</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Goal, Account, Account Contact Relation</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | FinServ Package Summarize Portfolio Performance</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Account, Financial Account Role, Financial Holding, Account,, Account
              Contact Relation</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Get Card Details for Account</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Issued Card</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Get Card Settings</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Account, Issued Card</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Get Client Life Events</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Person Life Event, Account, Party Relationship Group, Account Contact
              Relation</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Get Fee Transactions from Financial Account</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Account, Financial Account Transaction</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Get Financial Account Addresses</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Financial Account, Financial Account Address</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Get Financial Account Balances</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Account, Financial Account Balance</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Get Financial Accounts for an Account</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Financial Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Get Financial Account Transactions</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Account, Financial Account Transaction</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Get Interactions By Date Range</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Interaction</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Restructure Meeting Notes</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Interaction</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Review Asset Allocation</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Asset Portfolio Target Allocation, Account, Party Relationship Group,
              Account Contact Relation</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Structure Financial Advisor Meeting Note</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Summarize Account Financial Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Account, Financial Account Party, Case,Securities Holding, Financial
              Goal, Financial Goal Party,Financial Plan, Account, Party Relationship Group,
              Account Contact Relation</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Summarize Account Record Alerts</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Record Alert, Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Summarize Agenda Drafts</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Note</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Summarize Household Financial Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Account, Financial Account Party, Case,Securities Holding, Financial
              Goal, Financial Goal Party,Financial Plan, Account, Party Relationship Group,
              Account Contact Relation</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Summarize Financial Plans and Goals</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Goal, Financial Goal Party, Financial Plan,Account, Party
              Relationship Group, Account Contact Relation</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Financial Services | Summarize Portfolio Performance</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Financial Account, Financial Account Party, Securities Holding, Account, Party
              Relationship Group, Account Contact Relation</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Fundraising | Create Philanthropic Assessment</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Party Philanthropic Assessment</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Fundraising | Create Party Philanthropic Research Profile</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Party Philanthropic Research Profile</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Fundraising | Get Research Profile Canvas Layout</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Party Philanthropic Research Profile, Party Philanthropic Assessment, Party
              Philanthropic Indicator, Party Philanthropic Occurrence</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Fundraising | Summarize Philanthropic Milestones</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Party Philanthropic Milestone, Party Philanthropic Assessment, Party
              Philanthropic Occurrence, Party Philanthropic Indicator</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Fundraising | Summarize Wealth Capacity</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Party Philanthropic Milestone, Party Philanthropic Assessment, Party
              Philanthropic Occurrence, Party Philanthropic Indicator</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Fundraising | Close Gift Commitment</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Gift Commitment, Gift Commitment Schedule, Gift Transaction, Contact
              Profile, Gift Transaction Designation, Gift Tribute, Fundraising Config</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Fundraising | Manage Gift Commitment</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Campaign, Opportunity, Gift Commitment, Gift Commitment Schedule, Gift
              Transaction, Gift Transaction Designation, Gift Soft Credit, Gift Default
              Designation, Gift Default Soft Credit, Gift Designation, Gift Commitment Change
              Attribution Log, Payment Instrument, Outreach Source Code, Fundraising Config,
              Contact Profile</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Global Promotions Management | Add or Update Limit in Pricing Promotion</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Promotion</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Global Promotions Management | Create or Update Pricing Promotion</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Promotion, PromotionMarketSegement, Campaign, MarketSegment</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Global Promotions Management | Create or Update Promotion Using a Spend X
              Template</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Promotion, PromotionProduct, PromotionProductCategory, VoucherDefinition,
              GameDefinition</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Health | Classify Disease Surveillance Case</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Case, Specimen, Diagnostic Summary, Care Observation, Health Condition, Disease
              Definition, Disease Definition Criteria, Disease Definition Condition</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Health | Extract Patient Home Visit Requirements</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Voice Call</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Health | Find Matching Providers</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">CareProviderSearchableField</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Health | Find Providers Info</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, CareProviderSearchableField, CareSpecialty, Contact,
              HealthcarePayerNetwork, HealthcareProvider, OperatingHours</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Health | Generate FHIR Payload</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Health | Get Patient Data from EMR</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Health | Register a Patient in EMR</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Health | Summarize Patient Healthcare Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Clinical Encounter, Medication Request, Health Condition, Allergy Intolerance,
              Patient Immunization, Goal Assignment, Care Gap, Care Plan, Patient Medical
              Procedure, Care Observation, Opportunities, Clinical Service Request, Member
              Plans</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Health | Summarize Patient Home Healthcare Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Clinical Encounter, Medication Request, Health Condition, Allergy Intolerance,
              Patient Immunization, Goal Assignment, Care Gap, Care Plan, Patient Medical
              Procedure, Care Observation, Opportunities, Clinical Service Request, Member
              Plans</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Insurance | Get Insurance Quote Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Quote, Quote Line Item</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Inventory Management | Get Search Criteria and Results</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Insurance | Summarize Insurance Policyholder</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Insurance Policy, Insurance Policy Asset, Insurance Policy
              Participant, Insurance Policy Coverage, Claim</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Inventory Management | Get Search Criteria and Results</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Life Sciences | Add Site and Investigator to Study</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Healthcare Facility, Healthcare Provider, Care Program Site, Research
              Study</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Life Sciences | Add Sites Search Results to Study</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Healthcare Facility, Healthcare Provider, Care Program Site, Research Study,
              Care Site Investigator Searchable Fields</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Life Sciences | Generate Healthcare Provider Summary</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Accounts, Provider Account Territory Summary, Healthcare Provider, Account User
              Territory2 View, Visit, Provider Affiliations, Provider Visits, Inquiries, Inquiry
              Questions, Provider Visit Product Detailing, Provider Visit Requested Sample,
              Provider Visit Detailing Product Message, Party Publications, Accreditations,
              Provider Activity Goals</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Life Sciences | Get Omniscript IDs From Research Study</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">CareProgram, CareProgramDetail, ResearchStudy, OmniProcess</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Life Sciences | Get Site Search Filters for Research study</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Care Program, Research Study, Care Program Detail</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Life Sciences | Go to Care Program Sites</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">CareProgramSite, ResearchStudy</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Life Sciences | Send Site Feasibility Assessments</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Assessment Envelope, Assessment Envelope Item, Care Program Site,
              Account(personal), Contact Point Email, OmniProcess</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Life Sciences | Summarize Investigator</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">HealthcareProvider, PersonEmployment, HealthcareProviderSpecialty,
              HealthcarePractitionerFacility, PersonEducation, BusinessLicense,
              BoardCertification, PartyPublication, Account, ProviderAffiliation,
              ResearchStudy</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Life Sciences | Summarize Patient Response for Benefits Reverification</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Assessment, Assessment Envelope, Assessment Envelope Item, Assessment Question
                Response, Care Benefit Verify Request, Medication, Medication Request, Account,
                Healthcare Provider, Product2, Unit Of Measure, Member Plan, Purchaser Plan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Loyalty Management | Create or Update Promotion using Accrual Promotion
              Template</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Promotion, LoyaltyProgram, LoyaltyTierGroup, LoyaltyTier,
              LoyaltyProgramCurrency, LoyaltyProgramBadge, VoucherDefinition,
              LoyaltyPartnerProduct, PromotionMarketSegment, JournalSubtype</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Loyalty Management | Generate Loyalty Promotion Email</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Promotion, LoyaltyProgram, LoyaltyTierGroup, LoyaltyTier,
              LoyaltyProgramCurrency, LoyaltyProgramBadge, VoucherDefinition,
              LoyaltyPartnerProduct, PromotionMarketSegment, JournalSubtype</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Life Sciences | Summarize Site</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Healthcare Facility, CareProviderFacilitySpecialty, HealthcareProviderService,
              Accreditation, HealthcarePractitionerFacility, Account, ProviderAffiliation,
              ResearchStudy</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Create Product Request</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product Request, Product Request Line Item, Product Item, Location</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Create Sales Agreements Bulk Update Request</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Sales Agreement, Sales Agreement Product, Sales Agreement Product Schedule,
              Sales Agree Product Attribute, Account, Pricebook Entry, Product2, Attribute
              Definition, Attribute Picklist Value</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Create Service Quote</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Asset, Asset Warranty, Price Book, Product2, Work Type, Quote, Quote Line Item,
              Quote Line Work Source</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Create Service Work Order</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Quote, Quote Line Item, Quote Line Work Source, Work Order, Work Order Line
              Item</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Create Visit for Context Record</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Visit, Account, Contact, Location, Address, Work Type</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Forecasts to Opportunity Execution</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Advanced Account Forecast Set Use, Advanced Account Forecast Fact, Opportunity,
              Opportunity Line Item</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Forecasts to Opportunities Filter Criteria</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Manufacturing Program, Forecast, Opportunity, Opportunity Line Item, Account,
              Pricebook2</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Get Asset Warranties</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Asset, Asset Warranty</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Get Price Books</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product2, Price Book</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Get Products</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Work Type, Product2</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Get Service Quote</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Asset, Quote Line Work Source, Quote</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Summarize Asset Performance</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Asset, Asset Telematics Event, Asset Fault Code Mapping, Asset Performance
              Summary, Record Alert, Case, Work Order, Claim Item, Claim Coverage, Asset Warranty,
              Product2</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Get Attribute Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Attribute Definition, Attribute PicklistValue</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Get Search Criteria and Results</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Search Criteria Configuration, Search Metadata</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Opportunity to Json Builder</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity, Opportunity Line Item Schedule</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Perform Bulk Update for Sales Agreement Metrics</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Sales Agreement, Sales Agreement Product, Sales Agreement Product
              Schedule</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Summarize Inventory Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product Item, Location</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Summarize Rebate Payouts for a Member</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Rebate Program Member, Account, Rebate Program, Rebate Type, Rebate Program
              Member Payout, Program Rebate Type Payout</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Get Rebate Type Payout Sources</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Program Rebate Type Payout Source, Rebate Member Product Aggregate</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Get Aggregate Summary</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Rebate Program Member, Rebate Program Payout Period, Rebate Program Member
              Payout, Rebate Type</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Get Payout Periods For a Member</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Rebate Program Member, Rebate Program Payout Period</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Get Aggregate Sources For a Member</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Rebate Member Product Aggregate, Transaction Journal</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Get Rebate Type Payouts For a Member</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Program Rebate Type Payout, Rebate Program Payout Period</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Search Dealers for Products</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Dealer Product Searchable Field, Seller Product, Service Territory</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Get Assets for Customer and Create Asset Appraisal</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Asset, Opportunity, Appraisal, Appraisal Item</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Summarize Asset Performance</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Asset, Telemetry data, Service data, Fault codes</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Summarize Rebate Type Payout Source</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Rebate Program Member, Rebate Program Payout Period, Program Rebate Type Payout
              Source , Program Rebate Type Payout, Rebate Program Member Payout, Program Rebate
              Type Benefit, Rebate Member Product Aggregate, Transaction Journal, Rebate
              Type</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Summarize Rebate Payouts by Period</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Program Rebate Type Payout, Rebate Program Member, Rebate Program
              Payout Period, Rebate Type</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Manufacturing | Summarize Sales Agreement Performance</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Attribute Definition, Attribute PicklistValue</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Create a Campaign From a Brief</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Campaigns</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Create Section with Content</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Draft a Campaign Brief</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Campaign brief</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Draft Content</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Generate Campaign Insights</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Campaigns, Engagement Data from Data 360</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Get Distributed Marketing Email Templates</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Campaigns and Flows</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Get Marketing Engagement Activities</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Engagement data from Data 360, Lead, Contact, and Person Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Get Recommended Email Templates</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Engagement data from Data 360, Lead, Contact, and Person Account</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Get Score for Record ID</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Contact, Lead, and Prospect</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Identify Business Unit</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Business Units</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Identify Top Engaged Unified Individuals</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User engagement data from DMOs</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Journey Decisioning Create Content</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Journeys from Marketing Cloud Engagement, and Flows</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Journey Decisioning Selection</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Journeys from Marketing Cloud Engagement, and Flows</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Refine Campaign Preview</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Campaign brief</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Save Campaign</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Campaigns</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Save Campaign Brief</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Campaign brief</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Summarize a Campaign</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Campaigns</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Get Channel Types</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User engagement data from DMOs</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Get Campaign Objectives</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User engagement data from DMOs</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Get Metrics</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User engagement data from DMOs</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Marketing | Get Low Performing Ads</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User engagement data from DMOs</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Media | Create Media Opportunity</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Opportunity, and Ad Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Media | Create Media Proposal </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Price Book, Sales Transaction Type, Opportunity, Quote, Ad Quote, and
              Product</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Media | Find Media Opportunity</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Opportunity, and Ad Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Media | Get Media Products</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Price Book, Product, Ad Target Segment Value, Ad Target Category, Ad Target
              Category Segment, and Category</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Media | Get Media Products Based on Targeting</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Price Book, Product, Ad Target Segment Value, Ad Target Category, Ad Target
              Category Segment, and Category</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Media | Media Opportunity Summary</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity, Ad Opportunity, Quote, Ad Quote, and Task</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Media | Request For Proposal Summary</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Contact, Opportunity, Content Document Link, Request For Proposal,
              Request For Proposal Summary</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Net Zero Cloud | Combine Snippets</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Document Clause</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Net Zero Cloud | Draft Disclosure Responses</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Searchable Reference Document, Document Clause, Content Document, and Content
              Version</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 "> Net Zero Cloud | Draft Snippet For Question</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Searchable Reference Document, Document Clause, Content Document, Content
              Version, Assessment Question, Assessment Question Version, Document Clause Set,
              Document Clause Set Assessment Question</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 "> Net Zero Cloud | Get Vehicle Asset Emission Source Data</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Vehicle Asset Emission Source</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Net Zero Cloud | Get Sustainability Stakeholder Data</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Sustainability Stakeholder</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Net Zero Cloud | Manage Sustainability Task Group</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Sustainability Task Group</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Net Zero Cloud | Get Sustainability Task Group Data</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Sustainability Task Group</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Net Zero Cloud | Create Sustainability Task Group</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Sustainability Task Group, Sustainability Task, and Task </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Personalization | Get Context</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Data graphs and all related objects</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Personalization | Get Recommendations</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User engagement data from the DMOs</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Personalization | Understand User Intent</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Program Based Business | Forecasts to Opportunities Filter Criteria</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Program Based Business | Forecast to Opportunity Execution</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity, Opportunity Line Item, Manufacturing Program, Forecast, Account,
              Pricebook2</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Program Based Business | OpportunityJsonBuilder</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity, Account, Pricebook2</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Program and Case Management | Create Referral</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Referral</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Program and Case Management | Get Participant Goal</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Contact, Goal Assignment</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Program and Case Management | Create Participant Benefits</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Contact, Benefit, Benefit Assignment, Benefit Disbursement, Program
              Enrollment</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Program and Case Management | Prepare Participant Notes</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Contact, Interactions, Interaction Summaries</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Program and Case Management| Prepare Participant Summary</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Application Form, Assessment, Benefit Assignment, Benefit
              Disbursement, Care Barrier, Care Plan, Goal Assignment, Interaction Summary,
              Interaction, Program Enrollment, Public Complaint, Publish Complaints, Record Alert,
              Referrals, Tasks</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Public Sector | Answer Questions from Document</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Uploaded policy documents. Up to 4 MB for text or HTML files, or 100 MB for PDF
              files</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Automatically Resolve Complaint</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Public Complaint</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Public Sector | Check For Regulatory Code Violation</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Policy documents</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Create Assessment for Public Complaint</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Assessment, Public Complaint </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Create Assessment Question Response</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Assessment, Assessment Question, Assessment Question Response</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Create Candidate Leads</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Account, Application Form, Lead, Party Profile, Recruitment Posting</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Public Sector | Create Regulatory Code Violation</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Create Regulatory Code Violation for Public Complaint</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Public Complaint, Regulatory Code, Regulatory Code Violation</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Public Sector | Create Regulatory Transaction Fee</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Regulatory Code Violation, Violation Enforcement Action, Visit</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Public Sector | Create Violation Enforcement Action</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Regulatory Code Violation, Visit</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Public Sector | Draft Visit Summary Email</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Regulatory Transaction Fee, Regulatory Transaction Fee Item, Regulatory Code
              Violation, Violation Enforcement Action, Visit, Visited Party</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Email Candidate Leads</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Lead, Recruitment Posting</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Email Complaint Participant</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Account, Complaint Participant, Contact, Email Template, Public Complaint</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Find Similar Complaints</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Public Complaint</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Find Similar Complaints Against Perpetrator</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Complaint Participant, Public Complaint </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Find Similar Unresolved Complaints</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Public Complaint</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Get Assessment Questions</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Assessment Question, Assessment Question Assignment, Assessment Question Set,
                Public Complaint</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Get Assessment Question Text and Response Values</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Assessment Question, Assessment Question Version</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Get Candidates and Create Leads</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Account, Lead, Party Profile, Person Examination, Recruitment Posting</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Get Candidates with Matched Skills</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Account, Person Competency, Person Examination</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Get Examination and Competency Details for Skills</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Competency, Examination</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Public Sector | Get Regulatory Code Violation Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Regulatory Code, Visit</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Get Relevant Application Forms</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Application Form, Application Form Relation, Recruitment Posting, Recruitment
                Requisition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Get Relevant Regulatory Codes</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Public Complaint, Regulatory Code</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Get Relevant Skill IDs</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Competency, Examination, Job Position Recruitment, Position Qualification,
                Requisition Job Position, Recruitment Posting</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Get Unprocessed Regulatory Codes</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Public Complaint, Regulatory Code, Regulatory Code Violations</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Public Sector | Get Violation Enforcement Actions</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Policy documents</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Public Sector | Preview Hiring Managers</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Application Form, Recruitment Requisition, Recruitment Posting, Recruitment
              Requisition Participant</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Public Sector | Send Visit Summary Email</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Visit, Visited Party</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Public Sector | Share Application Form with Hiring Manager</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Application Form, Recruitment Requisition, Recruitment Posting, Recruitment
              Requisition Participant</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Public Sector | Summarize Application Form</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Action Plan, Action Plan Item, Application Form, Application Form
              Evaluation, Assessment, Assessment Question Responses, Board Certification, Omni
              Assessment Task, Party Profile, Person Education, Person Competency, Person
              Employment, Person Examination, Vetting Evaluation</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">
              <p style="margin-bottom:0;">Public Sector | Summarize Public Complaint</p>
            </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <p style="margin-bottom:0;">Activity, Contact, Public Complaint, and documents uploaded when the complaint
                was filed</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Add Quote Line Item to Quote</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity, Price Book, Product, Product Selling Model, Quote, Quote Line
              Item</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Apply Discount To Quote Line Item</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Quote, Quote Line Item</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Create Amendment Quote</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Asset, Contract, Quote, Quote Line Item</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Create Initial Quote</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity, Price Book, Quote</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Create Renewal Quote</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Asset, Quote, Quote Line Item</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Explain Invoice Line</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Invoice Line, Billing Schedule Group, Billing Period Item, Usage Billing Period
              Item, Billing Milestone Plan Item</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Find Products</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product2, Pricebook2, PricebookEntry, ProductCategory,
              ProductCategoryProduct</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Generate Product Description</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product, Product Category Product, Product Classification Attribute</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Get Account Assets</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Asset, Asset Action, Asset Action Source</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Get Account Balance</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Invoices, Credit Memo, Debit Memo, Payments, Refunds</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Get Invoice Line Records</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Invoice, Invoice Line</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Get Latest Invoice and Document PDF</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Invoice, InvoiceDocument</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Get Next Due Payment</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Invoice</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Get Payment Plan Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Invoice, Payemnt Schedule, Payment Schedule Item</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Get Product Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product2, ProductSellingModel, Pricebook2, PricebookEntry, ProductAttribute,
              ProductAttributeCategory, ProductCategoryProduct, ProductComponentGroup,
              ProductRelatedComponent, ProductSellingModelOption, ProductQuantity,
              ProductSpecificationType, ProductSpecificationRecordType,
              ProductClassification</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Get Product Selling Model for Products</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product, Product Selling Model, Product Selling Model Option</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Get Rule-Based Product Recommendations</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Quote, QuoteLineItem, Product2, ProductRelationshipType, ProductAttribute,
              ProductAttributeCategory, ProductCategoryProduct, ProductSellingModel,
              ProductClassification</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Get Usage Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Transaction Usage Entitlement, Usage Entitlement Account, Usage Entitlement
              Bucket, Usage Entitlement Entity, Usage Resource</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Summarize Contract Document</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contract, Contract Document Version, Content Document</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Update Quote Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Quote</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Update Quote Line Item Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Quote, Quote Line Item</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Query Contract Document</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contract, Contract Document Version, Content Document</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Revenue | Query Quote Line Items</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product, Quote, Quote Line Item</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Add Record to Cadence</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Lead, Contact, Account, ActionCadence, ActionCadenceTracker, and
              ActionCadenceStepTracker </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Create a Label</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Task, Flow Orchestration, Work Item, Contact, Account, Opportunity, Lead, Case,
              Campaign, Email Template, Action Cadence, Call Template, and Custom Object </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Create a To-Do</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Contact, Lead </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Create Close Plan</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <ul>
                <li>Opportunity: data, contact data, products, email, and email insights.</li>

                <li>Activity 360: emails, meetings, and insights data.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Explore Conversation</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Video Call, Voice Call</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Find Contact Interactions</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact, Opportunity, Opportunity Contact Role</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Find Past Collaborators</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact, User</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Find Similar Opportunities</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any searchable standard objects supported by the User Interface API and any
              searchable custom objects. Specific data usage depends on the records the user wants
              to find.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Get Account and Account Plan</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Account Plan</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Get Activity Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Call, Email, Event, Task</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Get Activities Timeline</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Call, Email, Event, Task</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Get Conversation Intelligence</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <ul>
                <li>Inside of Deal Analysis: Video Call, Voice Call</li>

                <li>Outside of Deal Analysis: Video Call, Voice Call, and any objects that can be
                  related to Video Call or Voice Call</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Get Conversation Transcript</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Video Call, Voice Call</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Get Forecast Guidance</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Forecasting Item, Forecasting Quota, Opportunity, Tasks, Default Period</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Get Product Pricing</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity, PriceBook, and Product </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Get Related Emails</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <ul>
                <li>Inside of Deal Analysis: Opportunity, Email Message</li>

                <li>Outside of Deal Analysis: Email Message, and any objects that can be related
                  to Email Message</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Get Related Notes</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">
              <ul>
                <li>Inside of Deal Analysis: Opportunity, Content Note</li>

                <li>Outside of Deal Analysis: Content Note, and any objects that can be related to
                  Content Note</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Identify Contact Role</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact, Account, Opportunity, and Opportunity Contact Role </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Identify Key Contacts</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact, Account, Opportunity, and Opportunity Contact Role </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Label a Record</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Task, Flow Orchestration, Work Item, Contact, Account, Opportunity, Lead, Case,
              Campaign, Email Template, Action Cadence, Call Template, and Custom Object </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Log a Call</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact, Lead, and Task </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Prioritize Opportunities</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity</td>

          </tr>

          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Review My Day</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User, Opportunity, Lead, Event, Task, and ForecastingQuota</td>

          </tr>

          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Search Conversations</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity, Video Call, Voice Call</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Suggest Next Step for Opportunity</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity, Video Call, Voice Call, Notes, Email Message</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Suggest Stage for Opportunity</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity, Video Call, Voice Call, Notes, Email Message</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Update AI-Generated Action Item</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">AiGenActionItem, Account, Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Coach | Give Feedback on Needs Analysis Stage</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Coach | Give Feedback on Negotiation and Review Stage</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Coach | Give Feedback on Proposal Stage</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | Coach | Give Feedback on Qualification Stage</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | SDR | Draft Generic Reply Email</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Lead, Email Message</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | SDR | Draft Initial Outreach Email</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Lead</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | SDR | Draft Nudge Email</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Lead</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | SDR | Send Meeting Request</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Lead, Contact, Email Message</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | SDR | Draft Meeting Request Email</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Lead, Contact, Email Message</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | SDR | Schedule Email</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Lead, Contact, Email Message, Action Cadence Step Tracker</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales | SDR | Opt-Out Lead</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Lead, Contact, Action Cadence Step Tracker</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales Agreement | Create Visit</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales Agreement | Get Attribute Details</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Attribute Definition, Attribute PicklistValue</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales Agreement | Perform Bulk Update for Sales Agreement Metrics</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Sales Agreement, Sales Agreement Product, Sales Agreement Product
              Schedule</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Sales Agreement | Summarize Sales Agreement Performance</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Attribute Definition, Attribute PicklistValue</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Security | Classify Security Risk</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Security Center and Event Monitoring data and related objects</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Security | Get Security Alerts</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Security Center and Event Monitoring data and related objects</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Security | Get Security Metric Data</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Security Center and Event Monitoring data and related objects</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Add a Case Comment</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Case and CaseComment</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Cancel Order</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Check Rep Availability for Routing</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">UserPresenceStatus, Group, GroupMember, Skill, ServiceResourceSkill,
              MessagingSession</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Create Case</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Case</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Draft Case Response</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any searchable standard objects supported by the User Interface API and any
              searchable custom objects. Specific data usage depends on the record the user wants
              information about.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Enhance Product Description </td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Finalize New Delivery Time</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Finalize Reservation</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Find Similar Interactions</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any searchable standard objects supported by the User Interface API and any
              searchable custom objects. Specific data usage depends on the record the user wants
              information about.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Get All Cases for Contact</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Case</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Get Case by Case Number</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Case</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Get Delivery Time Slots</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Get Order by Order Number</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Get Orders by Contact</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Get Reservation Time Slots</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Identify Customer by Email</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Contact</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Raise Flag for Supervisor</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">AgentWork, User</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Reset Password</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Summarize Engagement</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Any User Interface API-supported standard or custom objects. Specific data
              usage depends on the fields and values the user wants to extract from the
              input.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Summarize Product Reviews</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Product</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Update Customer Contact</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Service | Update Omni-Channel User Configuration</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Group (for queue assignments), GroupMember (for queue assignments),
              OmniSupervisorConfig, OmniSupervisorConfigGroup, OmniSupervisorConfigProfile,
              OmniSupervisorConfigQueue, OmniSupervisorConfigSkill, OmniSupervisorConfigUser,
              ServiceResourceSkill (for skill assignments), Skill (for skill assignments),
              ServiceResource, UserPresenceStatus</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Setup with Agentforce</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User, any searchable standard objects supported by the User Interface API, any
              searchable custom objects, and Setup metadata. Specific data usage depends on the
              records the user wants to find.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Setup: Agent for Setup | Create External Client App</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">External Client App</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Setup: Agent for Setup | Get and Explain Object Permissions of User</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User and any searchable standard objects supported by the User Interface API
              and any searchable custom objects. Specific data usage depends on the records the
              user wants to find.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Setup: Agent for Setup | Get and Explain User Permissions of User</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">User and any searchable standard objects supported by the User Interface API
              and any searchable custom objects. Specific data usage depends on the records the
              user wants to find.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Setup: Agent for Setup | Identify User Permissions by Name</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Setup: Agent for Setup | Migrate Connected App</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Connected App, Connected App OAuth Settings, Connected App OAuth
              Policies</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Setup: Agent for Setup | Summarize OAuth in a Connected App</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Connected App, Connected App OAuth Settings, Connected App OAuth
              Policies</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Slack | Archive a Slack Channel</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Slack Channel ID</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Slack | Create a Salesforce Channel in Slack</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Slack Channel ID, Salesforce Record ID</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Slack | Create a Slack Canvas</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Slack | Create a Slack Channel</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Slack | Create an Account Executive Brief</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account Name, Account Description, Account Opportunities, Record
              Snapshot</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Slack | List Slack Workspaces</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Slack Workspace List</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Slack | Look Up a Salesforce Channel in Slack</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Salesforce Channel, Salesforce Record ID</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Slack | Look Up a Slack User</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Slack User ID</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Slack | Search Slack</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Slack Message, File details (based on user permission)</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Slack | Send a Slack Direct Message</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Slack User ID</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Slack | Send a Slack Message to a Channel</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Slack Channel ID</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Slack | Share a Slack Canvas</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Slack User ID or Slack Channel ID</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Slack | Summarize a Channel</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Slack Message, File details (based on user permission) for a particular
              channel</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Slack | Start a Conversation with an Agent in Slack</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Slack User ID</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Slack | Update a Slack Canvas</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Slack Canvas</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Volunteer Management | Find Unfilled Shifts</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Job Position Shifts</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Volunteer Management | Match Volunteers to Shifts</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">Account, Competency, Job Position Qualification, Location, Operating Hours,
              Person Competency, Person Location Availability, Position, Position Qualification,
              Time Slot, Volunteer Initiative, Job Position, Job Position Shift, Job Position
              Assignment</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Omnistudio | Diagnose Components (Pilot)</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e101 ">Omnistudio | Get Org Objects</td>

            <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e104 ">N/A</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Einstein and Data Usage](https://help.salesforce.com/s/articleView?id=xcloud.admin_einstein_features_data_usage.htm&type=5&language=en_US)
- [_User Interface API Developer Guide:_ All Supported Objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm)