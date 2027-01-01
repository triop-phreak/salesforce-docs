---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23de5e921c20c42d77d0f7cbc68945bc02af0e661b808c1bbe9702fcd0a11341
title: Map Custom Lead Fields to Contact Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_map_lead_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_map_lead_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7d89de44fb12ad143d502f79080a4a28a6716ddd402126f540df068a27ee65a
description: Mapping fields in Salesforce ensures that the contact record pulls in all Account Engagement data from the lead record during conversion.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Map Custom Lead Fields to Contact Fields

Mapping fields in Salesforce ensures that the contact record pulls in all Account Engagement data from the lead record during conversion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86862e45">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86862e45 ">To map lead fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86862e45 ">Customize Application (in Salesforce)</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_important.png)

Important Don’t map the Pardot URL lead field and Pardot URL contact field. Mapping these fields to each other creates duplicate prospects and breaks Visualforce pages.

1. In Salesforce, navigate to the object management settings for leads by going to **Setup** > **Object Manager** > **Lead** > **Fields & Relationships**.
2. In the Lead Custom Fields & Relationships section, click **Map Lead Fields**.
3. Click the **Contact** tab, and map the fields.
4. Save your work.