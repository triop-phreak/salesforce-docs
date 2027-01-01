---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb8fa9b3dbdb19331b053a1599f005806b690dabb3465f146ca9e04b52fc52eb
title: Connect Your WhatsApp Business Account to Salesforce for Unified WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_whatsapp_connect_waba.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_whatsapp_connect_waba.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb8c69546a3cbedb698a9e7bdf18714094527cfb2283eb2fc45e0c9cd128d4df
description: To use WhatsApp in Unified Messaging, connect your WhatsApp Business Account (WABA) and number to your Salesforce account. If you don't have a WABA, we walk you through creating one.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Connect Your WhatsApp Business Account to Salesforce for Unified WhatsApp

To use WhatsApp in Unified Messaging, connect your WhatsApp Business Account (WABA) and number to your Salesforce account. If you don't have a WABA, we walk you through creating one.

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

It can take up to 24 hours to migrate templates from one WhatsApp Business Account to another. If Meta doesn’t migrate all of your templates, [manually migrate them in the Template Migration tab of the Your Numbers page](https://help.salesforce.com/s/articleView?id=mktg.uwa_add_number_later.htm&release=264.0.0&type=5 "To reduce the downtime associated with migrating a WhatsApp Business Account (WABA) and a phone number at the same time, migrate just the WABA first. When you choose to add a phone number later, template migration can begin within a few hours of WABA migration. If you migrate a phone number with your WABA, template migration can take 1-2 days."). To minimize downtime that can occur during a migration, we recommend migrating your channel during a low-traffic time.

- **[Maintain Conversation Continuity with Meta Contact Book for Unified WhatsApp](https://help.salesforce.com/s/articleView?id=mktg.uwa_contact_book.htm&release=264.0.0&type=5)**  
    Meta Contact Book helps maintain the association between a WhatsApp user’s BSUID and phone number. When both identifiers are available, Salesforce can more reliably match incoming messages to an existing messaging user and preserve conversation continuity.

## Create a WhatsApp Business Account for Unified WhatsApp

1. In Setup, in the Quick Find box, enter Your Numbers, and select **Your Numbers**.
2. Click **Add Number**.
3. Select **Create a WhatsApp Business Account, new account** and click **Next**.
4. Click **Create Account**, and click **Next**.
5. Enter the Meta credentials for your WABA, and click **Next**.
6. Click **Continue as \[your name\]**.
7. Click **Get Started**.
8. Select your Business Portfolio, and click **Next**.
9. Click **Next**.
10. Enter your WhatsApp Business account name, WhatsApp Business display name, and Category, and click **Next**.
11. Enter your number, select **Phone Call**, and click **Next**.
12. Enter your verification code, and click **Next**.
13. Click **Finish**.
14. You should be redirected back to Salesforce, where you enter your WhatsApp Business account and phone number. Then click **Finish**.