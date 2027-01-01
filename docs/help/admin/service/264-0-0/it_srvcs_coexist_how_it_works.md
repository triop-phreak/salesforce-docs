---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ef69a3770a2fdca1e5eb5623af19c71ec3591ce5688368672c9b234eb91b725
title: How Coexist with ServiceNow Works in IT Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_coexist_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37333f246d94b9254a59b92b6249d9c9663616755e72077e436b5e9a6e91934b
description: Coexist with ServiceNow connects the ServiceNow IT Assistance Agent to ServiceNow records, knowledge, and services. Employees use the agent in Slack or Microsoft Teams.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# How Coexist with ServiceNow Works in IT Service

Coexist with ServiceNow connects the ServiceNow IT Assistance Agent to ServiceNow records, knowledge, and services. Employees use the agent in Slack or Microsoft Teams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## ServiceNow Connections and Employee Access

ServiceNow remains the system of record for IT incidents, service requests, approvals, service catalog items, and knowledge. The ServiceNow IT Assistance Agent gives employees conversational access to ServiceNow records and services from supported channels, including Slack or Microsoft Teams.

The agent uses a connection between Salesforce and ServiceNow to retrieve or update ServiceNow records. For conversational requests, each employee authorizes a per-user ServiceNow connection. ServiceNow permissions determine which records the employee can access and which changes they can make. Coexist with ServiceNow matches Salesforce and ServiceNow users by email address when it identifies requesters, incident callers, and approvers.

## ServiceNow IT Support Workflow

Employees start a conversation with an IT question, a service request, an issue to report, or an approval to review. For IT questions and troubleshooting, the agent uses ServiceNow knowledge articles to provide relevant help. Data 360 brings ServiceNow knowledge and service catalog data into Salesforce. Agentforce searches this data to find relevant knowledge articles and catalog items during a conversation. ServiceNow remains the source of these records.

Employees can continue from knowledge help to a service request or ask for a catalog item directly. Catalog requests can be fulfilled in Salesforce or ServiceNow. The agent first checks for a matching Salesforce catalog item that the admin has installed and made available. If no matching Salesforce item is available, the agent searches the ServiceNow catalog. Employees provide the required details to submit a request for the selected item.

For some ServiceNow catalog items, the agent provides a link so that the employee can complete the request in ServiceNow.

Some Salesforce catalog items also require the employee to follow a link to a flow to complete the request.

For ServiceNow requests that require approval, approvers can receive proactive notifications when approvals are assigned to them. Through the agent, an approver reviews the request and related requested items, then approves or rejects the request. The decision is recorded in ServiceNow.

Employees can return to the agent to check the status of their ServiceNow requests and the requested items within them. When proactive notifications are configured, employees also receive requested-item updates in Slack or Microsoft Teams.

Employees can also report an IT issue and ask the agent to create an incident in ServiceNow. They can check its status and add information as work progresses. Proactive notifications can alert the incident caller to new comments or status changes.

For setup requirements and steps, see [Set Up ServiceNow Data Kits for Coexist](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_servicenow_data_kits.htm&release=264.0.0&type=5 "Deploy the ServiceNow data kits to Data 360 so that the agent can search ServiceNow catalog items and knowledge articles.") and [Set Up Proactive Notifications for Coexist](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_proactive_notifications.htm&release=264.0.0&type=5 "Configure Salesforce and ServiceNow to notify employees in Slack or Microsoft Teams when ServiceNow records change.").

## Example: Request a Replacement Laptop

An employee asks the ServiceNow IT Assistance Agent in Slack for a replacement laptop. The agent searches for knowledge first and presents any relevant help. If it finds no relevant knowledge articles, it checks the Salesforce catalog. If no matching Salesforce catalog item is available, the agent searches the ServiceNow catalog. The employee provides the details required to submit the ServiceNow request. If the request requires approval, the manager reviews and acts on the approval through the agent. ServiceNow manages approval and fulfillment, and, when proactive notifications are configured, the employee receives request updates in Slack.