---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 480cd33349f83b2725dcddc44a697a2403df19d38777300b0c6ea14ff58af02e
title: Migrate to Unified WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_migrate_whatsapp.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_migrate_whatsapp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7138718513707be01d430b1038bbc0d8c18505bc47d4871cc82c35b091d7a3b
description: Migrate from a business service provider, Marketing Cloud Engagement WhatsApp, or Service Cloud WhatsApp. After migration, your existing message templates are available in Unified WhatsApp.
release: "264"
---
# Migrate to Unified WhatsApp

Migrate from a business service provider, Marketing Cloud Engagement WhatsApp, or Service Cloud WhatsApp. After migration, your existing message templates are available in Unified WhatsApp.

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

## Migrate From A Business Service Provider or Marketing Cloud Engagement WhatsApp Channel

When migrating from a BSP or Marketing Cloud Engagement WhatsApp channel, you'll create a new WABA and phone number.

1. Contact your account executive to discuss moving to Unified Messaging. They can verify that you have the right number of entitlements to support your messaging activity.
2. In Setup, enter WhatsApp in the Quick Find box and select **Your Numbers** under WhatsApp.
3. Click **Add Number**.
4. Select the migration source, and click **Next**.
    
    - To migrate from another business service provider, select **Bring a number from somewhere else**.
    - To migrate from Marketing Cloud Engagement, select **Use a Marketing Cloud Engagement number**.
5. Review the setup steps you can expect, and click **Next**.
6. Sign into Meta.
7. [Ensure that your WABA migration requirements are met](https://developers.facebook.com/documentation/business-messaging/whatsapp/solution-providers/support/migrating-phone-numbers-among-solution-partners-programmatically/).
    1. In the **WhatsApp Business Account** field, create a new WABA, and click **Next**.
    2. Fill in the details of your new WABA, and click **Next**.
    3. Select **Add a new number**, fill in the details, and click **Next**.
8. Back in Salesforce, select the WABA and phone number that you just created in Meta, and click **Finish**.
9. You'll land in the Number Details page for your Unified WhatsApp channel. From here, [complete Unified WhatsApp setup](https://help.salesforce.com/s/articleView?id=mktg.um_setup_unified_whatsapp.htm&release=264.0.0&type=5 "Unified WhatsApp setup takes place in Data Cloud, Marketing Cloud, Service Cloud and Meta. The help docs for Unified WhatsApp setup are listed in a recommended order.").

## Migrate From A Service Cloud WhatsApp Channel

When migrating from a Service Cloud WhatsApp channel, you'll use the existing WABA and phone number from that Service Cloud WhatsApp channel in Unified WhatsApp.

1. Contact your account executive to discuss moving to Unified Messaging. They can verify that you have the right number of entitlements to support your messaging activity.
2. In Setup, enter WhatsApp in the Quick Find box and select **Your Numbers** under WhatsApp.
3. Click **Add Number**.
4. To migrate from Service Cloud WhatsApp, select **Use a Digital Engagement number**.
5. Review the setup steps you can expect, and click **Next**.
6. Select the WABA and phone number that you just created in Meta, and click **Finish**.
7. You'll land in the Number Details page for your Unified WhatsApp channel. From here, complete Unified WhatsApp setup.

## Migrate from a Marketing Cloud Next WhatsApp Channel

Marketing Cloud Next isn't a separate platform from Unified WhatsApp. It's a feature. As a result, we don't require full migration steps to move from Next to Unified.