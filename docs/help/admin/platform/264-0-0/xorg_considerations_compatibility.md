---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24937d8f095a217c8f9812ed02b22810aaf69f7ffa6e6e33f1c5261e2faff3c3
title: Salesforce Compatibility Considerations for Salesforce Connect—Cross-Org Adapter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/xorg_considerations_compatibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.xorg_considerations_compatibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50e07a740014646fd96e65ade7571ba1b71879580968aaa5461202de649d4f9d
description: "Some Salesforce features and functionality have special behaviors or aren’t available for external objects that are associated with an external data source of type Salesforce Connect: Cross-Org."
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Salesforce Compatibility Considerations for Salesforce Connect—Cross-Org Adapter

Some Salesforce features and functionality have special behaviors or aren’t available for external objects that are associated with an external data source of type `Salesforce Connect: Cross-Org`.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning
            Experience</td>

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

- The cross-org adapter for Salesforce Connect can access only queryable objects in the provider org. If you define an external object whose table name specifies an object that can’t be queried, your users and the Lightning Platform can’t access that external object.
- You can’t use Salesforce Connect external objects to access big objects in another org.
- When you deploy an external data source that uses OAuth 2.0 from a sandbox org to a production org, you must update the authentication provider. On a production org, an external data source can’t use an authentication provider that directs authorization or token requests to a sandbox org. Similarly, on a sandbox org, an external data source can’t use an authentication provider that directs authorization or token requests to a production org.

Also review the considerations that apply to all Salesforce Connect adapters.