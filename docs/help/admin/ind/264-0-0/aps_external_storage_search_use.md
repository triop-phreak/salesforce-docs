---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 103f0110d35e485d41e380af399877d6ac3547255b52f21c4afc10ee6cf061f4
title: Search File Content on a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_external_storage_search_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1857e87f040e2fbe41842909f913787d443f04ee3665bf1ac7e80f4bc0760952
description: Describe the information that you need and review relevant content in Amazon S3 files associated with a Salesforce record.
products:
  - Public Sector
release: "264"
---
# Search File Content on a Record Page

Describe the information that you need and review relevant content in Amazon S3 files associated with a Salesforce record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27076e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27076e38 ">To search files in Amazon S3:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27076e38 ">Search Files in Amazon S3</td>

          </tr>
        </tbody>
      </table>

Make sure you have access to the Salesforce records and the associated files.

1. Open a record that has the Amazon S3 Search Results component.
2. In the search box, describe the information that you're looking for.
3. Run the search.
4. Review the results, which are ranked by relevance.
5. To open a result, select **Preview File**.

When page or timestamp information is available, the preview opens the file at the relevant location.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_tip.png)

Tip If an expected file isn't returned, rephrase the query or describe the content in another way.

#### See Also

- [Search Amazon S3 Files by Meaning](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_overview.htm&release=264.0.0&type=5 "Find information inside documents, audio, video, and images stored in Amazon S3 by using natural-language queries.")
- [Add External Storage Search to a Record Page](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_add_component.htm&release=264.0.0&type=5 "Add the Amazon S3 Search Results component to a Lightning record page so that users can search files associated with the current record.")