---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c90f5b1b50fcdb1277c10d6265e1753f3344b06303e29cc0ea3babb342d735d0
title: Map Direct and Reverse Affiliation Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_map_direct_and_reverse_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_map_direct_and_reverse_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dff089069d999af26964c6dda068efce4548e30284968e0d8414b1b368d142a
description: Simplify relationship management by automatically creating a reverse role for every direct role you define. For instance, when you map a healthcare professional (HCP) as an employee of a healthcare organization (HCO), Life Sciences Cloud automatically creates the reverse relationship, designating the HCO as the HCP's Employer. This automation eliminates manual inverse entries and ensures consistent, efficient relationship management.
products:
  - Life Sciences
release: "264"
---
# Map Direct and Reverse Affiliation Roles

Simplify relationship management by automatically creating a reverse role for every direct role you define. For instance, when you map a healthcare professional (HCP) as an employee of a healthcare organization (HCO), Life Sciences Cloud automatically creates the reverse relationship, designating the HCO as the HCP's Employer. This automation eliminates manual inverse entries and ensures consistent, efficient relationship management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d247809e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247809e66 ">To access account management settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247809e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisite: [Picklist Values Customization for Affiliations](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_customize_picklist_values.htm&release=264.0.0&type=5 "To make it easier for your sales rep to select the appropriate options, customize the picklist values for fields in the Provider Affiliation object.").

Reverse Affiliations are only created if the Influence Type field on the Provider Affiliation object is selected as either Unidirectional, Bidirectional, or Neutral.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Account Management**, and then select **Affiliation Reverse Role Mapping**.
3. Click **New**.
4. Enter a name.
5. Select a direct role.
6. Select a reversed role.
7. Save your changes.