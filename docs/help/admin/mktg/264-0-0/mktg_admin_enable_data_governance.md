---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ab88c77e2f8ae82c1c7ec56db7373e2c8d764689709c08daa6f0b2ea96d94e2
title: Enable Data Governance Permissions for Objects in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_enable_data_governance.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_enable_data_governance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab8261ec365681b611c7dcf59dd5966ca4374da041e417531c06014819f6019b
description: To use Data 360 Data Governance features for Marketing Cloud Next, you need to grant access to the impacted objects according to an access policy.
products:
  - Marketing
release: "264"
---
# Enable Data Governance Permissions for Objects in Marketing Cloud Next

To use Data 360 Data Governance features for Marketing Cloud Next, you need to grant access to the impacted objects according to an access policy.

You can use attribute-based access control (ABAC) or role-based access control (RBAC), giving you more granular control over your users' access to data. To assign these objects to an available policy, [grant access to Data 360 objects](http://sfdc.co/dc-objects)

## Associated Data 360 Objects

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21804e67">Object TYpe</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21804e70">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21804e73">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object TYpe" class="slds-cell-wrap" rowspan="36" style="vertical-align:top;" headers="d21804e67 ">Data Lake Objects (DLOs)</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Account</td>

            <td data-label="Additional Information" class="slds-cell-wrap" rowspan="36" style="vertical-align:top;" headers="d21804e73 ">Some DLOs are appended with the org ID or other identifying information. </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">BulkMessage </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Campaign</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">CampaignMember</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">CommSubscription </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 "> CommSubscriptionChannelType</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">ConsentAuditTrail-ConsentAuditTrail</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">ConsentAuditTrailV2-ConsentAuditTrail</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Contact</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">EngagementChannelType</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Flow Runs-FlowElementRun</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Flow Runs-FlowRun</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Flow Runs-IdentityMatch</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Flow_Run_Ingestion-FlowElementRun</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Flow_Run_Ingestion-FlowRun</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Flow_Run_Ingestion- IdentityMatch</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">FlowRecord</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">FlowRecordElement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">FlowRecordVersion</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">FlowRecordVersionOccurrence</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Lead</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">ListEmail </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">ManagedContent</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">ManagedContentPublishedUrl</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">MarketSegment</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">MessagingChannel </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">MessagingChannelUsage</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">MessagingConsent-MessagingConsent</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">MessagingConsentV2-MessagingConsent</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">MessagingEventsEmail-EmailEngagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">MessagingEventsEmailV2-EmailEngagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">MessagingEventsSmsV2-SmsEngagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">MessagingEventsWhatsAppV2-WhatsappEngage Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">OpportunityContactRole</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Prospect User</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">WebEngagementEventsV2-DeviceToIndividual </td>

          </tr>
          <tr class="">
            <td data-label="Object TYpe" class="slds-cell-wrap" rowspan="34" style="vertical-align:top;" headers="d21804e67 ">Data Model Objects (DMOs)</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Account</td>

            <td data-label="Additional Information" class="slds-cell-wrap" rowspan="34" style="vertical-align:top;" headers="d21804e73 ">Each DMO name is appended with the name of the data space. For example,
              if your data space is called “Marketing,” the Account DMO displays the name as
              “Marketing_Account.”</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Account Contact</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Bulk Email Message</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Bulk Message</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Campaign</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 "> Campaign Member </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Communication Subscription</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Communication Subscription Channel Type</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Communication Subscription Consent</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Contact Point Address</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Contact Point Email </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Contact Point Phone</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Digital Content</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Email Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Engagement Channel</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Engagement Channel Type</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Engagement Channel Usage</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Flow</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Flow Element</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Flow Element Run</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Flow Run</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Flow Version</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Flow Version Occurrence</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Identity Match </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Individual</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Lead</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Market Segment</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Message Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Opportunity Contact </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Party</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Prospect</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">User</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Website Publication</td>

          </tr>
          <tr class="">
            <td data-label="Object TYpe" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d21804e67 ">Calculated Insights (CIOs)</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Marketing Engagement Score</td>

            <td data-label="Additional Information" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d21804e73 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Marketing Fit Score</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21804e70 ">Overall Marketing Score</td>

          </tr>
        </tbody>
      </table>

If you have more than one data space, grant access to objects in each data space. Object names in non-default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.