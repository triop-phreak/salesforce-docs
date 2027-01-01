---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f78da79dc187a396c2b4791906b4343148c00e4f424cf65a37cc3c0e9615a94
title: Create a Segmentation Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_segmentation_rules_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_segmentation_rules_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43236e17f59ca1dad6ec4750c324e1a7613c2fa4e8238b3c3df37b270c5307d4
description: Create a segmentation rule to run a one-time segmentation action on prospects that meet your criteria.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create a Segmentation Rule

Create a segmentation rule to run a one-time segmentation action on prospects that meet your criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68915e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68915e56 ">to create a segmentation rule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68915e56 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Segmentation Rules page.
    - In Account Engagement, select **Marketing** | **Segmentation** | **Rules**.
    - In the Lightning app, select **Prospects** and then **Segmentation** | **Rules**.
2. Click **\+ Add Segmentation Rule**.
3. Name the rule.
4. Select a match type.
    
    - **Match All**—Prospect must meet all criteria to match.
    - **Match Any**—Prospect must meet at least one rule to match.
5. In the Rules section, to add individual criteria, click **\+ Add new rule**. To add sets of criteria, click **\+ Add new rule group**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)
    
    Note Separate criteria with a semicolon (;). The text field has a limit of 255 characters.
6. To confirm that your rule runs as expected, click **Preview**.
7. When you’re ready to run the rule, click **Run Segmentation**.