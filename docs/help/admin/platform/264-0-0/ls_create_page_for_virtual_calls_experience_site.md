---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 163611df2e2fc72f573099375095ccc3901ecdf445f8b025aadd0285aefdff57
title: Create Pages for Virtual Calls on Your Experience Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_create_page_for_virtual_calls_experience_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_create_page_for_virtual_calls_experience_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70372f72f59f979094d20e927d30cc8c18bb7ddaa36fced90536f3f4b2378eec
description: Add two separate pages to your Experience site to add the two components that Virtual Calls needs.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create Pages for Virtual Calls on Your Experience Site

Add two separate pages to your Experience site to add the two components that Virtual Calls needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter All Site, and then select **All Sites**.
2. Click **Builder** next to the site that you want to add pages to.
3. To add the Video Call component to a new page:
    1. Open the Pages menu on the top toolbar, and then click **New Page**.
        
        ![Create new page for experience site](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_exp_site_new_page.jpg)
    2. Click **Standard Page**, and then click **New Blank Page**.
    3. Select a layout, and then click **Next**.
    4. Enter a name, such as Video and a URL, such as video-calls.
    5. Enter an API Name, such as Video\_Calls\_c, and then click **Create**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
        
        Note If you don’t specify an API name, Salesforce assigns one by using the name that you entered. You can find the name used in the properties of the page.
    6. In the Builder, click **Components** ![components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_exp_site_components_icon.jpg), and then drag the **Video Call** component onto your page.
4. To add the My Appointments component to a new page:
    1. Open the Pages menu on the top toolbar, and then click **New Page**.
    2. Click **Standard Page**, and then click **New Blank Page**.
    3. Select a layout, and then click **Next**.
    4. Enter a name, such as My Appointments and a URL, such as my-appointments.
    5. Enter an API Name, and then click **Create**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
        
        Note If you don’t specify an API name, Salesforce assigns one by using the name that you entered. You can find the name used in the properties of the page.
    6. In the Builder, click **Components** ![components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_exp_site_components_icon.jpg), and then drag the **My Appointments** component onto your page.
5. Click **Publish** twice, and then click **Got It**.