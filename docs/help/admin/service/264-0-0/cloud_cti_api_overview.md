---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 619bc747ccdbac7bec49100530acf1b80f82cd289bcb9e42e3d641c752c492ec
title: Salesforce Open CTI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cloud_cti_api_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cloud_cti_api_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa6fcae02a35d122c9d5aa3e2424aa3b1649a18c77efb8e6709f608c41d0811d
description: Open CTI is a JavaScript API that lets you build and integrate third-party computer-telephony integration (CTI) systems with Salesforce Call Center. To display CTI functionality in Salesforce, Open CTI uses browsers as clients. With Open CTI, you can make calls from a softphone directly in Salesforce without installing CTI adapters on your machines.
products:
  - Service Cloud
release: "264"
---
# Salesforce Open CTI

Open CTI is a JavaScript API that lets you build and integrate third-party computer-telephony integration (CTI) systems with Salesforce Call Center. To display CTI functionality in Salesforce, Open CTI uses browsers as clients. With Open CTI, you can make calls from a softphone directly in Salesforce without installing CTI adapters on your machines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important Open CTI is in maintenance mode and is scheduled for retirement on February 28, 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created Agentforce Service orgs.

To ensure long-term compatibility and access to the latest innovations, we recommend migrating to Salesforce Voice. Salesforce Voice offers many of the Open CTI features that you love and more. Unlike Open CTI, Salesforce Voice is natively integrated with Omni-Channel and Command Center for Service, providing a seamless experience for contact center reps and supervisors across all digital channels. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1&language=en_US) and [migration learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm&language=en_US).

Here’s how Open CTI connects to your telephony system.

![Architecture](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/support_legacy/images/cti/CTI_arch_overview.png)

The way you implement Open CTI depends on your org’s user interface. There are separate Open CTI APIs for Salesforce Classic and Lightning Experience. You can’t swap the two Open CTI APIs in custom JavaScript code because they behave and function differently. Make sure that you think about where you want to implement your CTI system before you begin developing.

Before the introduction of Open CTI, Salesforce users could only use the features of a CTI system after they installed a CTI adapter program on their machines. These types of programs often included desktop software that required maintenance and didn’t offer the benefits of cloud architecture.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important CTI Toolkit, also known as the Desktop CTI, is [retired](https://help.salesforce.com/articleView?id=000233625&type=1&language=en_US). The CTI Toolkit is no longer supported, and adapters built on the CTI Toolkit don’t work. To continue using CTI functionality, migrate to [Salesforce Open CTI](https://help.salesforce.com/articleView?id=cloud_cti_api_overview.htm&language=en_US).

Typically, CTI vendors or partners create Open CTI implementations. After you have an Open CTI implementation, it’s integrated with Salesforce using the Salesforce Call Center. Keep in mind that the out-of-the-box Service app is a Salesforce Classic app and only supports Open CTI for Salesforce Classic. To make calls in Lightning Experience, use Open CTI for Lightning Experience in a Lightning Experience app, like our out-of-the-box Service Console app.

CTI vendors and partners use Open CTI in JavaScript to embed API calls and processes. With Open CTI vendors and partners can:

- Build CTI systems that integrate with Salesforce without the use of CTI adapters.
- Create customizable softphones (call-control tools) that function as fully integrated parts of Salesforce and the Salesforce console.
- Provide users with CTI systems that are browser and platform agnostic, for example, CTI for Microsoft® Internet Explorer®, Mozilla® Firefox®, Apple® Safari®, or Google Chrome™ on Mac, Linux, or Windows machines.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note When creating custom objects, don't use the name Inquiry, because it's a standard object and using it as a custom object ‌causes URL access issues.

#### See Also

- [_Developer Guide_: Open CTI Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_cti.meta/api_cti/sforce_api_cti_intro.htm)
- [Salesforce Call Center](https://help.salesforce.com/s/articleView?id=service.cti_overview.htm&release=264.0.0&type=5 "Call Center integrates Salesforce with third-party computer-telephony integration (CTI) systems. Call center users can see Salesforce information for incoming calls, make out-going calls directly from Salesforce, and report on call outcome, duration, and more. A call center is great for boosting productivity for Salesforce users that spend time on the phone.")
- [Supported Browsers](https://help.salesforce.com/apex/HTViewHelpDoc?id=getstart_browsers_sfx.htm&language=en_US)