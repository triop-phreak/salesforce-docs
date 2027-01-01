---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc99da4e45d76c452c62e568a4ca0eae964ceabbe03bff2419fa037068f4b8eb
title: Set Field-Level Security for Case Source
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_enable_fls_case_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_enable_fls_case_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15cb040e82c10ffd82dfcc8be384459908d39df63b9315936335daf48f43bcfe
description: Give collections specialists read and edit access to Case Source field so they can create a case for a collection plan.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Field-Level Security for Case Source

Give collections specialists read and edit access to Case Source field so they can create a case for a collection plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6611e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6611e68 ">To set field-level security:</td>



            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6611e68 ">
              <p>Collections and Recovery Admin permission set</p>
              <p>AND</p>
              <p>Manage Profiles and Permission Sets permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click the profile that you want to set the field-level security for.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-collections-264-0-0-production-enus/c873fa26-14f1-4013-9662-5777288f330f/images/icon_tip.png)
    
    Tip Make sure that you update the field-level security for the collections specialists user profile. This profile is often used in managing collection plans and their related cases.
3. Go to the Field-Level Security section, locate the Case object, and click **View**.
4. Click **Edit**, and set the read and edit access for the Case Source field.
5. Save your changes.
6. Repeat these steps for all the profiles that you want to set the field-level security for.