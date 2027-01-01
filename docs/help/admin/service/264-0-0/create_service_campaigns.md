---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e2581002101af7f5b2520799a490637bdc4042fe619e26e64a451990c08451b
title: Create Service Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/create_service_campaigns.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.create_service_campaigns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 169159b25f10a83ef3a488fbf9e4bdc8fb7cfee7c047a4f8289bc23f69814c53
description: Define the high-level goals, timelines, and resources for a proactive outreach initiative to organize your service efforts. Service campaigns are created through Proactive Service Scenarios or by using an invocable action within a Flow.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Create Service Campaigns

Define the high-level goals, timelines, and resources for a proactive outreach initiative to organize your service efforts. Service campaigns are created through Proactive Service Scenarios or by using an invocable action within a Flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">LWR</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">Aura</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26258e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26258e69 ">To create a service campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26258e69 ">Service Campaign permission set</td>

          </tr>
        </tbody>
      </table>

Make sure that you've completed the [Install and Enable Proactive Service Intelligence](https://help.salesforce.com/s/articleView?id=service.install_and_enable_proactive_service_intelligence.htm&release=264.0.0&type=5 "Activate the core Proactive Service application to enable the centralized setup interface and the analytical dashboards used to monitor campaign performance.").

Service campaigns group related detection rules and customer interactions for specific goals like firmware updates or high latency troubleshooting. Admins generate these campaigns by configuring a proactive service scenario to create campaigns based on events or by using the Create Service Campaign invocable action within a Flow.

When you configure a scenario, select specific attributes from the Event DMO and Segment DMO to ensure correct record association. The system stores the chosen Event DMO attribute in the ExternalFieldValue on the ServiceCampaign record, which agent actions use to identify the record. The Segment DMO attribute name and value are stored in the ServiceCampaignMemberItem record.![Service Console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/proactive_service/pro_service_configuartin.png)

1. From the App Launcher, find and select **Service Console**.
2. Select the navigation menu and then select **Proactive Service Scenarios**.
3. Select an existing scenario or create a new one.
4. Navigate to the Campaigns section within the scenario page.
5. Enter a descriptive name in the Campaign Name field.
6. Choose the Status for the campaign, such as Planned or Active.
7. Define the Start Date and End Date for the outreach initiative.
8. Enter the Description to provide context for agents and stakeholders.
9. Save your work.