---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84f40adc14897da4ab9552af8b3c2212ade79adb69c045fb4f01c51fa0764e38
title: Customize the Promotion Drilldown Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/customize_tactic_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.customize_tactic_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 917e24e107d53d6ac3b172b1d2c0671aba411822a6ef9764895f07f906774083
description: Show different fields in the Promotion Drilldown Lightning Web Component for different tactic record types and sales organizations.
products:
  - Consumer Goods
release: "264"
---
# Customize the Promotion Drilldown Component

Show different fields in the Promotion Drilldown Lightning Web Component for different tactic record types and sales organizations.

### Required Editions

Create different tactic field sets to show different fields for different tactic record types and sales organizations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for tactics, go to **Field Sets**.
2. To create a field set, click **New**.
3. Enter the name of the field set depending on the record type and sales organization.
    
    If the field set doesn't adhere to a naming convention, the default fields are shown for the tactic.
    
    Use either of these naming conventions for the tactic field sets.
    
    - To show fields for a specific record type and sales organization, use Drilldown\_<Tactic Record Type API Name>\_<Sales Org>.
    - To show fields for a specific record type, use Drilldown\_<Tactic Record Type API Name>.
    - To show fields for a specific sales organization, use Drilldown\_<Sales Org>.
    - To show fields not specific to a record type or sales organization, use Drilldown.
4. Add up to 12 fields that you want to show in the Promotion Drilldown component.
    
    You can’t show formula fields, lookup/master-detail fields, or fields from referenced SObject records.
5. Save the field set.