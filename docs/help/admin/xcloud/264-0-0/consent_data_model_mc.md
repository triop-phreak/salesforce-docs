---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 370c2871645a941a4cd231c5b37efb32e4796a072226fc02a19de6d9cf226efa
title: Respect Consent Preferences in Marketing Cloud Engagement with the Consent Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/consent_data_model_mc.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.consent_data_model_mc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd574f3287ab071d320db6aa4deeb58a51bd98cef9299b5a241f0cbdfaf21d4f
description: Understand the Salesforce Consent Data Model, its components, and purpose. Then use that data model to manage and respect consent preferences in Marketing Cloud Engagement.
products:
  - Marketing Cloud Account Engagement
  - Cross Cloud
release: "264"
---
# Respect Consent Preferences in Marketing Cloud Engagement with the Consent Data Model

Understand the Salesforce Consent Data Model, its components, and purpose. Then use that data model to manage and respect consent preferences in Marketing Cloud Engagement.

![Banner Image for the Salesforce Consent Data Model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-consent_data_model_marketing_cloud-264-0-0-production-enus/878d878d-f0e6-4477-b9d3-40b9746b1777/consent_data_model_marketing_cloud/images/consent_data_model_banner.png)

## Get Started

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:7.6923076923076925%">
          <col style="width:92.3076923076923%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:40px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-consent_data_model_marketing_cloud-264-0-0-production-enus/878d878d-f0e6-4477-b9d3-40b9746b1777/resources-global/_corporate/images/trail_icon.png" alt="Icon of a book."></span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Take Trailhead modules related to this solution.</p>
              <ul>
                <li>
                  <a href="https://trailhead.salesforce.com/content/learn/modules/salesforce-solution-kits-quick-look" target="_blank">Salesforce Solution Kits: Quick Look</a>
                </li>

                <li>
                  <a href="https://trailhead.salesforce.com/content/learn/modules/european-union-privacy-law-basics" target="_blank">European Union Privacy
                    Law Basics</a>
                </li>

                <li>
                  <a href="https://trailhead.salesforce.com/content/learn/modules/california-consumer-privacy-act-basics?trail_id=learn-privacy-and-data-protection-law" target="_blank">California Consumer
                    Privacy Act Basics</a>
                </li>

                <li>
                  <a href="https://trailhead.salesforce.com/content/learn/modules/us-privacy-law-basics?trail_id=learn-privacy-and-data-protection-law" target="_blank">US Privacy Law
                    Basics</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

With the Salesforce Consent Data Model, you can implement simple and complex consent management practices based on your business and regulatory requirements. Add components to refine and expand consent management with more granular controls as business needs change. Then connect that consent data to the Engagement org so that communications respect users’ consent preferences.

This solution kit helps you:

- Capture and manage consent effectively at multiple consent levels.
- Consume and honor consent preferences in Engagement.
- Understand how to use consent objects to access and use consent data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-consent_data_model_marketing_cloud-264-0-0-production-enus/878d878d-f0e6-4477-b9d3-40b9746b1777/images/icon_note.png)

Note This solution depends on a 1:1 data model between the Contact record and the contact point information contained on that contact record. Before beginning this solution, structure your data model to use one email contact point per contact. Marketing Cloud Connect requires the originating contact record ID as the key for the subscriber in Engagement. The [Design Considerations](https://help.salesforce.com/s/articleView?id=xcloud.consent_data_model_mc_design_considerations.htm&release=264.0.0&type=5 "To take full advantage of the Salesforce Consent Data Model, keep these design considerations in mind. They’re designed to help you access and interpret privacy preferences. They also help you create a durable design that can accommodate changes to consent-related business needs and regulatory requirements.") outline this requirement in more detail.

Data flows for subscriber and consent information related to mobile SMS opt-in and lead conversion are outside the scope of this solution. Consider these data flows separately.

## Required Products

- Marketing Cloud Engagement
- Sales Cloud or Service Cloud

## Implement This Solution

- **[Understand the Salesforce Consent Data Model](https://help.salesforce.com/s/articleView?id=xcloud.consent_data_model_mc_about.htm&release=264.0.0&type=5)**  
    The Salesforce Consent Data Model is the standard data model for managing consent at multiple levels, from global preferences to more granular controls. This data model, the foundation of Salesforce’s long-term view of consent, considers the individual’s entire experience, not just a single contact point. Any record that relates to an individual can have related consent considered within this model, including leads, users, person accounts, and contacts. It also provides flexibility to choose which level to manage consent initially. You can then add levels of granularity as business needs evolve or regulatory requirements change for managing that consent data.
- **[Workflow](https://help.salesforce.com/s/articleView?id=xcloud.consent_data_model_mc_workflow.htm&release=264.0.0&type=5)**  
    Learn how data flows through the configurations when you use the Salesforce Consent Data Model to manage and respect consent preferences in Marketing Cloud Engagement. For this solution kit, we consider a scenario where contact point information ties to a Contact record.
- **[Design Considerations](https://help.salesforce.com/s/articleView?id=xcloud.consent_data_model_mc_design_considerations.htm&release=264.0.0&type=5)**  
    To take full advantage of the Salesforce Consent Data Model, keep these design considerations in mind. They’re designed to help you access and interpret privacy preferences. They also help you create a durable design that can accommodate changes to consent-related business needs and regulatory requirements.
- **[Configurations](https://help.salesforce.com/s/articleView?id=xcloud.consent_data_model_mc_configurations.htm&release=264.0.0&type=5)**  
    Follow these configuration steps to use the Salesforce Consent Data Model to manage and respect consent preferences in Marketing Cloud Engagement.