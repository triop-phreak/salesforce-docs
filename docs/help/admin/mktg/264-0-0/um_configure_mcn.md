---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9588e3935b9fef2dc066280fdeb5478532bc6d3d73b5febd87f26217e37d1ea0
title: Configure Marketing Cloud Next for Unified WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_configure_mcn.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_configure_mcn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57d44def92961278f738ecadd8d83034b423e93c2b8a402e1b66f669d9662618
description: Use a flow to route a customer's response to a marketing campaign. These instructions assume that you've already activated Marketing Cloud Next and Service Cloud in your org.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configure Marketing Cloud Next for Unified WhatsApp

Use a flow to route a customer's response to a marketing campaign. These instructions assume that you've already activated Marketing Cloud Next and Service Cloud in your org.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d13576e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13576e92 ">To set up Marketing Cloud Next</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13576e92 ">Marketing Cloud Admin Permission Set</td>

          </tr>
        </tbody>
      </table>

## Create a Flow to Route Marketing Campaigns

If a customer requests support after receiving an outbound marketing message from Unified WhatsApp, use a segment-triggered or event-triggered flow to route them from Marketing Cloud Next to Service Cloud. Here's an example segment-triggered flow that connects the customer with a Service Agent.

1. Complete the pre-work for a segment-triggered flow in Marketing Cloud Next.
    1. Establish your audience for the outbound message by [creating a segment](https://help.salesforce.com/s/articleView?id=mktg.mktg_audiences.htm&language=en_US).
    2. Manage consent settings for your Unified WhatsApp channel with a [communication subscription](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_comm_sub_create.htm&language=en_US).
    3. Send a structured, pre-defined message by [creating a WhatsApp template in Meta](https://www.facebook.com/business/help/2055875911147364?id=2129163877102343). Your templates automatically sync to Salesforce after you connect your WABA to Salesforce.
    4. To connect the template to Salesforce, [create a WhatsApp Template Message of Type: Flow Template Message](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_whatsapp_create.htm&language=en_US).
    5. [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graphs.htm&language=en_US) to map out and store the relationship between important marketing data points.
2. In the App Launcher, open **Marketing**.
3. Select the **Flows** tab.
4. Click **New**.
5. Search for and [select **Segment-Triggered Flow**.](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_trigger_segment.htm&language=en_US)
6. In the **Data Graph** field, select the graph that you created in step 1e, and click **Next**.
7. In the Segment-Triggered Flow box, select **\+ Select Segment**.
    1. In the **Segment** drop-down menu, select the segment that you created in step 1a.
    2. Under **When do you want to republish this segment?**, select **Immediately before running this flow**.
8. Click **+** to open the Add Element box, and [select the **Send WhatsApp Message** flow element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_whatsapp_message.htm&language=en_US).
    
    1. Give it a name and API name.
    2. Click **Select Message**.
    3. Select your WhatsApp Template Message from step 1d, and click **Add**.
    4. Back on the editor panel for the element, under **Select Communication Subscription**, select the subscription that you created in step 1b.
    5. Under **Set Messaging Window**, select **Any Time**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)
    
    Note If you manage WhatsApp subscriber consent in an external system, you can skip Marketing Cloud's internal consent verification. In the Send WhatsApp Message Flow element, select Bypass Consent Check. When this option is enabled, the Communication Subscription field becomes optional, and messages proceed directly to delivery without internal subscription verification. You're responsible for ensuring compliance when using this option.
9. Click **+** to open the Add Element box, and [select the **Wait Until Event** flow element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_until_event.htm&language=en_US).
10. In the Event Library list in the right panel, select the **WhatsApp Response** event.
    1. Give it a name and API name.
    2. Under **Flow Action to Monitor**, select your WhatsApp Template Message from step 1d.
11. Under **Event Occurs**, click **+** to open the Add Element box, and select **Forward Conversation to Bot or Agent**.
    1. Give it a name and API name.
    2. Under **Channel**, select **WhatsApp**.
    3. Under **Associated Wait Configuration**, select the WhatsApp Response Event that you named in step 17.
12. Save the flow.
13. Test and then activate the flow.
14. If you haven't already, connect your WhatsApp number to Service Cloud. When you set your Omni-Channel Routing settings on the Messaging Channel, this Marketing Cloud Next flow passes the messaging session to your preferred Service Cloud WhatsApp routing method.

## Prepare Your Users for Marketing Cloud Next

To give users access to Marketing Cloud Next, [assign one or more of the Marketing Cloud Next permissions](https://help.salesforce.com/s/articleView?language=en_US&id=mktg.mktg_admin_permissions_ref.htm).