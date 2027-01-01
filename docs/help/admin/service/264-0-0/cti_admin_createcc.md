---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73d1544c3966098284c8432a05aba5c4ba170ced1b261dcfc58cdedd4cc9eb37
title: Create a Call Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cti_admin_createcc.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cti_admin_createcc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0dbc301e384b9c1acfe843e957189b274323af6cf07ec7f64da8d8820a4f90c
description: There are two ways to create a call center record in Salesforce—importing or cloning.
products:
  - Service Cloud
release: "264"
---
# Create a Call Center

There are two ways to create a call center record in Salesforce—importing or cloning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41878e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41878e58 ">To create a call center by importing or cloning:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41878e58 ">Manage Call Centers </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important Open CTI is in maintenance mode and is scheduled for retirement on February 28, 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created Agentforce Service orgs.

To ensure long-term compatibility and access to the latest innovations, we recommend migrating to Salesforce Voice. Salesforce Voice offers many of the Open CTI features that you love and more. Unlike Open CTI, Salesforce Voice is natively integrated with Omni-Channel and Command Center for Service, providing a seamless experience for contact center reps and supervisors across all digital channels. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1&language=en_US) and [migration learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm&language=en_US).

A call center in Salesforce CRM Call Center corresponds to a single computer-telephony integration (CTI) system already in place at your organization. Salesforce users must be assigned to a call center record before they can use any Salesforce CRM Call Center features.

To create a call center record in Salesforce:

- [Import a call center definition file into Salesforce](https://help.salesforce.com/s/articleView?id=service.cti_admin_importcc.htm&release=264.0.0&type=5 "To create your first call center for a CTI adapter that was just installed, you can import the adapter's default call center definition file into Salesforce."). Use this method to create your first call center for a CTI adapter that was just installed.
- [Clone an existing call center definition](https://help.salesforce.com/s/articleView?id=service.cti_admin_clonecc.htm&release=264.0.0&type=5 "To create more than one call center for a particular CTI adapter, you can clone an existing one. For example, if you already have a call center record for a Cisco IPCC Enterprise™ call center based in one location, you can clone that record for a Cisco IPCC Enterprise call center based in another location."). Use this method to create additional call centers for a particular CTI adapter. For example, if you already have a call center record for a Cisco IPCC Enterprise™ call center based in one location, you can clone that record for a Cisco IPCC Enterprise call center based in another location.

To view a list of call centers that have already been created, from Setup, enter Call Centers in the Quick Find box, and then select **Call Centers**.

- **[Clone a Call Center](https://help.salesforce.com/s/articleView?id=service.cti_admin_clonecc.htm&release=264.0.0&type=5)**  
    To create more than one call center for a particular CTI adapter, you can clone an existing one. For example, if you already have a call center record for a Cisco IPCC Enterprise™ call center based in one location, you can clone that record for a Cisco IPCC Enterprise call center based in another location.
- **[Display and Edit a Call Center](https://help.salesforce.com/s/articleView?id=service.cti_admin_editcc.htm&release=264.0.0&type=5)**  
    A call center in Salesforce CRM Call Center corresponds to a single computer-telephony integration (CTI) system already in place at your organization. Salesforce users must be assigned to a call center record before they can use any Salesforce CRM Call Center features.
- **[Customizing a Call Center Directory](https://help.salesforce.com/s/articleView?id=service.cti_admin_ccdirectory.htm&release=264.0.0&type=5)**  
    Every call center in Salesforce CRM Call Center includes a call center directory that allows users to search for phone numbers throughout your organization.
- **[Add a Number to a Call Center Directory](https://help.salesforce.com/s/articleView?id=service.cti_admin_ccdirectorynumbers.htm&release=264.0.0&type=5)**  
    Customize call center directories by adding additional directory numbers, either to a single call center or to all defined call centers in your organization.
- **[Design and Assign Softphone Layouts](https://help.salesforce.com/s/articleView?id=service.cti_admin_phonelayouts.htm&release=264.0.0&type=5)**  
    A softphone is a customizable call-control tool that appears to users assigned to a call center. Similar to page layouts, you can design custom softphone layouts and assign them to Call Center users based on their user profile.

#### See Also

- [_Developer Guide_: Open CTI Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_cti.meta/api_cti/sforce_api_cti_intro.htm)