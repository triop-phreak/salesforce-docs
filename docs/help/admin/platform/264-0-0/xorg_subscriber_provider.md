---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b11a0a714c748b477b31dc03236a7c6a31d3a12aac30b91e325d1b995300d46
title: Subscriber and Provider Orgs in Salesforce Connect—Cross-Org Adapter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/xorg_subscriber_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.xorg_subscriber_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c485e6de3de02f6f97d38f1cfb6f46fffef22e6cbc6f9022a689656d691a76ab
description: The provider org stores the data that the subscriber org accesses.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Subscriber and Provider Orgs in Salesforce Connect—Cross-Org Adapter

The provider org stores the data that the subscriber org accesses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience (not for high-data-volume
            external objects)</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Developer</strong> Edition</p>
            <p style="margin-bottom:0;">Available for an extra cost
              in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

You define the external data source and external objects in the subscriber org. Manually create the external objects and their fields, or automatically create them by syncing the provider org’s metadata. When users view or search those external objects in the subscriber org, the data is obtained from the provider org and displayed in the subscriber org. When users create or edit external object records in the subscriber org, the data is saved in the provider org.

- An org can serve as both a subscriber and a provider.
- A subscriber org can access data from multiple provider orgs.
- A provider org can let multiple subscriber orgs access its data.

#### See Also

- [Cross-Org Adapter for Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.xorg_adapter_about.htm&release=264.0.0&type=5 "Collaborate more effectively and improve processes by connecting the data across your Salesforce orgs. With the cross-org adapter, Salesforce Connect uses Lightning Platform REST API calls to access records in other Salesforce orgs. Nevertheless, setup is quick and easy with point-and-click tools.")