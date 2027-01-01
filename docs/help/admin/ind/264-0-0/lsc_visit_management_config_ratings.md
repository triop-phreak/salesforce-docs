---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f2134e87172eaee769e688cba20ad3014bfc065b44af1aee4db7aa7ccc62b68
title: Configure Ratings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_ratings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_ratings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b722465ec37bf5ce693894705fc02ca91ce5c95dc32862293d0e50f9a7576152
description: Configure visit ratings so field users can view and update account ratings directly from the visit record.
products:
  - Life Sciences
release: "264"
---
# Configure Ratings

Configure visit ratings so field users can view and update account ratings directly from the visit record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d89055e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89055e70 ">Modify the Visit record page in Lightning App Builder to add the Ratings
              component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89055e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Make sure that ratings data is set up and the Ratings tab layout is configured on the account profile.

1. From **Setup**, in **Lightning App Builder**, edit the Visit record page.
2. Add a tab labeled **Ratings**.
3. Drag the **Ratings** custom component into the new tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The component automatically shows the ratings applicable to the primary account based on the user's territory and permissions.