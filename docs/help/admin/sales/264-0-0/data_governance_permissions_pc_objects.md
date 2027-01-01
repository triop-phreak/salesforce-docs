---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b295c3dfb2cb2d584174496e9e1152c3c3c6fec903b33dbf040afc6b8c46fc8f
title: Enable Data Governance Permissions for Prospecting Center Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/data_governance_permissions_pc_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.data_governance_permissions_pc_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dba014b57c49e6cb1c922d7babef67b70746714eabb4edd49e7527560b982d9
description: To use Data 360 Data Governance features for Prospecting Center, you need to grant access to the impacted objects according to an access policy.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enable Data Governance Permissions for Prospecting Center Objects

To use Data 360 Data Governance features for Prospecting Center, you need to grant access to the impacted objects according to an access policy.

### Required Editions

You can select from either attribute-based access control (ABAC) or role-based access control (RBAC). This allows you to have more granular control over your users access to data. Follow instructions in [Grant Access to Data Cloud Objects](http://sfdc.co/dc-objects) to assign these objects to an available policy.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong>, <strong>Unlimited</strong> Editions, <strong>Agentforce 1 Edition</strong>, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Prospecting Center is scheduled for retirement in all Salesforce orgs as of April, 2026. For existing customers, Prospecting Center remains available till April 2027.

## Associated Data 360 Objects

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72081e95">Object TYpe</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72081e98">Name</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object TYpe" class="slds-cell-wrap" rowspan="19" style="vertical-align:top;" headers="d72081e95 ">Data Lake Objects (DLOs)</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Account</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Contact</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">EmailMessage</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">EmailMessageRelation</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Event</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">EventRelation</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Lead</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">OpportunityContactRole</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">User</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">VideoCall</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">VideoCallParticipant</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">VideoCallRecording</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">VoiceCall</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">EmailMessageTopic</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">EventParticipant</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">EventTopic</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">VoiceCallParticipant</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">VoiceCallTopic</td>

          </tr>
          <tr class="">
            <td data-label="Object TYpe" class="slds-cell-wrap" rowspan="17" style="vertical-align:top;" headers="d72081e95 ">Data Model Objects (DMOs)</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Account</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Account Contact</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Activity</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Acivity Participant</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Activity Topic</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Contact Point Address</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Contact Point Email</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Contact Point Phone</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Email Message</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Identity Match</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Individual</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Lead</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Opportunity Contact</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Party</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">User</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Voice Call</td>

          </tr>
          <tr class="">
            <td data-label="Object TYpe" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d72081e95 ">Calculated Insights (CIOs)</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Account Engagement Score</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Account Fit Score</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Account Score</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Contact Engagement Score</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Individual Engagement Score</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Lead Engagement Score</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Account Engmt Score</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Account Fit Score</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Account Score</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Contact Engmt Score</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Indv Engmt Score</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72081e98 ">Lead Engmt Score</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Data 360 governance features are enabled by default for new orgs. Review [Data Governance Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_before_you_begin_data_gov.htm&type=5&language=en_US) to learn about data spaces, permission sets, and access policies.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Data 360 governance features are enabled by default for new orgs, but you must create policies to grant data access. Create an Allow All policy if granularcontrol isn't needed.

For more details, see[Data Governance in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_gov_capabilities.htm&language=en_US).