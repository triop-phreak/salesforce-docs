---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a7ebc5003ab7224349a594203d7b6361c92f4531cdbe49f59d129f53dc23431
title: Next Best Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_next_best_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05337115a1cfc887209a657857ff0ec0fa3a4484d2b7f8af34452a9d1d3d8dcf
description: Next Best Message provides tailored and relevant messages for each product associated with an account. These recommendations are dynamically generated based on real-time data, allowing field sales teams to provide this information during visits with their customers.
products:
  - Life Sciences
release: "264"
---
# Next Best Message

Next Best Message provides tailored and relevant messages for each product associated with an account. These recommendations are dynamically generated based on real-time data, allowing field sales teams to provide this information during visits with their customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Configure Next Best Message data by using your own predictive model and loading the data into the Territory Account Product Message Score object.

Alternatively, you can create the records manually.

- Create a Territory Account Product Message Score record. Enter an Account, Product Guidance, Territory, Total Score, and Rank.
- For rationale, enter the Score Explainability Information in this format: {"metric": value}. Integer and String are the only accepted values. Here’s an example of Score Explainability Information in the correct format:
    
    ```
    {"Message Priority": "Top for this quarter",
                  "HCP Interest Level": "High interest shown",
                  "Recent Reaction": "Asked for clinical data",
                  "Messages sent this month": 4,
                  "Last Discussed": "Discussed on 08/10"}.
    ```

To make sure that users can see the recommended product messages in their territories, grant access to Territory Account Product Message Score records in one of these ways.

- Share Territory Account Product Message Score records with users manually.
- Create owner-based sharing rules for Territory Account Product Message Score. To specify which users' records are shared and the users who get access to the data, select Territories.