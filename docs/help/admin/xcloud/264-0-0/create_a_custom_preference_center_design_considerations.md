---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 746951f4ce99c1bbeb441a4b6d3a8cee4967ab4d619f37c6a21fb15b109aa06d
title: Design Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_a_custom_preference_center_design_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_a_custom_preference_center_design_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17cc92ccddff72380d90a4c07b98887d34b741550e38576bcd5dfa29b9c4da91
description: Keep these design considerations in mind when you create a custom preference center.
products:
  - Cross Cloud
release: "264"
---
# Design Considerations

Keep these design considerations in mind when you create a custom preference center.

## What Is a Preference Center?

A preference center is a centralized contact management tool:

- Customers can manage the messages that they receive from a brand and the channels where they receive them.
- Customers can manage their accounts with brands.
- Marketers can tailor their contact strategy, including frequency and content, based on customer feedback.

## Why Customize a Preference Center?

- The relationship that a company has with its customers evolves.
- Customer contact preferences shift as business and personal routines do, and as customer communication habits change.
- By setting expectations and offering improved controls, businesses can solidify a relationship of trust and increase customer retention.
- A well-designed preference center reduces guesswork and improves efficiency and responses. It centralizes governance and can serve as a source of truth when a growing team of marketers is sending customer communications.

## When Is a Preference Center Most Important?

- At signup
- At opt-out, with the opportunity to opt down
- For account changes
- For life changes and milestones that require updates such as a new job or name change
- When adding types of messages
- When adding new channels
- For selecting frequency
- When adding a brand, org, team, country, or region
- To delegate sending capabilities
- To expand to multiple-language communications

## Common Data Considerations

1. When hosting the preference center, evaluate your current setup and consider these hosting options.
    - SFMC: Migrates to a centralized location with a feedback loop to CRM and other databases
    - EHI: Site information goes to SFMC via API or MC Connect
    - Lacek: Externally hosts
    - Other options: For example, Salesforce Experience Cloud
2. Determine how to fit the new preference data into the current data model with as little disruption as possible.
    - What system is the source of truth for preferences?
    - What integrations are necessary to support the data model?
    - Determine the hierarchy of data filters and apply it consistently. For example, Global do-not-contact > Channel-specific opt-out > preference filters > additional and behavioral segmentation.
    - How do options differ for members and non-members?
3. Which entry points do customers use to access the preference center? Is the experience the same from all entry points, or do certain paths have broader or narrower access?
    - Web profile login
    - Channel: email (footer, body), phone (sales rep), mobile (web, app)
4. How does authentication work?
    - Is login required? Can the user authenticate with an email address, or do they need a profile?
    - What are the data privacy concerns? What national or regional regulations do you adhere to?
    - Can a customer service or sales rep update user preferences easily?
5. How do you handle historical data? Review all sources of existing data, and develop a plan to assign status and level of access.
6. Do you allow subscribers to set how often they want to hear from you? Can you offer that frequency capping?
7. Do you want new or different data than you now collect? To build trust, collect only the data that you intend to use in the next 6 months.

## Contact Governance

Contact Governance Is a set of guiding principles for enterprise-wide data management and contact strategy. Control for frequency, message prioritization, and permission to honor subscriber preferences and provide the best customer experience.

## The Customer Experience

Use a customer-first approach to ensure that you honor permission and understand customers’ implicit and explicit interests. Focus on the customer experience. Avoid over-communicating irrelevant content, which can lead to customer fatigue and attrition.

## Data Standardization

Use a common data schema across brands and channels, allowing for a master record that ties to all customer data. Data standardization creates parity across brands, clusters, and the enterprise to avoid losing sight of the customer and valuable data attributes.

A governance center of excellence (COE) is a streamlined governance model for managing subscriptions, unsubscribe events, and new use cases for subscribers, account holders (nonloyalty), and loyalty members. Improve the customer experience and make data management simpler.

Creating these preferences involves the marketing and technology teams for segmentation, language, and channel. Prepare for this work, even if adoption is light at first. When your goals and priorities are aligned across brands, you’re ready to move into gathering technical requirements and scoping your project.

## Related Content

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:7.6923076923076925%">
          <col style="width:92.3076923076923%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:40px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/resources-global/_corporate/images/back_icon.png" alt="Icon of an arrow that points right."></span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Review earlier steps in this solution.</p>
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_custom_preference_center_workflow.htm&amp;release=264.0.0&amp;type=5" title="Learn how data flows through the configurations when you create a custom preference center.">Workflow</a></li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:40px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/resources-global/_corporate/images/next_icon.png" alt="Icon of an arrow that points right."></span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Take the next steps in this implementation.</p>
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_custom_preference_center_configurations.htm&amp;release=264.0.0&amp;type=5" title="Use these configurations to create a custom preference center.">Configurations</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create a Custom Profile Center with AMPscript](https://developer.salesforce.com/docs/atlas.en-us.noversion.mc-apis.meta/mc-apis/creating_a_custom_profile_center_using_ampscript_and_the_soap_api.htm)
- [Consent Management for Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=xcloud.consent_management_marketing.htm&type=5&language=en_US)
- [Do Not Track Email Opens and Clicks](https://help.salesforce.com/s/articleView?id=mktg.mc_es_do_not_track_email_opens_and_clicks.htm&type=5&language=en_US)
- [Configure a Preference Attribute for Do Not Track Email Opens and Clicks](https://help.salesforce.com/s/articleView?id=mktg.mc_es_configure_the_preference_attribute_for_do_not_track_email_opens_and_clicks.htm&type=5&language=en_US)
- [Object Reference for Salesforce and Lightning Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_individual.htm)
- [Record Trigger Flow](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger.htm&type=5&language=en_US)