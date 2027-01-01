---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0525b350781c7fb690e822b2a5b69c8840ca26387f6ebc114a507d81c4e24978
title: Add AI Relationship Research to Lightning Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/airr_add_to_record_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.airr_add_to_record_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 167851b25284afe75d8883929b7690e55d9b76cacf4f2f29e511729c58a4f2c0
description: After you configure AI Relationship Research, add the relationship graph component to the Lightning Record Pages where your users work.
products:
  - Cross Cloud
release: "264"
---
# Add AI Relationship Research to Lightning Record Pages

After you configure AI Relationship Research, add the relationship graph component to the Lightning Record Pages where your users work.

 
| Permission | Required for |
| --- | --- |
| AI Relationship Research User | Edit Lightning Record Pages |

1. From Setup, in the Quick Find box, enter Lightning App Builder, then select **Lightning App Builder**.
2. Select the Lightning Record Page you want to edit, then select **Edit Page**.
3. In the component panel on the left, search for and select **AI Relationship Research**.
4. Drag the **AI Relationship Research** component to the position on the page where you want it to appear.
5. In the component properties panel on the right, from the **Configuration Name** list, select the AI Relationship Research configuration you activated.
6. Click **Save**, then click **Activate** if the page is not already active.

After adding the component, open a record of the type you selected as an anchor object. The AI Relationship Research component appears on the page. Click **Start Research** to run your first insight generation and confirm the component is configured correctly.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-ai_relationship_research-264-0-0-production-enus/5f4d7123-3cc7-401a-9150-940c0b1a9b40/images/icon_tip.png)

Tip Add the AI Relationship Research component to the pages your users visit most frequently during deal management, typically the Opportunity, Contact, and Account record pages. You can add the component to multiple pages using different configurations.