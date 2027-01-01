---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e18d026ae5d88e5b1ce62a0a1c85629f2844dffa256d84f7c1d947633ec7c1b
title: Search Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/search_insights_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.search_insights_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 950bdd65d1e186d241661b334bee5670f31ee40272383524a0064e652b203a06
description: Use on-demand insights to get recommendations and improve your search performance.
products:
  - Cross Cloud
release: "264"
---
# Search Insights

Use on-demand insights to get recommendations and improve your search performance.

Considerations

- Search Insights provides insights, recommendations, and best practices about your custom entities with search enabled.
- As a part of Scale Center, Search Insights is supported in Government Cloud Plus.

To generate search insights:

1. From Setup, in the Quick Find box, enter Scale Insights, then click **Search Insights**.
2. Click **Generate Insight Report** for on-demand analysis. Search Insights analyzes your entities and provides recommendations to improve your search performance.

![Search Insight Categories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-scalability-264-0-0-production-enus/7543b2bc-1753-49b0-8996-dad7a2fdf4ee/images/icon_example.png)

Search Insight Categories <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:35.46099290780141%">
              <col style="width:64.53900709219857%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1318e83">Insight</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1318e86">Definition</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d1318e83 ">Entities Never Queried</td>

                <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d1318e86 ">
                  <p>Custom objects aren't queried even though Salesforce maintains search indexes.
                    Operations related to these objects are slower.</p>
                  <p style="margin-bottom:0;">Use previous reports to identify the most unused entities. Go to these custom objects in Object
                    Manager and disable search.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d1318e83 ">Entities Queried and Never Clicked</td>

                <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d1318e86 ">
                  <p>Custom objects are searched for but never actually clicked once search results are
                    returned.</p>
                  <p style="margin-bottom:0;">Ask your business team if these objects need to be searchable and consider disabling search in
                    Object Manager.</p>
                </td>

              </tr>
            </tbody>
          </table>