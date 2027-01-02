---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38fcd7d4da3a33d4bfe8bed4ceec93cc08378b084271c24804c9d0067eb35b8b
title: Test Harness Drafts Tab
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-harness-app/dx-harness-app-ux-drafts.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-ux-drafts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 524e21bf795f6c2fca7af017f148ed473852f05c26dfbea5db75fa2b69ddd0bc
products:
  - Mobile App
---

# Test Harness Drafts Tab

**important:** The LWC Offline Test Harness app is being retired. Salesforce no longer supports Test Harness or releases updates or bug fixes for it. To preview, test, and debug your mobile Lightning web components, use virtual device builds of the Salesforce mobile app or Salesforce Field Service. See [Preview Components in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/dx-mobile-previews/dx-mobile-previews-salesforce-app.md) and [Debug Your Components with Virtual Device Builds](https://developer.salesforce.com/docs/platform/mobile-offline/dx-debug-mobile-components.md).

The Drafts tab of the Test Harness app is a developer-centric tool for controlling and examining the contents of the Offline Queue, including drafts you’ve created while offline.

The **Drafts** tab displays the **Draft Control** card at the top, and then a list of the drafts currently in the Offline Queue. Tap a draft item to see the JSON data representation of the draft.

![Drafts tab of the Test Harness app, showing Offline Queue management tools, and the contents of the queue](https://developer.salesforce.com/media/mobile-offline/dx_harness_drafts_tab.png)

![Draft item view showing the JSON representation of a draft operation](https://developer.salesforce.com/media/mobile-offline/dx_harness_draft_item.png)

**Draft Control**. As a result, you can perform actions when online, such as creating or editing a record, and give you a chance to inspect the results before they’re uploaded to the Salesforce service. With the **Draft Control** card, you can only start and stop the queue and see how many drafts are waiting in the queue.

The Test Harness app starts with the Offline Queue in a paused state. Drafts that you create while the queue is paused wait in the Offline Queue until you tap **Start Queue**. When the queue is running, the button label changes to **Stop Queue**. If an error occurs while uploading a draft, the queue is paused automatically. Once the queue is empty, it returns to a paused state.

Draft records in the Offline Queue are listed in the order they were created. They are local-only data, until you start the Offline Queue to upload the draft records to the Salesforce service.

Each item in the list can be more correctly described as representing a draft operation, or instructions for applying changes, either to create a new record or modify an existing one. The representation therefore includes details of what the operation is, and data for the record before and after the operation is applied.

**note:** Documentation regarding the format and interpretation of draft records is forthcoming.

The **Edit** menu allows you to **Copy** the JSON representation of the draft into your clipboard. Copying can be useful for pasting into a code editor for detailed examination. You can also **Delete** the draft from the queue.
