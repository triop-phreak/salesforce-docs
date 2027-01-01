---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77e9007440d4362097c8daa8e7531d23687a90ccc9f1f6eb503968280448aae1
title: Make the Identity Verification Flow Available to Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_make_the_identity_verification_flow_available_to_agents_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_make_the_identity_verification_flow_available_to_agents_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 581f1659caf25af1aa27a873ff6ae66e1c188e3368d4009e4e50eed7559aa44c
description: To enable your call center agents to perform identity verification, make the flow available to them. Create an Engagement Interaction Lightning record page and then add the flow to the Engagement Interaction Lightning record page.
products:
  - Insurance
release: "264"
---
# Make the Identity Verification Flow Available to Agents

To enable your call center agents to perform identity verification, make the flow available to them. Create an Engagement Interaction Lightning record page and then add the flow to the Engagement Interaction Lightning record page.

1. From Setup Home, in the Quick Find box, enter `Lightning App Builder`, and then select **Lightning App Builder**.
2. Click **New**.
3. In Create a New Lightning Page, select **Record Page** and click **Next**.
4. Enter a label and select the **Engagement Interaction** object for the new Lightning record page.
5. Click **Save**.
6. Select a page template and click **Finish**.
    
    The No Data for this Object window appears, which says that the selected object has no records. That’s fine. Engagement Interaction records are auto-created at runtime.
7. Read the message and then close the window.
8. Drop the Flow component on the page.
9. Select the relevant flow in the Flow field.
10. In the attributes panel, select **Pass record ID into this variable**.
11. Save and activate your changes.
12. Close Flow Builder.