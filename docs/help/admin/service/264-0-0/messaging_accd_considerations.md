---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cde7c29c1495157bbb142f1c193bf159adccac125bbd7e4e636c08e7e795a1ff
title: Considerations for Upgrading to Credits-Based Messaging with Agentforce Contact Center Digital
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_accd_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_accd_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51efab03d8a9ef91e0e6ddded2b5becad03e481a3458d5bc3f0d292fea196870
description: As of February 23, 2026, you can access Messaging via the existing Digital Engagement add-on, or via the new Agentforce Contact Center Digital add-on. Agentforce Contact Center Digital uses a different billing model based on message credits in Digital Wallet.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Considerations for Upgrading to Credits-Based Messaging with Agentforce Contact Center Digital

As of February 23, 2026, you can access Messaging via the existing Digital Engagement add-on, or via the new Agentforce Contact Center Digital add-on. Agentforce Contact Center Digital uses a different billing model based on message credits in Digital Wallet.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp and Enhanced SMS channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced LINE,
            Enhanced Facebook Messenger, Enhanced Apple Messages for Business, and Bring Your Own
            Channel</td>

        </tr>
      </tbody>
    </table>

## Monitoring Message Licenses

With Agentforce Contact Center Digital, we let you know if you’re missing or running low on brand licenses, campaign licenses, or SMS lease licenses. We also show the number of licenses or requests remaining. This information appears on the Regulatory Compliance page in Setup, or when you create an SMS channel on the Messaging Settings page in Setup.

Messaging with Agentforce Contact Center consumes credits used for billing based on your usage of the feature. For this product, you can access [Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&type=5&language=en_US), a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Message credits appear in Digital Wallet under the **Salesforce Message Credits - WhatsApp** and **Salesforce Message Credits - SMS** cards. For details, see [Service Billable Usage Types](https://help.salesforce.com/s/articleView?id=service.service_cloud_billable_usage_types.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important WhatsApp message credit requirements apply starting March 27, 2026. SMS message credit requirements apply starting March 27, 2026, with additional updates on May 1, 2026.

## Updating Permission Set Licenses

If you switch from Digital Engagement to Agentforce Contact Center Digital, you must also assign a new permission set license to users who need access to Messaging. Here's how:

- Remove the “Send One-to-Many Messages” user permission from any Messaging permission sets. This permission is related to SMS broadcast messaging, a legacy feature, and can’t be used with Agentforce Contact Center Digital.
- For each user that needs access to Messaging, un-assign the Messaging User permission set license and assign the Messaging Unlimited permission set license, which is provided as part of the Agentforce Contact Center Digital add-on. You can assign permission set licenses individually from the Users page in Setup, or to multiple users from the Company Information page.

To learn more about the Agentforce Contact Center Digital add-on, contact your account executive.

#### See Also

- [Assign a Permission Set License to a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&type=5&language=en_US)