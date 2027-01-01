---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0696ca6d02beeccfc91d5feb929847b1fd281c7ae00428c83829e61651e57f6
title: Set Up Proactive Customer Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_pco_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_pco_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5364d1bf699f098897456fb35111875bbb7a9ad76c1d96ebbe1f3023058cd748
description: Set up Proactive Customer Operations so customer service and IT teams can work service disruptions together. Turn on the feature and set up AI-based incident recommendations with the Service Assistant, then add the components that customer service reps and IT service reps use on the case and incident pages.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up Proactive Customer Operations

Set up Proactive Customer Operations so customer service and IT teams can work service disruptions together. Turn on the feature and set up AI-based incident recommendations with the Service Assistant, then add the components that customer service reps and IT service reps use on the case and incident pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Unlimited</strong> Editions with Service Cloud and IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d107415e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107415e71 ">To set up Proactive Customer Operations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107415e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you turn on Proactive Customer Operations, complete the [Prerequisites for Proactive Customer Operations](https://help.salesforce.com/s/articleView?id=service.it_srvcs_pco_prerequisites.htm&release=264.0.0&type=5 "Before you turn on Proactive Customer Operations in Salesforce Go, set up Incident Management for IT Services. Set up your Configuration Management Database (CMDB), Data Cloud, Agentforce, and Broadcast Communications only for the capabilities that use them."). Set up your Configuration Management Database (CMDB), Data Cloud, Agentforce, and Broadcast Communications only for the capabilities that use them.

1. From the Salesforce Go page, on the Features tab, search for Proactive Customer Operations.
2. On Proactive Customer Operations, click **Set Up**.
3. Turn on **Proactive Customer Operations**.
4. In the **Set Up the Basics** section, under **Set Up Notification for Incident Updates**, set up how impacted customers are notified.
    1. For **Configure Preferred Notification Channels**, click **Go to Feature Page**.
        
        Choose the notification channels you want to use to alert impacted customers and case owners. For impacted customers, email is the only channel supported. For case owners, you can configure both email and in-app communication in the Salesforce Console app. See [Set Up Broadcast Communications](https://help.salesforce.com/s/articleView?id=service.it_srvcs_broadcast_comms_setup.htm&release=264.0.0&type=5 "Turn on Broadcast Communications from a guided setup, choose the channels your team can broadcast on, and enable broadcasts for incidents and change requests.") for setup steps.
    2. To notify all contacts related to the account, turn on **Notify All Account Contacts**.
        
        When this setting is on, Salesforce sends notifications to all contacts related to the account instead of sending them to only associated contacts.
5. To map incident fields to case fields, click **Go to Setup** next to **Map Case Fields to Incidents**.
    
    Field mapping prefills the incident creation form with values from the case. For the steps, see [Configure Field Mappings for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_field_mapping.htm&release=264.0.0&type=5 "Control how fields are populated and displayed when you create related IT service records.").