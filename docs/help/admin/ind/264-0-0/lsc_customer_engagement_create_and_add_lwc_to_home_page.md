---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e944c5e9ed9e03a65b5846d83fa27635a7e58ad85ca817887c7739e3b75f3a1
title: Create and Add an LWC to the Home Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_create_and_add_lwc_to_home_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_and_add_lwc_to_home_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c447d4e88f6d83f786fbe7e0f0ef44e3ef8961b1765fe9c3656bbfdf877b513
description: Give users global access to a custom feature from the Home page by creating and adding the custom LWC to the Home page.
products:
  - Life Sciences
release: "264"
---
# Create and Add an LWC to the Home Page

Give users global access to a custom feature from the Home page by creating and adding the custom LWC to the Home page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note We recommend that you add only one LSC app as an inline component on a home page. Adding multiple LSC apps to the same home page can cause the page renderer to work incorrectly.

1. Create a mobile-ready custom LWC component. Add lscMobileInline\_ as the prefix for the API name of the component.
2. In the configuration file of the custom LWC, define both the lightning\_\_HomePage and lightning\_\_UrlAddressable targets. Then, in the targetConfig for lightning\_\_HomePage, add the mobileHeight property of type Integer to control the component's height on mobile.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)
    
    Warning Both the lightning\_\_HomePage and lightning\_\_UrlAddressable targets are required for the component to render on the Life Sciences Cloud mobile Home page. If you define only lightning\_\_HomePage, the component doesn't render on mobile. Bind the mobileHeight property to the lightning\_\_HomePage targetConfig, not to a RecordPage targetConfig.
    
    ```
    <targets>
        <target>lightning__HomePage</target>
        <target>lightning__UrlAddressable</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__HomePage">
            <property name="mobileHeight" type="Integer" label="Mobile Height (px)" default="150"/>
        </targetConfig>
    </targetConfigs>
    ```
3. Edit the home page from Lightning App Builder.
4. Drag the LWC component from the Components panel to the desired section of the home page.
5. For the mobileHeight field, enter the desired pixel size. This field determines the height of the LWC component in the mobile app.
6. Save and activate the page.

#### See Also

- [Create Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-introduction.html)
- [Configure a Component for Lightning App Builder](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-app-builder.html)
- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US)