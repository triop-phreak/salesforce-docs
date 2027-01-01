---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e52dc0a566882379f3ad3637d919e59a5254ab1bb7cf855d27772caab842157f
title: How Service Management Records Work Together in IT Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_how_srvmgmt_work_together.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_how_srvmgmt_work_together.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2b307ff673bd87d936446b8d4cca3560b74e7d4870d8b719194f013e3b52c22
description: IT Service management records are interconnected and work together for service stability and efficiency. While incidents and service requests capture employees needs, problems, change requests, and releases help IT teams implement long-term fixes and planned updates.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# How Service Management Records Work Together in IT Service

IT Service management records are interconnected and work together for service stability and efficiency. While incidents and service requests capture employees needs, problems, change requests, and releases help IT teams implement long-term fixes and planned updates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## The Journey from Disruption to Resolution

The IT service management process is a continuous loop that begins with an incident and can lead to a formal release.

This table summarizes how each record is used in IT services and what it helps IT teams achieve.

  
| RECORD TYPE | USAGE | GOAL |
| --- | --- | --- |
| Incident | Unplanned disruption | Restore service quickly |
| Service Request | Standard request or preapproved change request | Fulfill efficiently through defined steps |
| Problem | Recurring or complex issues | Identify root cause and prevent recurrence |
| Change Request | Controlled modification | Implement a long-term fix safely |
| Release | Deploy approved change request | Coordinate rollout with minimal impact |

Service requests track standard requests and preapproved change requests. If a request is logged as an incident, IT teams can create a service request from the incident to complete fulfillment efficiently. For more information, see [Create Service Requests from Incidents](https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_manage_inc.htm&type=5#srfrominc&language=en_US).

This interconnected workflow leads a reported incident to a long-term, proactive solution. It moves the IT team from a reactive, firefighting mode to a strategic approach that improves service quality and operational performance over time.

With service maps that show affected and impacted configuration items for an issue in a visual and interactive graph, and AI actions that help IT fulfillers react to the smallest of updates during the entire IT service lifecycle, the records in IT Service help IT teams work cohesively towards faster and effective resolution.

Across these records, IT teams and employees communicate through ticket comments, a dedicated thread of deliberate human updates that stays separate from system-generated feed activity. For more information, see [Add Ticket Comments to an Incident](https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_manage_inc.htm&type=5#ticket_comments&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

  
| Record | Purpose | Example |
| --- | --- | --- |
| Incident | The issue is an unplanned disruption and the goal of the IT team is to restore service quickly. | An employee reports that their company laptop suddenly lost Wi-Fi connectivity. The IT team creates a high-priority incident to immediately troubleshoot the issue and get the user back online. |
| Problem | The issue is recurring and needs root cause analysis to prevent repeat incidents. | The IT team notices that multiple employees have been reporting Wi-Fi connectivity issues in the same building. They create a problem record to investigate if there's a hardware fault with a specific network router that is causing the recurring incidents. |
| Change Request | The issue requires a controlled update to the IT environment that must be reviewed and approved. | The problem investigation reveals a faulty router. A change request is created to schedule the replacement of the router during a maintenance window. The request is sent for approval to ensure all stakeholders are aligned. |
| Release | The issue involves deploying an approved change into the live environment and validating rollout. | After the change request for the new router is approved, it is tied to a release record. The release team uses this record to track the deployment of the new hardware and verify that the fix is successfully implemented for all affected employees. |
| Service Request | The issue is a standard request for something new and follows a defined fulfillment process. | An employee requests VPN access for a new project. The IT team creates a service request to track the request and complete the standard fulfillment steps. |