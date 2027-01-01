---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5220bafb81e8107a98730c8fe93f2914248fe01bc48698ed6bc96615f6d5489
title: Create an Invitation URL Prefix for Community Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_create_invitation_url_prefix.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_create_invitation_url_prefix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 584c32a7ba78d70622f242d47d1bd4238bab653d8471a93358c01d1109658d52
description: To generate an appointment invitation URL, create a URL prefix first. Then enter the URL prefix in the InvitationURLPrefix flow variable of the Select Service Appointment Time flow screen component.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create an Invitation URL Prefix for Community Sites

To generate an appointment invitation URL, create a URL prefix first. Then enter the URL prefix in the InvitationURLPrefix flow variable of the Select Service Appointment Time flow screen component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Ensure that you’ve created a flow page and configured the Book Appointment from Invitation flow for your site. To pass the invitation key to the flow, when you configure the flow, enter {!invitationKey} in the invitationKey field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note Ensure that the flow is added to the Content section of the flow page. Otherwise, the value of the invitationKey field doesn’t pass to the site URL.

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. On the All Sites page, click **Builder** next to the community site for which you want to generate the invitation URL.
3. In Experience Builder, click the settings icon (![Page settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_page_settings_icon.png)).
4. From the General settings page, copy and then paste the published URL in a text editor.
    
    ![Published URL from General Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_create_url_published_url.png)
5. From the Properties settings of your page, copy the base URL from the URL field and paste it after the published URL in the text editor.
    
    ![Base URL from Properties page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_create_url_base_url.png)
6. Replace :flowName with the API name of the configured Book Appointment from Invitation flow.
    
    Book\_appointment\_from\_invitation\_for\_partners
    
    The Invitation URL prefix is created. For example: https://fscmaster-community-1566ca07-17009514c99.force.com/FSCCommunity/s/book-appointment-from-invitation/Book\_appointment\_from\_invitation\_for\_partners

#### See Also

- [Flow Screen Component: Select Service Appointment Time](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_srvc_appt_time.htm&release=264.0.0&type=5 "Enables users to select a service appointment time.")