---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e14fc02349913771518dbdbff1070c2eda885bf39a29de71335f61cbb1727929
title: Set Up a Chat Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_templates_chat.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_chat.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b484a930b6bc01f61489ee646af5b07f9859e643a7f17c4431ed08efcb199c58
description: Create and assign Point of Sale custom chat layouts to enhance user interaction with brand specialists to find the right products. Easily edit and test layouts to ensure a seamless and engaging chat experience for users.
products:
  - Commerce
release: "264"
---
# Set Up a Chat Layout

Create and assign Point of Sale custom chat layouts to enhance user interaction with brand specialists to find the right products. Easily edit and test layouts to ensure a seamless and engaging chat experience for users.

## Create a Chat Layout

To create a Chat Layout:

1. In CMS, go to **Layouts** | **Layout Settings** | **Chat**.
2. Click **CREATE NEW**.

## Assign a Chat Layout to an App Config

To associate a Chat Layout with an app config:

1. Click **EDIT CONFIG**.
2. Go to **ADVANCED** | **CHAT LAYOUTS**.
3. Select the chat layout name from the dropdown.
4. Click **SAVE**.

## Edit a Chat Layout

To edit the Chat Layout that is associated with an app config:

1. Click **EDIT CONFIG**.
2. Go to **ADVANCED** | **CHAT LAYOUTS**.
3. Click the Edit icon next to the chat layout name.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note To view, edit, or create chat layouts go to **Layout Pages** | **Layout Settings** | **Chat**.

## Test Changes

After saving changes to the app config or chat layout, the changes are visible after relaunching the app. To test changes without affecting production, use a test app config that is linked to a test chat layout.

1. Save app config or chat layout.
2. Relaunch app.
3. Go to the chat screen.