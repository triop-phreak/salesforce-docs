---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f2c899d2bafe56b329a98a079825ec4fd419cd9e687eb38a2dfe83d6db7f6db
title: Phone Integration Considerations for Sales Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_considerations_phone_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_considerations_phone_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb3cc34db76445209c0a0caaaa199c19c567c382c593a8149487a31b132fc39a
description: Each phone integration option for Sales Engagement supports a different set of features.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Phone Integration Considerations for Sales Engagement

Each phone integration option for Sales Engagement supports a different set of features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

## Salesforce Voice

When you use Salesforce Voice with Sales Engagement, these features are available:

- Automatic voice connectivity
- Automatic voicemail drop (requires a recorded voicemail message in your user profile)
- Click-to-dial for call steps from the Work Queue, My List, or To Do List
- Task logging
- Cadence advancement based on call completion
- Cadence branching based on call result
- Automatic target exit from cadence based on call result
- Einstein Conversation Intelligence

## Sales Dialer

When you use Sales Dialer with Sales Engagement, these features are available:

- Automatic voice connectivity
- Click-to-dial for call steps from the Work Queue and My List
- Task logging
- Cadence advancement based on call completion
- Cadence branching based on call result
- Automatic target exit from cadence based on call result
- Einstein Conversation Intelligence

## Open CTI and Sales Engagement

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Open CTI is in maintenance mode and is scheduled for retirement on February 28, 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created Service Cloud orgs.

To ensure long-term compatibility and access to the latest innovations, we recommend migrating to Salesforce Voice. Salesforce Voice offers many of the Open CTI features that you love and more. Unlike Open CTI, Salesforce Voice is natively integrated with Omni-Channel and Command Center for Service, providing a seamless experience for contact center reps and supervisors across all digital channels. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1&language=en_US) and [migration learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm&language=en_US).

The [AppExchange](https://appexchange.salesforce.com/mktcollections/curated/hvs) lists partner solutions approved by Salesforce. For more information about each third-party integration option, see its partner solution page.

Sales Engagement can support third-party computer telephony integration (CTI) providers if you’re using Open CTI for Lightning Experience. For the best user experience, we recommend third-party providers use the available Open CTI methods for Sales Engagement. For more information about these methods, see the [Salesforce Open CTI Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_cti.meta/api_cti/sforce_api_cti_hvs_lex.htm).

You can use your third-party Open CTI solution with Sales Engagement if:

- Your Salesforce org is using Open CTI for Lightning Experience.
- Your CTI solution uses click-to-dial.
- Your CTI solution uses the saveLog() Open CTI method to save a task.

With these requirements, your Open CTI solution can work with Sales Engagement. To implement the best user experience, we recommend contacting your CTI provider.

To create the best experience, your CTI provider can integrate the Open CTI methods for Sales Engagement. When a third-party CTI solution doesn’t use these methods, some features aren’t available:

 
| Feature | Available Without Sales Engagement CTI Methods? |
| --- | --- |
| Click-to-dial | Yes |
| Task logging | Yes, if the CTI solution implements it |
| Cadence advancement based on call completion | No |
| Cadence branching based on call result | No |
| Automatic target exit from cadence based on call result | No |

Also, when providers don’t use the Open CTI methods, some details are lost.

- For cadences, the cadence doesn’t move to the next step when the sales rep logs the call task. Sales reps manually complete the step to advance the cadence.
- In My List, the call is removed from the list as soon as the sales rep clicks **Call**, even if the call isn’t answered.

Einstein Conversation Intelligence requires Open CTI or a custom integration. For more information about this option, contact Salesforce Support.

#### See Also

- [Use Salesforce Voice with Sales Engagement](https://help.salesforce.com/s/articleView?id=service.voice_high_velocity_sales.htm&type=5&language=en_US)