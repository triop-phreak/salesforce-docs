---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60ebaf72d9a9b4dde6519ecf50b2a647cb7492a71eb76be014d514a3c7d6e659
title: Salesforce Connect Adapters Included per Add-On License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_connect_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_connect_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 770aa006350c73e2246facf743eff1b674a7b145bdfdf460d82558057f116a9e
description: Using Salesforce Connect to access external data in an org requires one or more Salesforce Connect add-on licenses.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Salesforce Connect Adapters Included per Add-On License

Using Salesforce Connect to access external data in an org requires one or more Salesforce Connect add-on licenses.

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

Each Salesforce Connect add-on license includes a set number of connections per adapter type. A Salesforce Connect add-on license is associated with a single Salesforce org.

 
| Salesforce Connect Adapter | Number of Connections per License |
| --- | --- |
| Cross-org | 5 |
| OData 2.0, OData 4.0, OData 4.01, a custom adapter, Salesforce Connect adapter for Amazon DynamoDB, Salesforce Connect adapter for SQL, or Salesforce Connect adapter for GraphQL. | 1 |

The number of Salesforce Connect add-on licenses that you need depends on where the data is stored and which type of connections are required. Some common data integration scenarios and the number of licenses required:

- Your primary Salesforce org accesses data stored in six other Salesforce orgs. You need two Salesforce Connect add-on licenses. Both Salesforce Connect add-on licenses are assigned to the primary org.
- Your primary Salesforce org accesses data stored in one secondary Salesforce org. The secondary org accesses the primary org data. You need two Salesforce Connect add-on licenses, one for each org.
- Your primary Salesforce org accesses data stored in five other Salesforce orgs and one external data source. You need one Salesforce Connect add-on license, which is assigned to the primary org.

#### See Also

- [Choose Which Salesforce Connect Adapter to Use](https://help.salesforce.com/s/articleView?id=platform.platform_connect_adapters.htm&release=264.0.0&type=5 "Salesforce Connect uses a protocol-specific adapter to connect to an external system and access its data. When you define an external data source in your organization, you specify the adapter in the Type field.")
- [Salesforce Platform Features Supported by Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.platform_connect_considerations.htm&release=264.0.0&type=5 "Salesforce Connect provides seamless integration with the Salesforce Platform and enables users to view, search, and modify external object data.")