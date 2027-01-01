---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12f519387053a5e566ff03d1a6317ee120ae21c43b66a7f31c25f5f2c122c975
title: Support Users with the Property and Casualty Application Suite Interaction Launcher and Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_support_users_with_the_p_and_c_app_suite_intlauncher_and_console_521722.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_support_users_with_the_p_and_c_app_suite_intlauncher_and_console_521722.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b7dbe95529dee8e79150a76389f59ef9c072df730386cb912a0d7f68bf91fba
description: Use the Interaction Launcher component with Property & Casualty so that your service agents can quickly access a 360-degree view of a customer.
products:
  - Insurance
release: "264"
---
# Support Users with the Property and Casualty Application Suite Interaction Launcher and Console

Use the Interaction Launcher component with Property & Casualty so that your service agents can quickly access a 360-degree view of a customer.

Open the Interaction Launcher by clicking its label in the Utility Bar at the bottom of the Vlocity Service Console. Call service agents can then use the Interaction Launcher to search and verify the caller's identity. The console displays only the data and transactions that the caller is permitted to see.

The processes in the interaction launcher now write to the native Financial Services Cloud Insurance Policy object instead of the Asset object.

## What You Can Do With the Interaction Launcher

Our sample Interaction Launcher comes with four processes for service agents:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36920e55">
              <p style="margin-bottom:0;">Interaction Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36920e61">
              <p style="margin-bottom:0;">What It Means</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36920e67">
              <p style="margin-bottom:0;">Show me:</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Interaction Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36920e55 ">
              <p style="margin-bottom:0;">Customer Interaction</p>
            </td>

            <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d36920e61 ">
              <p style="margin-bottom:0;">When the service agent verifies the policyholder details</p>
            </td>

            <td data-label="Show me:" class="slds-cell-wrap" style="vertical-align:top;" headers="d36920e67 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_propertycasualty_application_suite_customerinteraction_521822.htm&amp;release=264.0.0&amp;type=5" title="When a customer contacts a service agent they can verify the policyholder details.">How it's
                  done</a>

              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Interaction Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36920e55 ">
              <p style="margin-bottom:0;">Producer Interaction</p>
            </td>

            <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d36920e61 ">
              <p style="margin-bottom:0;">When the service agent verifies the broker or producer
                detail</p>
            </td>

            <td data-label="Show me:" class="slds-cell-wrap" style="vertical-align:top;" headers="d36920e67 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_propertycasualty_application_suite_producerinteraction_521860.htm&amp;release=264.0.0&amp;type=5" title="When a producer contacts a service agent they can verify the broker or producer detail.">How it's
                  done</a>

              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Interaction Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36920e55 ">
              <p style="margin-bottom:0;">Policy Number Interaction</p>
            </td>

            <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d36920e61 ">
              <p style="margin-bottom:0;">When the service agent verifies the policy number
                details</p>
            </td>

            <td data-label="Show me:" class="slds-cell-wrap" style="vertical-align:top;" headers="d36920e67 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_propertycasualty_application_suite_policy_numberinteraction_521907.htm&amp;release=264.0.0&amp;type=5" title="A service agent can verify the policy number details with the interaction launcher.">How it's
                  done</a>

              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Interaction Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36920e55 ">
              <p style="margin-bottom:0;">Claim Interaction</p>
            </td>

            <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d36920e61 ">
              <p style="margin-bottom:0;">When the service agent verifies the claim details</p>
            </td>

            <td data-label="Show me:" class="slds-cell-wrap" style="vertical-align:top;" headers="d36920e67 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_propertycasualty_application_suite_claim_interaction_521945.htm&amp;release=264.0.0&amp;type=5" title="A service agent can verify claim details with the interaction launcher.">How it's
                  done</a>

              </p>
            </td>

          </tr>
        </tbody>
      </table>

## What's In It?

You can find the interaction launcher configuration details in the Vlocity Interaction Launcher.

## Get to Know the Interaction Console

The Interaction Console enables your service agents to manage interactions that streamline common tasks. For example, call service agents can use the Vlocity interaction launcher to search accounts, verify your customers, and improve the overall customer experience.

We've created an example that comes with your org. Here's what it looks like:

![Illustrates the Service Console for the Interaction Launcher.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/pc_interaction_launcher_ui.png)

Here's what each section of our Interaction Console is all about:

1. Profile
    
    Displays basic account information
2. Customer Story
    
    Provides a record of previous customer activity and interaction.
3. Offers
    
    Displays offers relevant to the customer
4. Policies
    
    Displays the policies issued to individual customers.

- **[Insurance Property & Casualty Application Suite Customer Interaction](https://help.salesforce.com/s/articleView?id=ind.insurance_propertycasualty_application_suite_customerinteraction_521822.htm&release=264.0.0&type=5)**  
    When a customer contacts a service agent they can verify the policyholder details.
- **[Insurance Property & Casualty Application Suite Producer Interaction](https://help.salesforce.com/s/articleView?id=ind.insurance_propertycasualty_application_suite_producerinteraction_521860.htm&release=264.0.0&type=5)**  
    When a producer contacts a service agent they can verify the broker or producer detail.
- **[Insurance Property & Casualty Application Suite Policy Number Interaction](https://help.salesforce.com/s/articleView?id=ind.insurance_propertycasualty_application_suite_policy_numberinteraction_521907.htm&release=264.0.0&type=5)**  
    A service agent can verify the policy number details with the interaction launcher.
- **[Insurance Property & Casualty Application Suite Claim Interaction](https://help.salesforce.com/s/articleView?id=ind.insurance_propertycasualty_application_suite_claim_interaction_521945.htm&release=264.0.0&type=5)**  
    A service agent can verify claim details with the interaction launcher.