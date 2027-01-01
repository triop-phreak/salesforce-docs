---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a47765ce778147e0c83330f955614d5b031bd794fe05ec08ee6d5a5d880fdafe
title: Set Up Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_marketing_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_marketing_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6baee1e96141570983eacef735c2238130f1adfad5bfdc77a1801aebbca166f8
description: When you configure Marketing Cloud Next as your communication method, you can use the email and SMS channels to communicate with your target audience. The communications render contextually based on the promotion template that you use.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Set Up Marketing Cloud Next

When you configure Marketing Cloud Next as your communication method, you can use the email and SMS channels to communicate with your target audience. The communications render contextually based on the promotion template that you use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

With an interactive journey view, you can send communications, including promotional content, at various stages of the referral promotion. The communications are sent using Marketing Cloud Next flows. Use the Flow Builder to customize your flow and automate the content distribution. For example you can customize the number of days after which a reminder email triggers. For more information about customizing a flow, see [Working with Campaigns and Flows](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_working.htm&language=en_US).

## Consent Management for Marketing Cloud Next

Brands must honor their customers' preferences regarding whether they want to receive referral emails or not. In Marketing Cloud Next, brands must explicitly upload the consent of their customers for receiving referral emails or SMS messages. If consent isn't uploaded to Marketing Cloud Next, advocates and their referred friends don't receive referral emails or SMS messages.

Here are ways in which you can manage customer consent in different scenarios:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21029e86">Business Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21029e89">Suggested Consent Workflow</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21029e92">Reference</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d21029e86 ">A referral program consists of a set of advocates who are already contacts in
              the org.</td>

            <td data-label="Suggested Consent Workflow" class="slds-cell-wrap" style="vertical-align:top;" headers="d21029e89 ">Upload the consent data for all the contacts who are advocates of the referral
              program.</td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d21029e92 "><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_import_create.htm&amp;language=en_US" target="_blank">Import Consent Data</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d21029e86 ">A referral promotion is targeted towards a specific <span>Data 360</span> segment</td>

            <td data-label="Suggested Consent Workflow" class="slds-cell-wrap" style="vertical-align:top;" headers="d21029e89 ">
              <ul>
                <li>For existing segment or campaign members, upload their consent data</li>

                <li>For new segment, set up a flow that uses the Create Consent flow action to
                  upload the consent of new members whenever they are added to the segment</li>

              </ul>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d21029e92 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_import_create.htm&amp;language=en_US" target="_blank">Import Consent Data</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_consent_request.htm&amp;language=en_US" target="_blank">Marketing Cloud Flow Element: Create
                    Consent</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d21029e86 ">A new customer signs up as an advocate as part of a referral promotion</td>

            <td data-label="Suggested Consent Workflow" class="slds-cell-wrap" style="vertical-align:top;" headers="d21029e89 ">Set up a flow that uses the Create Consent flow action to upload the consent of
              new customers who sign up as advocates. The flow must be designed to run after the
              Referral Advocate Enrollments API is executed to enroll the new customer.</td>

            <td data-label="Reference" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d21029e92 "><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_consent_request.htm&amp;language=en_US" target="_blank">Marketing Cloud Flow Element: Create
                Consent</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d21029e86 ">A referred friend signs up as part of a referral promotion</td>

            <td data-label="Suggested Consent Workflow" class="slds-cell-wrap" style="vertical-align:top;" headers="d21029e89 ">Set up a flow that uses the Create Consent flow action to upload the consent of
              referred friends who sign up. The flow must be designed to run after the Referral
              Event API or the Referral Event invocable action is executed to process the referred
              friends' sign up event.</td>

          </tr>
        </tbody>
      </table>