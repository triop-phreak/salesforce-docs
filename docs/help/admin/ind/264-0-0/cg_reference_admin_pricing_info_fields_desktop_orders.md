---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63f93c54e176e65b28487bc625702ed979cb6a251294004a5c5324ab916316f8
title: Pricing Fields Persisted for Desktop Orders (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_pricing_info_fields_desktop_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_pricing_info_fields_desktop_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08bd5694bee0d4efce1335d0fb0dea6cc66f491901cb2cf980940c3587e37a5f
description: The Penny Perfect Pricing (PPP) engine pricing fields are saved to the database for consumption in the desktop order experience. Based on the calculation schema, these values are calculated by PPP engine.
products:
  - Consumer Goods
release: "264"
---
# Pricing Fields Persisted for Desktop Orders (Enhanced Model)

The Penny Perfect Pricing (PPP) engine pricing fields are saved to the database for consumption in the desktop order experience. Based on the calculation schema, these values are calculated by PPP engine.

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

## Pricing Information Fields for Order Header

Here’s a list of saved pricing information fields for the order header. It also indicates whether the field is newly saved starting Winter ’26.

  
| Field Label | API Name | Existing or Newly Saved Starting Winter ’26 |
| --- | --- | --- |
| Gross Total Value | Gross\_Total\_Value\_\_c | Existing |
| Gross Total Value Receipt | Gross\_Total\_Value\_Receipt\_\_c | Existing |
| Total Value | Total\_Value\_\_c | Existing |
| Total Value Receipt | Value\_\_c | Existing |
| Merchandise Value Receipt | Merchandise\_Value\_Receipt\_\_c | New |
| Pricing Info 1 | Pricing\_Info\_1\_\_c | New |
| Pricing Info 2 | Pricing\_Info\_2\_\_c | New |
| Pricing Info 3 | Pricing\_Info\_3\_\_c | New |
| Pricing Info 4 | Pricing\_Info\_4\_\_c | New |
| Pricing Info 5 | Pricing\_Info\_5\_\_c | New |
| Pricing Info 6 | Pricing\_Info\_6\_\_c | New |
| Pricing Info 7 | Pricing\_Info\_7\_\_c | New |
| Pricing Info 8 | Pricing\_Info\_8\_\_c | New |
| Pricing Info 9 | Pricing\_Info\_9\_\_c | New |
| Pricing Info 10 | Pricing\_Info\_10\_\_c | New |

## Pricing Information Fields for Order Items

Here’s a list of saved pricing information fields for the order items. It also indicates whether the field is newly saved starting Winter ’26.

  
| Field Label | API Name | Existing or Newly Saved Starting Winter ’26 |
| --- | --- | --- |
| Base Price | Base\_Price\_\_c | Existing |
| Value | Value\_\_c | Existing |
| Special Price Receipt | Special\_Price\_Receipt\_\_c | Existing |
| Price | Price\_\_c | New |
| Special Price | Special\_Price\_\_c | New |
| Price Receipt | Price\_Receipt\_\_c | New |
| Value Receipt | Value\_Receipt\_\_c | New |
| Base Price Receipt | Base\_Price\_Receipt\_\_c | New |
| Gross Value Receipt | Gross\_Value\_Receipt\_\_c | New |
| Pricing Info 1 | Pricing\_Info\_1\_\_c | New |
| Pricing Info 2 | Pricing\_Info\_2\_\_c | New |
| Pricing Info 3 | Pricing\_Info\_3\_\_c | New |
| Pricing Info 4 | Pricing\_Info\_4\_\_c | New |
| Pricing Info 5 | Pricing\_Info\_5\_\_c | New |
| Pricing Info 6 | Pricing\_Info\_6\_\_c | New |
| Pricing Info 7 | Pricing\_Info\_7\_\_c | New |
| Pricing Info 8 | Pricing\_Info\_8\_\_c | New |
| Pricing Info 9 | Pricing\_Info\_9\_\_c | New |
| Pricing Info 10 | Pricing\_Info\_10\_\_c | New |