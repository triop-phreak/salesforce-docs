---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a0b2d96e50afa1e4ad0c816ddd5e2c11dc23de43ab78a057951b531d74da44c
title: Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/manage_vaccine_communications_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.manage_vaccine_communications_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a178d5a48676d210fb0e7f64248fb98d0318a8ee7a0ef4e62b6d0edd43e3b02
description: Learn how data flows through the configurations when you manage vaccine communications with Marketing Cloud Engagement.
products:
  - Cross Cloud
release: "264"
---
# Workflow

Learn how data flows through the configurations when you manage vaccine communications with Marketing Cloud Engagement.

## SMS Workflow

Provide your customers with outbound messages and assistance with their vaccine appointment questions and issues. A customer receives a personal interaction from an agent by sending keywords such as HELP, and then the agent updates the customer’s account as needed for future engagement.

![Workflow Image for Managing Vaccine Communications with Marketing Cloud](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/z_solutionkits/images/manage_vaccine_communications_workflow.png)

This diagram illustrates the SMS workflow for managing vaccine communications with Engagement.

- The marketer sends a campaign SMS Message. (1)
- A customer responds with the HELP keyword. (2)
- The Text response message triggers. (3)
- A customer receives a message to expect a text from an agent within 24 hours from a different number. (4)
- The AMPscript creates a case in Service Cloud. (5)
- Service Cloud receives the case and links to an existing customer contact or creates a contact. (6)
- Service Cloud grants implicit opt-in. (7)
- Service Cloud assigns the case to an agent queue. (8)
- Service Cloud routes the case through Omni-Channel to available agents.(9)
- An agent sends an outbound SMS from a long or short code configured in Digital Engagement. (10)
- The agent assists the customer in two-way conversation. (11)
- The agent closes the case. (12)

## Email Workflow

Send bulk email campaigns to distribute information, appointment reminders, second appointment prompts, and invitations.

- To bring raw Health Cloud data into Engagement, synchronize data extensions.
- Create a bulk audience in Engagement from the synchronized data extension.
- Use Automation Studio or bulk injection into journeys.

Use near real-time messaging to provide alerts when vaccine appointments are available. After the shot has been administered, send information on possible side effects. Use Journey Builder Sales Cloud entry sources to listen for object record changes.

Send real-time messaging to provide instant messages on appointment confirmations, appointment reminders, and appointment cancellations. Use the Transactional API.

Use APEX Code in the Health Cloud Process Builder to directly call the Transactional API for the Engagement app.

- Make an API call to Engagement using the ContactID for the patient receiving the communication.
- If needed, use web hooks to retrieve tracking data.

## Related Content

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:7.6923076923076925%">
          <col style="width:92.3076923076923%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:40px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/resources-global/_corporate/images/next_icon.png" alt="Icon of an arrow that points right."></span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Take the next steps in this implementation.</p>
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.manage_vaccine_communications_design_considerations.htm&amp;release=264.0.0&amp;type=5" title="Keep these design considerations in mind when you manage vaccine communications with Marketing Cloud Engagement.">Design Considerations</a>
                </li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.manage_vaccine_communications_configurations.htm&amp;release=264.0.0&amp;type=5" title="Use these configurations to manage vaccine communications with Marketing Cloud Engagement.">Configurations</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Run Conversational Campaigns for SMS Solution Kit](https://help.salesforce.com/s/articleView?id=sf.icx_b2c_convers_campaigns_sms_parent.htm&type=5&language=en_US)