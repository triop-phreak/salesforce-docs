---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8323cadbb89f3718eeacf246c5f3cec67abfa56b8c1aac385744ffc7a359711c
title: Global Search in Consumer Goods Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_global_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_global_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ff7368ebf3a52b49d800ddc0b3862ae4272847b725dab16e661396b6a7d708d
description: Quickly find specific records or fields in the object such as visits, retail stores, customer tasks, and more on the Consumer Goods Cloud desktop app.
products:
  - Consumer Goods
release: "264"
---
# Global Search in Consumer Goods Cloud

Quickly find specific records or fields in the object such as visits, retail stores, customer tasks, and more on the Consumer Goods Cloud desktop app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## What can you search?

- Search for records in searchable objects and access them from the right panel of the search page.
- To search from an object, either pick an object from the search object list or the left panel.
- Search for specific fields within searchable objects.

## While you search

- If you search by using a name or description, records from all objects that contain the name or description are shown.
- While searching, provide a search term with at least two characters.
- If you search for data from a deleted record, no results are shown.
- If you recently created or updated the record, wait a few minutes for the record to be made searchable. If you can’t find your record after 15 minutes, contact your admin. See [Search for Records in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.basics_search_records_lex.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Global search follows the Salesforce Platform's sharing logic and the standard access checks of the Salesforce Platform apply. Your users can access only those records from global search that they have permission to view.

## Searchable Objects and Fields

Here’s the list of objects available for global search and specific fields you can search within each object.

 
| Object | Searchable Fields |
| --- | --- |
| Visit | Name, Note, Subject, Status Remark |
| Assessment Indicator Definition | Name, Description |
| Assessment Indicator Defined Value | Name |
| In Store Location | Description, Name |
| Address | Description |
| Promotion | Description, Name, Objective |
| Assessment Task Definition | Assessment Task Definition Description, Name |
| Retail Store KPI | Name |
| Retail Visit KPI | Name |
| Retail Store Group | Description, Name |
| Assortment | Description, Name |
| Delivery Task | Description, Name |
| Signature Task | Description, Name |
| Other Component Task | Description, Name |
| Assessment Task | Description, Name |

#### See Also

- [Customize Search with Search Manager](https://help.salesforce.com/s/articleView?id=ai.search_find_objects_fields.htm&language=en_US)
- [Best practices considerations when you use Global Search](https://help.salesforce.com/s/articleView?id=000383744&type=1&language=en_US)