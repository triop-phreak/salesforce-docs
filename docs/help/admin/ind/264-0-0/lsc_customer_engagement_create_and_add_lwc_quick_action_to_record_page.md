---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5364d0a96eefe5edcba5e080a705e301be7178cc15a95257bde44af9c25f3c21
title: Create and Add an LWC Quick Action to a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_create_and_add_lwc_quick_action_to_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_and_add_lwc_quick_action_to_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53249929a1e3a20e6a68b59427763b38ebcaaff4fd7d383de536fe82bc3fbddd
description: Make your custom functionality available from the Quick Action menu of a record page by creating and adding the custom quick action to the record page.
products:
  - Life Sciences
release: "264"
---
# Create and Add an LWC Quick Action to a Record Page

Make your custom functionality available from the Quick Action menu of a record page by creating and adding the custom quick action to the record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

1. Create a mobile-ready custom LWC component.
2. Ensure the lightning\_\_RecordAction target is defined in the configuration file of the custom LWC. Look for the file ending with `.js-meta.xml`.
3. Create a quick action of type Lightning Web Component using the LWC component.
    1. From Setup, in the Quick Find box, find and select **Object Manager**.
    2. Search for and select the target object.
    3. Select **Buttons, Links, and Actions**, and then select **New Action**.
    4. For Action Type, select **Lightning Web Component**.
    5. Select the mobile-ready custom LWC component.
    6. Give a label for the quick action.
4. Add the quick action to a record page.
    1. From Setup, in the Quick Find box, find and select **Object Manager**.
    2. Search for and select the object you want to edit.
    3. Select **Page Layouts**, and then select the page layout you want to edit.
    4. From the palette, select **Mobile & Lightning Actions**.
    5. Drag the desired quick action to the Salesforce Mobile and Lightning Experience Actions section.
    6. Save the page layout.

#### See Also

- [Create Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-introduction.html)
- [Configure a Component for Lightning App Builder](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-app-builder.html)
- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US)