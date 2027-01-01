---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bee9668d6cb16e789a7e02736077767db2a45b5a026b8cd52327597c27098949
title: Set Up a Call Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cti_admin_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cti_admin_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 439644f37dfec0dfbcf77cc0e61e046e9cd53e1f1fe84700efd5e1d1dd8260e6
description: Before Salesforce users can access and use a call center, an administrator must complete various tasks.
products:
  - Service Cloud
release: "264"
---
# Set Up a Call Center

Before Salesforce users can access and use a call center, an administrator must complete various tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5135e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5135e55 ">To manage call centers, call center users, call center directories, and
              SoftPhone layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5135e55 ">Manage Call Centers </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important Open CTI is in maintenance mode and is scheduled for retirement on February 28, 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created Agentforce Service orgs.

To ensure long-term compatibility and access to the latest innovations, we recommend migrating to Salesforce Voice. Salesforce Voice offers many of the Open CTI features that you love and more. Unlike Open CTI, Salesforce Voice is natively integrated with Omni-Channel and Command Center for Service, providing a seamless experience for contact center reps and supervisors across all digital channels. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1&language=en_US) and [migration learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Keep in mind that the out-of-the-box Service app is a Salesforce Classic app and only supports Open CTI for Salesforce Classic. To make calls in Lightning Experience, use Open CTI for Lightning Experience in a Lightning Experience app, like our out-of-the-box Service Console app.

1. Work with a developer or partner to create a computer-telephony integration (CTI) implementation that uses the Open CTI API and works with your existing telephony system. Most call centers are created by installing a package from AppExchange.
    
    If you’re developing your own implementation, define a new call center record for every CTI system in use at your business.
2. Assign Salesforce users to the appropriate call center. A call center user must be associated with a call center to view the softphone.
3. Optionally, you can make further customizations.
    - Configure call center phone directories with more directory numbers and updated phone number search layouts.
    - Customize softphone layouts for different user profiles, so that the softphone of a sales person shows related leads, accounts, and opportunities, while the softphone of a support agent shows related cases and solutions.

Next, let’s work on call center definition files.

- **[Call Center Definition Files](https://help.salesforce.com/s/articleView?id=service.cti_admin_cctemplateoverview.htm&release=264.0.0&type=5)**  
    A call center definition file specifies a set of fields and values that are used to define a call center in Salesforce for a particular CTI system. Salesforce uses call center definition files to support the integration with multiple CTI system vendors.
- **[Create a Call Center Definition File](https://help.salesforce.com/s/articleView?id=service.cti_admin_definexmlcc.htm&release=264.0.0&type=5)**  
    If you have built a custom CTI adapter, you must write a call center definition file to support it. Use a text or XML editor to define an XML file according to the guidelines outlined in these topics.
- **[Import a Call Center Definition File](https://help.salesforce.com/s/articleView?id=service.cti_admin_importcc.htm&release=264.0.0&type=5)**  
    To create your first call center for a CTI adapter that was just installed, you can import the adapter's default call center definition file into Salesforce.

#### See Also

- [_Developer Guide_: Open CTI Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_cti.meta/api_cti/sforce_api_cti_intro.htm)