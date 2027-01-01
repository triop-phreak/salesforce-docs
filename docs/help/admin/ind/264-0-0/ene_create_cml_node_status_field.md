---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a86a8d0cf4984f65dab25c3063888d03aec10e48208733ec0aad628e9df1f99
title: Create the Constraint Engine Node Status Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_create_cml_node_status_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_create_cml_node_status_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a1b399a259a325d209d5038e04863c8b2d0d0d78fa3277905f86c80563e0c4c
description: Create the node status field on the Quote Line Item and Order Product objects and configure the field-level security.
products:
  - Energy and Utilities
release: "264"
---
# Create the Constraint Engine Node Status Field

Create the node status field on the Quote Line Item and Order Product objects and configure the field-level security.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19607e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19607e70 ">To create user profiles and users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19607e70 ">Energy &amp; Utilities Cloud Features</td>

          </tr>
        </tbody>
      </table>

1. From **Setup**, go to the object management settings.
2. From the object management settings for Quote Line Item, go to **Fields & Relationships**.
3. Click **New**.
4. Select **Text Area (Long)**, and then click **Next**.
5. Enter Constraint Engine Node Status as the field label.
6. Enter 5000 as the length.
7. Enter ConstraintEngineNodeStatus as the field name.
8. Click **Next**.
9. Select the Visible and de-select Read-Only for profiles that require CML rules. (**System Administrator** and **Energy Utilities Sales User**)
10. Click **Next**.
11. For the profiles whose users use Constraint Rules Engine, make sure that the Read-Only option is deselected.
12. Click **Next**.
13. Deselect the page layouts, and save your changes.
14. Repeat the steps to create the ConstraintEngineNodeStatus field for the Order Product (OrderItem).