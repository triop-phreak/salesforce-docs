---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f478a2bc7f6d66927e885ef9759e80daac4b20368244c4759cb089856a9bc05d
title: Clone a Call Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cti_admin_clonecc.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cti_admin_clonecc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11ce6eacff173a0bcdae8106f82f9d78994485694282b75d58a789fd07744ef0
description: To create more than one call center for a particular CTI adapter, you can clone an existing one. For example, if you already have a call center record for a Cisco IPCC Enterprise™ call center based in one location, you can clone that record for a Cisco IPCC Enterprise call center based in another location.
products:
  - Service Cloud
release: "264"
---
# Clone a Call Center

To create more than one call center for a particular CTI adapter, you can clone an existing one. For example, if you already have a call center record for a Cisco IPCC Enterprise™ call center based in one location, you can clone that record for a Cisco IPCC Enterprise call center based in another location.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28707e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28707e58 ">To view and clone a call center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28707e58 ">Manage Call Centers </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important Open CTI is in maintenance mode and is scheduled for retirement on February 28, 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created Agentforce Service orgs.

To ensure long-term compatibility and access to the latest innovations, we recommend migrating to Salesforce Voice. Salesforce Voice offers many of the Open CTI features that you love and more. Unlike Open CTI, Salesforce Voice is natively integrated with Omni-Channel and Command Center for Service, providing a seamless experience for contact center reps and supervisors across all digital channels. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1&language=en_US) and [migration learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm&language=en_US).

To clone a call center:

1. From Setup, enter Call Centers in the Quick Find box, then select **Call Centers**.
2. Click the name of the call center that you want to clone.
3. Click **Clone**. This action opens a new call center for editing with the same fields and values as the original call center. Only the Internal Name field is left intentionally blank to allow you to provide a new name. The Internal Name field is limited to 40 alphanumeric characters and must start with an alphabetic character. Internal Name must be unique for every call center defined in your organization.
4. Make any additional changes to the new call center as necessary.
5. Click **Save** to save the new call center, or click **Cancel** to return to the All Call Centers page without saving the cloned call center.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note If you have read-only access to a field, the value of that field isn’t carried over to the cloned record.

#### See Also

- [Set Up a Call Center](https://help.salesforce.com/s/articleView?id=service.cti_admin_overview.htm&release=264.0.0&type=5 "Before Salesforce users can access and use a call center, an administrator must complete various tasks.")
- [Create a Call Center](https://help.salesforce.com/s/articleView?id=service.cti_admin_createcc.htm&release=264.0.0&type=5 "There are two ways to create a call center record in Salesforce—importing or cloning.")
- [Manage Call Centers](https://help.salesforce.com/s/articleView?id=service.cti_admin_managecc.htm&release=264.0.0&type=5 "After you set up a call center, you can update the call center settings as your business needs change.")
- [Display and Edit a Call Center](https://help.salesforce.com/s/articleView?id=service.cti_admin_editcc.htm&release=264.0.0&type=5 "A call center in Salesforce CRM Call Center corresponds to a single computer-telephony integration (CTI) system already in place at your organization. Salesforce users must be assigned to a call center record before they can use any Salesforce CRM Call Center features.")
- [Import a Call Center Definition File](https://help.salesforce.com/s/articleView?id=service.cti_admin_importcc.htm&release=264.0.0&type=5 "To create your first call center for a CTI adapter that was just installed, you can import the adapter's default call center definition file into Salesforce.")