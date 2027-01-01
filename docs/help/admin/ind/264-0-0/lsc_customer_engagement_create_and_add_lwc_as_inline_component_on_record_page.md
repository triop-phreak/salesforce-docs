---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74dcfa0a5e5610dcc6678f6fbb6dd713fbf1bd7ed9ff2312fba60898ea899f01
title: Create and Add an LWC as an Inline Component on a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_create_and_add_lwc_as_inline_component_on_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_and_add_lwc_as_inline_component_on_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 123518eb0ddeeabeec54dba3e20eec1ba61d42acf232719237515e18d6061fa8
description: Make your custom Life Sciences Cloud (LSC) apps accessible to users directly from a record page alongside native components in the Life Sciences Cloud mobile app. Create a custom Lightning web component (LWC) and add it to the record page as an inline component.
products:
  - Life Sciences
release: "264"
---
# Create and Add an LWC as an Inline Component on a Record Page

Make your custom Life Sciences Cloud (LSC) apps accessible to users directly from a record page alongside native components in the Life Sciences Cloud mobile app. Create a custom Lightning web component (LWC) and add it to the record page as an inline component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note We recommend that you add only one LSC app as an inline component on the Home Page and on each tab in a Lightning record page. Adding multiple LSC apps to the same page or tab can cause page rendering issues.

1. Create a mobile-ready custom LWC component. Add lscMobileInline\_ as the prefix for the API name of the component.
2. Ensure that the lightning\_\_RecordAction and lightning\_\_RecordPage targets are defined in the configuration file of the custom LWC. Additionally, the mobileHeight property of type Integer must be added to RecordPage targetConfig.
3. Add the LWC to the record page.
    1. From the Setup menu on a record page, select **Edit Page**.
    2. Drag the LWC component from the Components panel to the desired section of the page.
    3. For the mobileHeight field, enter the desired pixel size. This field determines the height of the LWC component in the mobile app.
    4. Save and activate the page.
4. Pass the recordId and SobjectName of the record as context to the LWC using a quick action.
    1. Create a quick action of type Lightning Web Component using the LWC component that was added to the record page in step 3.
        
        This quick action is used to pass the record's context to the custom LWC. To prevent the component from appearing as both a button in the quick action menu and an Inline element, the LSC App hides quick actions with the `lscMobileInline_` prefix.
    2. From Setup, in the Quick Find box, find and select **Object Manager**.
    3. Search for and select the object.
    4. Select **Page Layouts**, and then select the page layout you want to edit.
    5. From the palette, select **Mobile & Lightning Actions**.
    6. Drag the desired quick action to the Salesforce Mobile and Lightning Experience Actions section.
    7. Save the page layout.

#### See Also

- [Create Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-introduction.html)
- [Configure a Component for Lightning App Builder](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-app-builder.html)
- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US)