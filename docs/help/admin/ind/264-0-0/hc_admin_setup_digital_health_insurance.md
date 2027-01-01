---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f512353b7b585c9ddbeb76b26b5bcc0a63a1d2b3307c423b4a658a558244e9e4
title: Set Up Digital Health Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_setup_digital_health_insurance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_setup_digital_health_insurance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52ef3d1c43c0b260a1192692d4b054a7784dce1157ac6ed3a0a361d48ec74909
description: Turn on the experiences, pricing, quote, context, discovery, and revenue settings that brokers use to compare plans and generate a quote.
products:
  - Health
release: "264"
---
# Set Up Digital Health Insurance

Turn on the experiences, pricing, quote, context, discovery, and revenue settings that brokers use to compare plans and generate a quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud, Digital Insurance, and Agentforce for
                Health Cloud add-on licenses
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Before you set up Digital Health Insurance,

[Set up Digital Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_setup.htm&language=en_US&type=5)

[Configure Group Benefits in Digital Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_explore_group_benefits_in_digital_insurance.htm&language=en_US&type=5)

[Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=ind.admin_enable_community.htm&language=en_US&type=5)

1. From Setup, in the Quick Find box, enter Salesforce Pricing Settings, and then select **Salesforce Pricing Settings**.
2. Enable Salesforce Pricing, and save your changes.
    
    Enabling Salesforce Pricing also makes decision tables available.
3. From Setup, in the Quick Find box, enter Quote Settings, and then select **Quote Settings**.
4. Enable quotes, and enable quotes without an opportunity. Save your changes.
5. From Setup, in the Quick Find box, enter Context Service Settings, and then select **Context Service Settings**.
6. Enable Context Service, and save your changes.
    
    For more information, see [Turn On Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US).
7. From Setup, in the Quick Find box, enter Discovery Framework, and then select **General Settings**.
8. Enable Discovery Framework, and save your changes.
9. From Setup, in the Quick Find box, enter Revenue Settings, and then select **Revenue Settings**.
10. Enable **Revenue Cloud Features**, **Transaction Processing for Quotes and Orders**, **Add Estimated Taxes to Quotes and Orders**, and **Instant Pricing**. Save your changes.