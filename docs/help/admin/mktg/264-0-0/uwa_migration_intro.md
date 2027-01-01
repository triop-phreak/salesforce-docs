---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92b71398e6b1360d0830542648f388d469140de2cc4f28ce8ea0640fb1d9febd
title: Unified WhatsApp Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/uwa_migration_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.uwa_migration_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee453ef44a4550cfb6aa7763a5e52dfe026f9f16931fcd6822a3e708026d5936
description: To migrate a WhatsApp Business Account or phone number to Unified WhatsApp, follow these setup steps.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Unified WhatsApp Migration

To migrate a WhatsApp Business Account or phone number to Unified WhatsApp, follow these setup steps.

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

- **[Guidelines for Transferring a WhatsApp Number](https://help.salesforce.com/s/articleView?id=mktg.um_migrate_guidelines_whatsapp.htm&release=264.0.0&type=5)**  
    To comply with Meta’s requirements and ensure a smooth migration of your WhatsApp number, follow these guidelines.
- **[Considerations and Limitations for Migrating a WhatsApp Business Account or Number](https://help.salesforce.com/s/articleView?id=mktg.uwa_migration_considerations.htm&release=264.0.0&type=5)**  
    Before migrating your WhatsApp Business Account (WABA) or number, review these considerations and limitations.
- **[How WhatsApp Account Model Evolution (WAME) Affects Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.um_wa_wame_main.htm&release=264.0.0&type=5)**  
    Meta's WhatsApp Account Model Evolution (WAME) separates business phone numbers from partner-specific templates and billing. A WhatsApp Account holds the phone number, and each partner has a Messaging Account for its templates and billing. This structure supports sharing one phone number across multiple providers, with each provider billed separately.
- **[Add a Phone Number After WhatsApp Business Account Migration](https://help.salesforce.com/s/articleView?id=mktg.uwa_add_number_later.htm&release=264.0.0&type=5)**  
    To reduce the downtime associated with migrating a WhatsApp Business Account (WABA) and a phone number at the same time, migrate just the WABA first. When you choose to add a phone number later, template migration can begin within a few hours of WABA migration. If you migrate a phone number with your WABA, template migration can take 1-2 days.