---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc2cb5540111a1afa88020b6d768ae7a6f8b01864b6fb5b53043a21c6776bb06
title: Create a Dynamic List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_segmentation_create_dynamic_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_segmentation_create_dynamic_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29ef1fda80c4ffe6e53d045057ccca42f7f7e8f58363f1f36545bb345ea23510
description: A rule-based dynamic list automatically adds prospects when they match the criteria and removes them when they don’t.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create a Dynamic List

A rule-based dynamic list automatically adds prospects when they match the criteria and removes them when they don’t.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Account Engagement Administrator or Marketing role</span></td></tr></tbody></table>

1. Open the Lists page.
    - In Account Engagement, select **Marketing** | **Segmentation** | **Lists**.
    - In the Lightning app, select **Prospects**, and then **Segmentation** | **Segmentation Lists**.
2. Click **\+ Add List**.
3. Name the list.
4. Select other options as needed.
    1. To use the list for internal testing, select **Email Test List**
    2. To remove the list from tables and picklists but continue using it for automation, pick an Archive Date.
    3. To make the list available in the Email Preference Center, select **Public List**.
5. Select **Dynamic List**.
6. Click **Set Rules**.
7. Select a match type.
    1. **Match All**—Prospect must meet all criteria to match.
    2. **Match Any**—Prospect must meet at least one rule to match.
8. To add individual criteria, click **\+ Add new rule**. To add sets of criteria, click **\+ Add new rule group**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)
    
    Note Separate criteria with a semicolon (;). The text field has a limit of 255 characters.
9. To confirm that your dynamic list populates as expected, click **Preview**.
10. When you’re ready to populate the list, click **Run Rules**.