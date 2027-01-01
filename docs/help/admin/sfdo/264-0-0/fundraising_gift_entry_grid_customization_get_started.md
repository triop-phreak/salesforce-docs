---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01bc153283c4de85a9ce6133fc026dca5972c2a33db7b6ad7efc8f9d06cac17b
title: Get Started with Gift Entry Grid Customization in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_gift_entry_grid_customization_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_gift_entry_grid_customization_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7b9fd7cf79b2135294684d0447ae0d46b37bdfeb5a729468f435927b8a8c0fb
description: Custom Lightning web components must meet specific requirements before the Gift Entry Grid can use them as post-processing modals, column modals, or column components.
products:
  - Nonprofit
release: "264"
---
# Get Started with Gift Entry Grid Customization in Nonprofit

Custom Lightning web components must meet specific requirements before the Gift Entry Grid can use them as post-processing modals, column modals, or column components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21575e39">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d21575e39 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d21575e39 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions with Nonprofit Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

The Gift Entry Grid supports custom Lightning web components in these areas:

- Post-processing modal for single gift entry
- Column modals
- Cell Display component on the Component column type
- Cell Edit component on the Component column type

To make a Lightning web component available in the Gift Entry Grid, make sure its `js-meta.xml` file meets these requirements:

- Set `<isExposed>` to true.
- No configured components.

Use this example as a guide to set up a `js-meta.xml` file:

```
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>66.0</apiVersion>
    <isExposed>true</isExposed>
    <masterLabel>Gift Entry Tribute Post Save</masterLabel>
    <description>Creates a GiftTribute record as a post-processing step for Single Gift Entry</description>
</LightningComponentBundle>
```