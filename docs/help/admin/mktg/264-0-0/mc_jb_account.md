---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0d2798ecc118b0fc79152961b696b839b5d50ce1cb1642c0bfcb0b511a0290c
title: Create or Update an Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a31ab7bfff5f70e4be7c9a23110dc8ff42fed8599825089dbcd10b1775544936
description: Although the deprecated Account activity can appear in old journeys, it’s no longer an option for new journey activities. Instead, use the Object, Campaign, or Convert Lead activity when creating journeys. The Account activity creates an account for each Marketing Cloud Engagement contact or updates an existing account using its account ID or a Marketing Cloud Engagement attribute corresponding to that field.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create or Update an Account

Although the deprecated Account activity can appear in old journeys, it’s no longer an option for new journey activities. Instead, use the Object, Campaign, or Convert Lead activity when creating journeys. The Account activity creates an account for each Marketing Cloud Engagement contact or updates an existing account using its account ID or a Marketing Cloud Engagement attribute corresponding to that field.

1. Drag the account activity from the canvas activities pane onto the canvas.
2. Hover over the account activity icon on the canvas.
3. To rename the activity, click **Account**.
4. Click **Configure**.
    
    Use Create or Update to choose to create a Sales or Service Cloud account if no existing account can be identified using Marketing Cloud Engagement attributes. When a Sales or Service Cloud account is identified using the Marketing Cloud Engagement attribute that you designate, the account record is updated.
    
    Use Create Only to create a Sales or Service Cloud account record for each Marketing Cloud Engagement contact that reaches the activity.
5. In the Account Management section, follow these instructions.
    1. To find the Marketing Cloud attribute that’s used to identify the desired Sales and Service Cloud account to update, type a value in the Search field.
    2. Alternately, scroll through the attribute groups shown. Click the attribute group that contains the desired value, then scroll down to locate the value.
    3. Drag the Marketing Cloud attribute whose value matches a value on your existing Sales and Service Cloud account record field and can be used to identify the correct record.
    4. Only one Marketing Cloud attribute can be mapped to a Sales and Service Cloud account record field.
    5. To select the type of account record field desired, use the dropdown menu next to the Sales and Service Cloud search field.
6. Scroll down to designate what happens if more than one account match is found.
7. Select Assignment Rules if the active assignment rule must be observed.
8. Click **Next**.
9. To locate a specific attribute, click an attribute group in the Marketing Cloud column. Hover over the name of the data extension to view its path.
10. Drag a Marketing Cloud Engagement attribute to the Sales or Service Cloud account value it populates.
11. To select the type of account record field desired, use the dropdown menu next to the Sales and Service Cloud search field.
12. Use **Hide Defined Fields** to show only fields that haven’t been matched to a Marketing Cloud Engagement attribute.
13. Use the Set Fixed Values option when the same value must be added to each Sales or Service Cloud account record when an account is created by this activity. To display mapped fields, click **Map Fields**.
14. Click **Next**.
15. Use the Set Update Options screen to choose how to update the fields mapped on the previous step. The update options available are Always Overwrite, Overwrite (Existing Value Present), and Overwrite (Existing Value Not Present). Make a selection for each mapped field.
16. Click **Next**.
17. To amend the selections made on Steps 1–3, click **Back**.
18. Click **Done**.