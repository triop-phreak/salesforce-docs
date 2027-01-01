---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8227b865a04efbb6603690e3f3506289432e8f45c85f41e7f0fc9b01b492087a
title: Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/manage_vaccine_communications_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.manage_vaccine_communications_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e25da0f9a76a965a11147ae622a7ccb7822386f87146365a0b39545d36df848d
description: Use these configurations to manage vaccine communications with Marketing Cloud Engagement.
products:
  - Cross Cloud
release: "264"
---
# Configurations

Use these configurations to manage vaccine communications with Marketing Cloud Engagement.

## Account Setup

- Spend 4–6 weeks creating the business unit and email authentication such as SAP, SPF, DKIM, and SSL for the best deliverability. Set up the sender authentication package (SAP) to include sender policy framework (SPF), DKIM, private domains, image URLs, SSL security, and so on. This time period includes limited sending (<=100 K) for IP address warming unless you’re using an existing SAP subdomain and warmed IP address.
- Spend 1 day setting up the administration user for cross-cloud integration in Marketing Cloud Connect. Set up design users for email creative tools.

## Integration

Spend 1–2 days setting up Marketing Cloud Connect to integrate your Engagement app with the Sales and Service Cloud organization. This setup allows Journey Builder to listen to changes in CRM objects and send messages. Synchronize the sales and service Health Cloud raw object data to bulk campaigns in Engagement.

## Data Model

Spend 1–2 days configuring data extensions and tables for Journey Builder entry sources.

## Journeys

- Spend 1–2 days creating Journey Builder entry sources in Engagement. Listen to Sales Cloud and Service Cloud object changes and trigger the injection into a journey.
- Spend 2–3 days configuring journeys. Configure journeys to use the entry source and create associated email activity and creative aspects.

## Quality Assurance

Spend 2–3 days testing. Activate the journey. Validate changes to Sales Cloud and Service Cloud objects that place contacts and patients on the appropriate journey in Engagement.

## Go-Live and Validation

To track engagement, validate that you’re properly capturing tracking details like opens and clicks. Optionally, you can continually update key milestone data back to Sales Cloud and Service Cloud objects.

## Related Content

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:7.6923076923076925%">
          <col style="width:92.3076923076923%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:40px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/resources-global/_corporate/images/back_icon.png" alt="Icon of an arrow that points left."></span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Review earlier steps in this solution.</p>
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.manage_vaccine_communications_workflow.htm&amp;release=264.0.0&amp;type=5" title="Learn how data flows through the configurations when you manage vaccine communications with Marketing Cloud Engagement.">Workflow</a></li>
                <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.manage_vaccine_communications_design_considerations.htm&amp;release=264.0.0&amp;type=5" title="Keep these design considerations in mind when you manage vaccine communications with Marketing Cloud Engagement.">Design Considerations</a></li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Manage Customer Journeys](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_types.htm&type=5&language=en_US)
- [Multi-Step Journeys](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_multistep_journeys.htm&type=5&language=en_US)
- [Transactional Send Journeys](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_transactional_send_journeys.htm&type=5&language=en_US)
- [Entry Sources](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_entry_sources.htm&type=5&language=en_US)
- [The Salesforce Data Event](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_salesforce_data_event.htm&type=5&language=en_US)
- [Marketing Cloud Connect](https://help.salesforce.com/s/articleView?id=mktg.mc_co_marketing_cloud_connect.htm&type=5&language=en_US)
- [Marketing Cloud Connect Frequently Asked Questions](https://help.salesforce.com/s/articleView?id=mktg.mc_co_faq.htm&type=5&language=en_US)
- [Synchronized Data Sources in Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_data_integration_for_your_account_with_synchronized_data_sources.htm&type=5&language=en_US)
- [Create Synchronized Data Sources in Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_creating_and_interacting_with_synchronized_data_sources.htm&type=5&language=en_US)
- [Synchronized Object Relationship Priority](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_synch_object_relationship_priority.htm&type=5&language=en_US)
- [Synchronized Data Extensions: Limit of 250 Fields](https://help.salesforce.com/s/articleView?id=release-notes.rn_marketing_engagement_archive.htm&type=5&language=en_US)
- [Intro to Marketing Cloud Engagement APIs](https://developer.salesforce.com/docs/atlas.en-us.noversion.mc-apis.meta/mc-apis/index-api.htm)