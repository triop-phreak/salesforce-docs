---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af1f980ea092dd59a7cbe5e0d83c6a13e19cad410e74551979060fa4f1f05cff
title: Picklist Considerations for Salesforce Connect—Cross-Org Adapter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/xorg_considerations_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.xorg_considerations_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13324f142e922dbe1c942486fb95503154469e09162b6df93f521dcc89bef2de
description: Special behaviors and limitations apply to picklist and multi-select picklist fields on external objects.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Picklist Considerations for Salesforce Connect—Cross-Org Adapter

Special behaviors and limitations apply to picklist and multi-select picklist fields on external objects.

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

- You can edit picklist values on external objects, but changes to fields on the provider org aren’t automatically reflected in the subscriber org. To reflect changes on the subscriber org, resync the external object or manually update the picklist values on the external object.
    
    If you don’t resync or update the picklist values on the external object:
    
    - When an active picklist value is added to the provider org, the subscriber org doesn’t display it as an available picklist value on external object records.
    - When an active picklist value is deleted from or made inactive on a restricted picklist on the provider org, the subscriber org can’t create or edit external object records with that value.
- Global picklist value sets aren’t synced. If a provider org’s picklist field uses a global picklist value set, syncing creates a local picklist field on the subscriber org. A local picklist field has its own set of values.
- Inactive picklist values aren’t synced. If the subscriber org accesses an external object record that contains an inactive picklist value, the inactive value is added to the picklist field on the external object.
- Syncing converts restricted picklists on the provider org into unrestricted picklists on the subscriber org’s external objects.
- We recommend having only unrestricted picklists on external objects, even when they’re associated with restricted picklists on the provider org. Restricted picklists on the provider org block unapproved values from the subscriber org, eliminating the need to restrict picklists on external objects.

#### See Also

- [Sync Considerations for Salesforce Connect—Cross-Org Adapter](https://help.salesforce.com/s/articleView?id=platform.xorg_considerations_sync.htm&release=264.0.0&type=5 "When you validate and sync an external data source of type Salesforce Connect: Cross-Org, some special behaviors and limitations apply.")
- [Subscriber and Provider Orgs in Salesforce Connect—Cross-Org Adapter](https://help.salesforce.com/s/articleView?id=platform.xorg_subscriber_provider.htm&release=264.0.0&type=5 "The provider org stores the data that the subscriber org accesses.")
- [Considerations for Salesforce Connect—Cross-Org Adapter](https://help.salesforce.com/s/articleView?id=platform.xorg_considerations.htm&release=264.0.0&type=5 "Understand the special behaviors, limits, and recommendations for using the cross-org adapter for Salesforce Connect.")
- [Picklist Considerations for Salesforce Connect OData Adapters](https://help.salesforce.com/s/articleView?id=platform.odata_considerations_picklist.htm&release=264.0.0&type=5 "Special behaviors and limitations apply to picklist fields on external objects for OData 2.0, 4.0, and 4.01 adapters.")