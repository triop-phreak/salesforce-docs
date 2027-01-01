---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a3deafd7cd0caf1035f8c9f91764aa4dbaf24638e23bd0aa1276be7ba09e6b1
title: Configure Marketing Cloud Engagement for Unified WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_configure_mce.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_configure_mce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99c4f4e12b40fba9bc001642f5446ffcc19eb7dc7edaae7107b587012e001cb8
description: Use a journey to route a customer's response to a marketing campaign. These instructions assume that you've already activated Marketing Cloud Engagement and Service Cloud in your org. To enjoy the latest marketing advancements in Salesforce, we recommend upgrading from Marketing Cloud Engagement to Marketing Cloud Next.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configure Marketing Cloud Engagement for Unified WhatsApp

Use a journey to route a customer's response to a marketing campaign. These instructions assume that you've already activated Marketing Cloud Engagement and Service Cloud in your org. To enjoy the latest marketing advancements in Salesforce, we recommend upgrading from Marketing Cloud Engagement to Marketing Cloud Next.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: </p>
              <ul>
                <li><strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for Service Cloud</li>

                <li><strong>Growth</strong> or <strong>Advanced</strong> Editions Marketing Cloud Next</li>

                <li><strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions for Marketing
                  Cloud Engagement</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d14022e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14022e92 ">To set up Marketing Cloud Engagement</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14022e92 ">Marketing Cloud Administrator Permission Set</td>

          </tr>
        </tbody>
      </table>

## Create a Journey to Route Marketing Campaigns

If a customer requests support after receiving an outbound marketing message from Unified WhatsApp, use a journey to route them from Marketing Cloud Engagement to Service Cloud. Here's an example journey that connects the customer with a Service Agent.

1. Complete the pre-work for this journey.
    1. Create a data extension.
2. [Log into Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=002192965&language=en_US).
3. Click the **Journey Builder** dropdown menu, and select **Journey Builder**.
4. Click **Create New Journey**.
5. [Select **Multi-Step Journey**](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_multistep_journey.htm&language=en_US), and click **Create**.
6. [Select **Data Extension**](https://help.salesforce.com/s/articleView?language=en_US&id=mktg.mc_jb_data_extension.htm) as your Entry Source, and drag it onto the canvas.
    1. Click **Select Data Extension**.
    2. Select your data extension, and click **Summary**.
    3. Click **Done**.
7. Under Messages, select **WhatsApp**, and drag it onto the canvas.
8. Under Flow Control, select **Wait Until Chat Response**, and drag it onto the canvas.
    1. Click **Wait Until Chat Response**.
    2. [Configure the activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_until_chat_response.htm&language=en_US) to stay in Marketing Cloud if certain keywords are met.
    3. Click **Done**.
9. Under Messages, select **WhatsApp Session Transfer**, and drag it onto the canvas in the Invalid Response path for Wait Until Chat Response.
    1. Click **WhatsApp Session Transfer**.
    2. Under **Sending Enterprise Unified WhatsApp Channel**, select your Service Cloud messaging channel for Unified WhatsApp.
    3. Click **Summary**.
    4. Click **Done**.
10. Configure the rest of your journey activities for other outcomes besides an invalid response.
11. Click **Save**.
12. Click **Validate**.
13. If applicable, correct any errors that occur.
14. Click **Test**.
15. Click **Activate**.

## Prepare Your Users for Marketing Cloud Engagement

To give users access to Marketing Cloud Engagement, [assign one or more of the Marketing Cloud Engagement permissions](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_roles.htm&language=en_US).