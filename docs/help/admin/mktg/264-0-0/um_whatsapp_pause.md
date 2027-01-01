---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6fd4036f52684933d9332b70e7daf7fba298c609be2e42d590313f0f402b0dc
title: Pause Traffic in a WhatsApp Unified Messaging Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_whatsapp_pause.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_whatsapp_pause.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cab251105e287b4dc1458e5d442b148858c68ea31b9bc8863031b336352f23b
description: If you need to pause traffic in a Unified Messaging WhatsApp channel, temporarily disconnect the Service Cloud Digital Engagement and Marketing Cloud Engagement apps in Setup.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Pause Traffic in a WhatsApp Unified Messaging Channel

If you need to pause traffic in a Unified Messaging WhatsApp channel, temporarily disconnect the Service Cloud Digital Engagement and Marketing Cloud Engagement apps in Setup.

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

Pausing traffic can give you a chance to troubleshoot your channel configurations. You can pause all traffic to the channel, or pause only Digital Engagement (service) or Marketing Cloud Engagement traffic.

1. In Setup, go to the **Your Numbers** page under WhatsApp.
2. Click the WhatsApp number whose traffic you want to pause.
3. Click **Disconnect** next to one or both applications.
4. Save your changes.

When traffic is paused, messages can’t be sent from or to the number in question. Agents and bots receive errors if they try to send messages, and automated outbound messages aren’t delivered. Agents can mark open messaging sessions inactive if you intend to resume traffic within 48 hours. The number is still associated with your channel in Salesforce and it isn’t available for use in another channel or with a different business service provider.

When you’re ready to resume traffic, reconnect the application or applications on the same page in Setup. After 48 hours of traffic being paused, all open sessions are ended. If traffic is resumed before 48 hours pass, agents and bots can continue to handle their open sessions.