---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b885678174671a4650421404c03d5cd61c45e02e3fa16a6e4b7cfe742628524e
title: Create and Add the Close Swarm Quick Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_create_and_add_close_swarm_quick_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_create_and_add_close_swarm_quick_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04021f68438e062c9a44a534ef6bf4576818cab2d05026222ea17c96085f3104
description: Create a quick action for the Close Swarm button that agents click to close a swarm on a given Salesforce object.
products:
  - Service Cloud
release: "264"
---
# Create and Add the Close Swarm Quick Action

Create a quick action for the Close Swarm button that agents click to close a swarm on a given Salesforce object.

1. From Setup, in Object Manager, find and select **Buttons, Links and Actions**, then click **New Action**.
2. Create a flow with these values:
    1. **Action Type**: Flow
    2. **Flow**: Finish Swarming
    3. **Label**: Close Swarm.
3. Click **Save**.
4. From **Setup**, in **Object Manager**, find and select the **Page Layout** for the object you want to add the quick action button to.
5. In the layout editor, click **Mobile & Lightning Actions** from the palette.
6. Find the **Close Swarm** action, then drag it into the **Salesforce Mobile and Lightning Experience Actions** section of the layout.
7. Save your work.

You can verify the presence of the quick action button in your page layout by going to your record page layout and clicking the dropdown menu.

![Case record actions menu with Close Swarm highlighted in the dropdown next to the New Swarm button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/service_agentic_swarming_quick_action.png)