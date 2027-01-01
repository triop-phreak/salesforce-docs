---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e506766dc8c880394377f0f5124000ed3eaee8d4a49060bf51ac33c39849034
title: Add Customized Components to the Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_customized_components_to_the_site_649927.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_customized_components_to_the_site_649927.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c97095d864aa86aa4e4a51bd2dcf6ebb623de16129cddd272bee296dd80f8e10
description: When you customize Experience components (or create new ones), you need to add them to your experience site so your end users can see them.
products:
  - Insurance
release: "264"
---
# Add Customized Components to the Site

When you customize Experience components (or create new ones), you need to add them to your experience site so your end users can see them.

The highlighted area in this flow shows where you are in the process of customizing Experience components:

![Illustrates the component customization flow with the final step highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/customizeportalcomponents_addtocommunity.png)

Before You Begin:

- Customize the components you want to add to the experience site.
- In the FlexCards **Publish Options**, be sure **Community Page** is checked.
- Make sure that all the components you plan to add are activated.

1. Navigate to the **Experience Builder**.
2. In the menu at the top left, click to see the page structure. Choose the page you want to add the component to.
3. If you're replacing an out-of-the-box or old custom version of a component on this page, click the component, then click the tiny trash can icon on the top right of the component.
    
    The component is removed from the page.
4. On the left, click the Components icon.
5. In the search field, enter the name of the component you want to add.
    
    It'll be under **Custom Components**, and it will be the name that's displayed in the **Master Label** field in **Publish Options** on the FlexCard.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    This component is the LWC that's part of the Experience components you've customized.
6. Click the component and drag it onto the page where you want to see it.
7. Repeat steps 2-6 for each customized component you want to add to the site.

Your customized components appear in the site. To see them, click Preview in the upper right corner of the Builder.