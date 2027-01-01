---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcb5ffcdc906f9df38da8f3c029a86cb2436af75dbb76300bfa6b70c4f5d3b7a
title: Create a Custom URL Field for Quote Member (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_custom_url_field_for_quote_member.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_custom_url_field_for_quote_member.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d0d34c5e74a5129ed30c040fb0b6c0c58e5bfb61e45a6086fc831189eaa8f79
description: To store and display clickable links in Location or Subscriber tables within Enterprise Sales Management, create a custom field of the URL data type on the Quote Member object.
products:
  - Communications
release: "264"
---
# Create a Custom URL Field for Quote Member (Managed Package)

To store and display clickable links in Location or Subscriber tables within Enterprise Sales Management, create a custom field of the URL data type on the Quote Member object.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98952e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98952e82 ">To configure Location and Subscriber tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98952e82 ">Communications Cloud Admin</td>

          </tr>
        </tbody>
      </table>

Make sure that you have the necessary administrative permissions to access Object Manager and create custom fields.

To use links in your Location or Subscriber tables, you first need a dedicated URL field on the Quote Member object.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. In the list of objects, select **Quote Member**.
3. Click **Fields & Relationships**, and then click **New**.
4. Select **URL** as the data type, and click **Next**.
5. Enter the field details, and click **Next**.
    
    The name given in the Field Label appears as the common link text for all URLs.
6. Configure field-level security as needed for your users, and click **Next**.
7. Choose the page layouts that you want to add this field to, and save your changes.