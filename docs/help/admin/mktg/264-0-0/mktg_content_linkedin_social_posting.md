---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d7779fd49878c7537679f5053893f94393068936ae0f62a7c252e958e0020ce
title: Create a LinkedIn Post
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_linkedin_social_posting.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_linkedin_social_posting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 983339b447ec490718f5c38e72eee19062be22ec33a9d16258f23ffa38b2cce8
description: Marketers can publish content directly to their connected LinkedIn account directly in Marketing Cloud Next.
products:
  - Marketing
release: "264"
---
# Create a LinkedIn Post

Marketers can publish content directly to their connected LinkedIn account directly in Marketing Cloud Next.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

## One-Time Admin Setup

To use this feature, users need the permissions to manage connected LinkedIn accounts. Before you start, ask your admin to add the Social Posts related list to the campaigns object.

1. Go to the Campaigns Layout page in Object Manager.
2. Find the Related List section, and then drag the **Social Posts** list to a section.
3. Save your work.

## Schedule LinkedIn Posts

Before creating posts, connect your LinkedIn account.

1. From a campaign record, find the Social Posts related list and click **Manage Connections**.
2. Review the list of available social media accounts.
3. Click **Connect to LinkedIn**.
4. Log in to your personal LinkedIn account, and then confirm external access.
5. To edit your post, click **Add Social Posts** in the Social Posts related list on a campaign record.
6. Select a LinkedIn account from the dropdown.
7. Enter a **Post Name** and the **Post Body**.
8. Select your publishing preference.
    - **Publish Now**: The app publishes the post immediately.
    - **Schedule**: Select a future date and time.
9. Click **Schedule Post**.