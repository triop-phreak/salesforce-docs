---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65cd7dc43fdbaf50747511b5a21b57eb076067330806ad3071e53bc86feb53e2
title: Salesforce Voice License Transition and Mixed License Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_mixed_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_mixed_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75509884525654b3e63a04c1c01c259a0a1527ab9dec6ad47bcdbc6fcad11a33
description: Salesforce Voice offers flexible licensing options, which allows you to use multiple Voice licenses or transition to Service Max (formerly, Agentforce 1 Service Edition) from the Salesforce Voice with Amazon Connect license.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Salesforce Voice License Transition and Mixed License Options

Salesforce Voice offers flexible licensing options, which allows you to use multiple Voice licenses or transition to Service Max (formerly, Agentforce 1 Service Edition) from the Salesforce Voice with Amazon Connect license.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important Agentforce 1 Service Edition (A1E) is scheduled for retirement and is being replaced by Service Max. Existing A1E customers can continue to renew and add licenses. To move to Service Max, contact your account executive.

In the mixed model, you can use the Salesforce Voice with Partner Telephony license in addition to your Salesforce Voice with Amazon Connect license to meet use cases such as seasonal staffing needs in your contact center. The mixed license and upgrade to Service Max integrate seamlessly with your Salesforce Voice setup, including your Amazon Connect setup, without disrupting your contact center or current functionality. No additional configuration for Partner Telephony is required.

After moving to a mixed license model or upgrading your Salesforce edition, you can turn on voice with partner telephony and add users to the contact centers.

- Make sure the license or edition, and the Service Cloud Voice with Partner Telephony license are enabled.
- Make sure the Salesforce Voice Contact Center Admin (Partner Telephony) and Salesforce Voice Contact Center Rep (Partner Telephony) permission sets are added.
    
    If these licenses or permission sets don’t show up, contact the Salesforce Accounts team.
- Add the Service - Contact Center Connected App to the Enabled Permission Sets. This permission set is auto enabled during contact center creation if it uses connected apps. You don't need to assign it to individual users.
    
    ![Enable permission set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_permission_set_enable.png)
- From Setup, go to the Partner Telephony Setup page, and enable the Turn on Voice with Partner Telephony option.
    
    ![Enable partner telephony option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_enable_partner_telephony.png)
    
    After enabling this option, there’s no need to create a contact center, and you can continue using your contact centers. To add new admins to the contact centers, assign the Salesforce Voice Contact Center Admin (Partner Telephony) permission set to these users. To add service reps (agents) to the contact center, assign the Salesforce Voice Contact Center Rep (Partner Telephony) permission set to these users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note When you transition to Service Max Edition, there’s no impact to reps or supervisors who are already logged in or for ongoing voice calls.

You must retain your Salesforce Voice with Amazon Connect license to retain access to your Amazon Connect contact centers. Contact your account executive to obtain a courtesy Salesforce Voice with Amazon Connect license.