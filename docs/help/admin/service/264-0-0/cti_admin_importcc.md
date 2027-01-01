---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4148a7dd1d6b2643be5b1e7c8aff2b5e63f297c0281b089db23d816adfc03db
title: Import a Call Center Definition File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cti_admin_importcc.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cti_admin_importcc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 270e47483ddba9a9b5a5ddc9fdb89782ff6f7e38affb87dc9e04b3f0af362e88
description: To create your first call center for a CTI adapter that was just installed, you can import the adapter's default call center definition file into Salesforce.
products:
  - Service Cloud
release: "264"
---
# Import a Call Center Definition File

To create your first call center for a CTI adapter that was just installed, you can import the adapter's default call center definition file into Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41363e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41363e58 ">To import call center definition files:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41363e58 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Call Centers</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important Open CTI is in maintenance mode and is scheduled for retirement on February 28, 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created Agentforce Service orgs.

To ensure long-term compatibility and access to the latest innovations, we recommend migrating to Salesforce Voice. Salesforce Voice offers many of the Open CTI features that you love and more. Unlike Open CTI, Salesforce Voice is natively integrated with Omni-Channel and Command Center for Service, providing a seamless experience for contact center reps and supervisors across all digital channels. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1&language=en_US) and [migration learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm&language=en_US).

1. From Setup, enter Call Centers in the Quick Find box, then select **Call Centers**.
2. Click **Import**.
3. Next to the Call Center Definition File field, click **Browse** to navigate to the default call center definition file in your CTI adapter installation directory. This XML file is named after the type of CTI system that the adapter supports. For example, the Cisco™ IPCC Enterprise adapter's default call center definition file is named CiscoIPCCEnterprise7x.xml. Click **Open** to enter the path in the Call Center Definition File field.
4. Click **Import** to import the file and return to the All Call Centers page. The new call center record is listed with the other call centers in your organization.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)
    
    Note If you receive the error A call center with this internal name already exists, a call center definition file for this CTI adapter has already been imported into Salesforce. To create additional call center records for this CTI adapter, clone the adapter's existing call center, or modify the call center definition file to include a different value for `reqInternalName`.
5. Click **Edit** next to the name of the new call center to modify the call center's settings.

#### See Also

- [Create a Call Center](https://help.salesforce.com/s/articleView?id=service.cti_admin_createcc.htm&release=264.0.0&type=5 "There are two ways to create a call center record in Salesforce—importing or cloning.")
- [Manage Call Centers](https://help.salesforce.com/s/articleView?id=service.cti_admin_managecc.htm&release=264.0.0&type=5 "After you set up a call center, you can update the call center settings as your business needs change.")