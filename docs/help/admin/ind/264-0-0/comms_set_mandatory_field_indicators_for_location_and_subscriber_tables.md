---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8292752d645dffbc536defc01722f2dd1c1b408bf78b72df1ec30458e688ca16
title: Set Mandatory Field Indicators for Location and Subscriber Tables (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_mandatory_field_indicators_for_location_and_subscriber_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_mandatory_field_indicators_for_location_and_subscriber_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b6ea3cfd6f2f79199a576cec66feaac9b6cd7bb9687b1aeac1434c0de29deac
description: Mark essential fields in the Location and Subscriber tables in Enterprise Sales Management as mandatory. An asterisk (*) in a column header during inline record creation indicates a mandatory field.
products:
  - Communications
release: "264"
---
# Set Mandatory Field Indicators for Location and Subscriber Tables (Managed Package)

Mark essential fields in the Location and Subscriber tables in Enterprise Sales Management as mandatory. An asterisk (\*) in a column header during inline record creation indicates a mandatory field.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90697e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90697e81 ">To configure Location and Subscriber tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90697e81 ">Communications Cloud Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. In the list of objects, select **Quote Member**.
3. Click **Fields & Relationships**.
4. Click the label of the field that you want to make mandatory.
5. On the field's detail page, click **Edit**.
6. In the General Options section (or the section where the Required option appears for your field), select **Required**.
7. Save your changes.