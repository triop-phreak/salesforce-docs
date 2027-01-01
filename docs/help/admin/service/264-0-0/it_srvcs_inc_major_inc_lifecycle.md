---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b67ae41d9613b3f84fc690ac656ede51e43f52bc9ada9c53097cf9f07d262f3d
title: Major Incident Lifecycle for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_inc_major_inc_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_major_inc_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e4d28ebe03fac305fbf7999055f146a627d21e5650299c54b0c10d6acb156b3
description: Learn how a major incident progresses through key stages and how it can be demoted when the impact is reduced.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Major Incident Lifecycle for IT Services

Learn how a major incident progresses through key stages and how it can be demoted when the impact is reduced.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

A major incident typically progresses through these review states:

- Proposed: The fulfiller submits the incident for consideration as a major incident. This state is also called a major incident candidate.
- Approved: The major incident manager reviews and accepts the incident as a major incident.
- Rejected: The major incident manager rejects the incident. If there’s a business need, fulfillers can propose it again as a major incident.
- Demoted: The major incident manager demotes the incident back to a standard incident when it no longer requires major incident handling.

When an incident is first created, the Is Major Incident and Major Incident Comment fields are empty. If an incident fulfiller identifies an incident that critically affects business operations, they can propose it as a major incident.

After the fulfiller proposes the incident, the major incident status changes to Proposed. The major incident manager reviews the justification and either approves or rejects the proposal.

- If approved, the system updates status to Approved, sets the Is Major Incident value to Yes, and manages the incident through the major incident process. If the impact is reduced later, the major incident can be demoted back to a standard incident.
- If rejected, the system updates the status to Rejected, and the incident continues through the regular workflow.
- If demoted, the system updates the incident so it's no longer treated as a major incident.

Use the Major Incident Status Comments field to document key details, such as the decision rationale, investigation updates, or resolution notes. This maintains transparency across teams and provides a chronological record of actions taken.

After handling and verifying the issue, the major incident manager closes the incident.

If your admin sets up notifications, predefined notifications keep stakeholders such as employees and internal teams informed about major incidents. Notifications show progress through these stages. See [Notifications for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_notifications.htm&release=264.0.0&type=5 "Keep IT teams and employees informed with timely notifications across their preferred communication channels. Admins define message content, timing, recipients, and delivery channels for standard and custom objects, including their related records.").

## Major Incident Timeline

The Major Incident Timeline provides a chronological record of a major incident's lifecycle stages, including when the incident is proposed, approved, rejected, or demoted.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85527e142">Date and Time </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85527e145">Action</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85527e148">Major Incident Status</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Date and Time" class="slds-cell-wrap" style="vertical-align:top;" headers="d85527e142 ">September 15, 2025, 9:00 AM</td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d85527e145 ">Julian, an IT fulfiller, identifies a network outage affecting payment systems
                  and proposes incident INC0005678 as a major incident.</td>

                <td data-label="Major Incident Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d85527e148 ">Proposed</td>

              </tr>
              <tr class="">
                <td data-label="Date and Time" class="slds-cell-wrap" style="vertical-align:top;" headers="d85527e142 ">September 15, 2025, 10:00 AM</td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d85527e145 ">
                  <p style="margin-bottom:0;">Sarah, the major incident manager, reviews the proposal and notes that further
                    investigation is required to confirm the impact.</p>
                </td>

                <td data-label="Major Incident Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d85527e148 ">Rejected</td>

              </tr>
              <tr class="">
                <td data-label="Date and Time" class="slds-cell-wrap" style="vertical-align:top;" headers="d85527e142 ">September 15, 2025, 3:00 PM</td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d85527e145 ">After continued monitoring confirms that the outage extends to additional
                  system, Julian resubmits the incident. Sarah approves the proposal, and the incident
                  is managed through the major incident process.</td>

                <td data-label="Major Incident Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d85527e148 ">Approved</td>

              </tr>
              <tr class="">
                <td data-label="Date and Time" class="slds-cell-wrap" style="vertical-align:top;" headers="d85527e142 ">September 15, 2025, 6:00 PM</td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d85527e145 ">After the impact is reduced, Sarah demotes the incident to a standard
                  incident.</td>

                <td data-label="Major Incident Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d85527e148 ">Demoted</td>

              </tr>
            </tbody>
          </table>