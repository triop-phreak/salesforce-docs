---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c86870c66cc691752679d47efe682ed21c80113ddc920bca5c3ac9ead0be72b
title: Set Up Unified WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_setup_unified_whatsapp.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_setup_unified_whatsapp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62f8ab4e2d1c18f535095f50d8368bd40e3d76e3c3c0e179fd205b6660fbb364
description: Unified WhatsApp setup takes place in Data Cloud, Marketing Cloud, Service Cloud and Meta. The help docs for Unified WhatsApp setup are listed in a recommended order.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Unified WhatsApp

Unified WhatsApp setup takes place in Data Cloud, Marketing Cloud, Service Cloud and Meta. The help docs for Unified WhatsApp setup are listed in a recommended order.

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
      </table>

Here are the recommended building blocks, in order, for setting up Unified WhatsApp:

1. Data 360 lets you unify data from marketing and service clouds. Configure your Data Cloud settings first.
2. Tell Salesforce which WhatsApp Business Account and phone number to reference in your Unified WhatsApp workflow.
3. Compliance keywords.
4. Tell Salesforce what type of Salesforce marketing system you use (Marketing Cloud Engagement or Marketing Cloud Next), and whether you also include Service Cloud in your Unified WhatsApp setup. Let Salesforce know which cloud's workflow to default to.
5. Set up routing for Marketing Cloud Engagement or Marketing Cloud Next. Routing tells Salesforce when to keep a customer in a marketing campaign or when to send them to customer support.
6. Set up routing for Service Cloud. Choose whether to route to a user, a queue, or an Omni-Flow that routes to a combination of agents, bots and/or users.

- **[Configure Data Cloud for Unified WhatsApp](https://help.salesforce.com/s/articleView?id=mktg.um_configure_dc_for_uwa.htm&release=264.0.0&type=5)**  
    Data Cloud helps you store consent and engagement data for Unified WhatsApp conversations.
- **[Connect Your WhatsApp Business Account to Salesforce for Unified WhatsApp](https://help.salesforce.com/s/articleView?id=mktg.um_channel_whatsapp_connect_waba.htm&release=264.0.0&type=5)**  
    To use WhatsApp in Unified Messaging, connect your WhatsApp Business Account (WABA) and number to your Salesforce account. If you don't have a WABA, we walk you through creating one.
- **[Establish the Cross-Cloud Relationship in Unified WhatsApp](https://help.salesforce.com/s/articleView?id=mktg.um_cross_cloud.htm&release=264.0.0&type=5)**  
    Unified WhatsApp allows outbound marketing campaigns through Marketing Cloud Next (MCN), Marketing Cloud Engagement (MCE), or both. Unified WhatsApp allows AI agents, bots, or service reps to field inbound messages with Service Cloud's Digital Engagement (DE). Set capabilities and a default cloud to choose where outbound conversations originate from and how inbound conversations are handled.
- **[Set Your Default Cloud and Routing Options for Unified WhatsApp](https://help.salesforce.com/s/articleView?id=mktg.um_default_cloud.htm&release=264.0.0&type=5)**  
    Determine how incoming customer messages are directed across Marketing Cloud Engagement (MCE), Marketing Cloud Next (MCN), and Digital Engagement (DE). We recommend that you establish your Unified WhatsApp default app first, and then determine if custom routing logic via a marketing journey (MCN), marketing flow (MCE), or Omni flow (DE) is necessary.
- **[Choose Your Unified WhatsApp Data Residency](https://help.salesforce.com/s/articleView?id=mktg.uwa_data_residency_2.htm&release=264.0.0&type=5)**  
    Ensure industry and regulatory compliance by selecting the country where your Unified WhatsApp data is stored at rest. While you make your selection in Salesforce Setup, your data storage is managed by Meta. This step is required for companies that comply with GDPR regulations.
- **[Capture Data from Click to WhatsApp Ads](https://help.salesforce.com/s/articleView?id=mktg.uwa_click_to_whatsapp_ads.htm&release=264.0.0&type=5)**  
    Track which Meta ads start your WhatsApp conversations, link those conversations to known customers, and send the resulting conversion events back to Meta. When a customer clicks a Click to WhatsApp Ad (CTWA) on Facebook or Instagram and starts a WhatsApp conversation with your business, Salesforce automatically captures the ad's referral data, including the unique click ID, and stores it in Data Cloud.
- **[Configure Marketing Cloud Next for Unified WhatsApp](https://help.salesforce.com/s/articleView?id=mktg.um_configure_mcn.htm&release=264.0.0&type=5)**  
    Use a flow to route a customer's response to a marketing campaign. These instructions assume that you've already activated Marketing Cloud Next and Service Cloud in your org.
- **[Configure Marketing Cloud Engagement for Unified WhatsApp](https://help.salesforce.com/s/articleView?id=mktg.um_configure_mce.htm&release=264.0.0&type=5)**  
    Use a journey to route a customer's response to a marketing campaign. These instructions assume that you've already activated Marketing Cloud Engagement and Service Cloud in your org. To enjoy the latest marketing advancements in Salesforce, we recommend upgrading from Marketing Cloud Engagement to Marketing Cloud Next.
- **[Configure Service Cloud for Unified WhatsApp](https://help.salesforce.com/s/articleView?id=mktg.um_configure_service_uwa.htm&release=264.0.0&type=5)**  
    Set up the Service Cloud side of Unified WhatsApp.
- **[Set Up and Activate WhatsApp Voice on Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.uwa_with_voice.htm&release=264.0.0&type=5)**  
    Add voice calling to a WhatsApp channel that uses Unified Messaging so your reps take calls on the same number your customers already message.