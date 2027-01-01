---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5329d6d302abdccedaf1414ae3795426b153d4c073daa7f6783895d1bcfa456
title: Add a Phone Number After WhatsApp Business Account Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/uwa_add_number_later.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.uwa_add_number_later.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bef89a0f443ced091ff0b739538b6d64085ee920616ded0cd2f2567ff0775ba
description: To reduce the downtime associated with migrating a WhatsApp Business Account (WABA) and a phone number at the same time, migrate just the WABA first. When you choose to add a phone number later, template migration can begin within a few hours of WABA migration. If you migrate a phone number with your WABA, template migration can take 1-2 days.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Add a Phone Number After WhatsApp Business Account Migration

To reduce the downtime associated with migrating a WhatsApp Business Account (WABA) and a phone number at the same time, migrate just the WABA first. When you choose to add a phone number later, template migration can begin within a few hours of WABA migration. If you migrate a phone number with your WABA, template migration can take 1-2 days.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for Service Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Growth</strong> or <strong>Advanced</strong> Editions Marketing Cloud Next</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions for Marketing Cloud Engagement</td></tr></tbody></table>

## Migrate a WABA without a Phone Number

Take the steps to migrate just your WABA.

1. From Setup, in the Quick Find box, enter Your Numbers, and select **Your Numbers**.
2. Click **Add Number**.
3. Select **Create a WhatsApp Business Account**.
4. Review the next steps, and click **Next**.
5. Sign into Meta, and click **Continue**.
    1. Click **Continue**.
    2. Select your Business Portfolio, choose whether to create a WABA or select an existing one, and click **Next**.
    3. Select **Add a phone number later**, and click **Next**.
    4. Click **Confirm**.
    5. On Meta’s confirmation screen, click **Finish**.
    6. On the Salesforce success notification that appears, click **Finish**.

## Migrate Your WhatsApp Templates

You can initiate a new migration job under the Migrate Templates tab of the Your Numbers page.

1. From Setup, in the Quick Find box, enter Your Numbers and select **Your Numbers**.
2. Select the Messaging Platform Key for the number you elected to add later.
3. Click the **Template Migration** tab.
4. Click **New Migration Job**.
5. Review the steps involved in migration, and click **Next**.
6. Enter a source WABA ID, and click **Next**.
7. Review the source and target WABA IDs, and click **Next** to confirm.
8. Your migration job can take up to 24 hours to complete. Check the status of your job in the Status column of the Template Migration Jobs list. When the status is Successful, your templates are ready.

## Migrate a Phone Number to an Existing WABA in Salesforce

After confirming that your templates have migrated successfully, migrate your phone number.

1. Ensure that the phone number you wish to migrate is [verified in Meta](https://www.facebook.com/business/help/456220311516626?id=2129163877102343).
2. From Setup, in the Quick Find box, enter Your Numbers, and select **Your Numbers**.
3. Click **Add Number**.
4. Select **Create a WhatsApp Business Account**.
5. Review the next steps, and click **Next**.
6. Sign into Meta, and click **Continue**.
    1. Click **Continue**.
    2. Select your Business Portfolio, select the existing WABA that you migrated in the previous set of steps, and click **Next**.
    3. Select Use a new or existing WhatsApp number. Under Phone Number, select **Add a New WhatsApp Number** and enter the number.
    4. Enter the verification code that was sent to you, and click **Next**.
    5. Click **Confirm**.
    6. On Meta’s confirmation screen, click **Finish**.
7. Back in Salesforce, in the setup modal, select your WABA from the WhatsApp Business Account field and select the phone number that you just migrated. Click **Finish** .