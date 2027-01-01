---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: feb83f216ac386e735f79174db76f230353d0e23af1d96853b885ea9d035f78b
title: Considerations and Limitations for Migrating a WhatsApp Business Account or Number
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/uwa_migration_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.uwa_migration_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5be51eb6229451563395f951a744fff3ca97f0b53374adcf9fa8230309cfd2b7
description: Before migrating your WhatsApp Business Account (WABA) or number, review these considerations and limitations.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Considerations and Limitations for Migrating a WhatsApp Business Account or Number

Before migrating your WhatsApp Business Account (WABA) or number, review these considerations and limitations.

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

- To be eligible for migration, a WABA can only have one phone number associated with it, past or present. If a second phone number was previously associated with the WABA but later deleted, the WABA is ineligible for migration.
- You can only migrate a WABA or phone number once. After a WABA or phone number has been migrated from a business service provider, Marketing Cloud Engagement or Service Cloud WhatsApp integration to Unified Messaging, it can't be used in a different Salesforce WhatsApp integration. It also can't be migrated back to its original channel.
- [It can take up to 24 hours to migrate templates from one WhatsApp Business Account to another](https://developers.facebook.com/docs/whatsapp/solution-providers/support/migrating-phone-numbers-among-solution-partners-via-embedded-signup/#template-downtime). For help migrating templates before you've registered a phone number in the receiving account, open a support case for assistance.
- To minimize downtime that can occur during a migration, we recommend migrating your channel during a low-traffic time.
- When you migrate to a unified WhatsApp channel from an enhanced WhatsApp channel or WhatsApp-First channel, your messaging history and channel settings from the previous channel are preserved. Customers don't see any changes in their WhatsApp chat with you. If a customer messaged with you both before and after the migration, they see all messages in the same chat.
- If you're migrating your number from another business service provider (BSP) and can't access your original WhatsApp Business account, ask the BSP to turn off two-step verification for your number. Contact WhatsApp if you're not sure who your previous BSP was. If you do have access to your original account, do it yourself.
    - Log in to Meta Business Manager as an admin.
    - Select your WABA and enter WhatsApp Business Manager.
    - In the settings of the phone number that you're migrating, turn off two-step verification.
    - Click the link in the email verification sent by WhatsApp.