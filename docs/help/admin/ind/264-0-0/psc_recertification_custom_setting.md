---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38c30d61d935975cdaf65b81a2fec163f6b4ab41bc585bf5feada40ef42daa42
title: Configure the Benefit Recertification Flow Available to Constituents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recertification_custom_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recertification_custom_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e99aeb6913dfcb7a4f6365566a5c93e3a7ae0abea64d8f40ab400317adb6da9
description: The Benefit Recertification Flow custom setting determines the Omniscript guided flow that’s available to constituents on your benefit assistance site when they use the Recertify action in the Pending Recertification list view. Update the custom setting and specify the type, subtype, and name of the Omniscript.
products:
  - Public Sector
release: "264"
---
# Configure the Benefit Recertification Flow Available to Constituents

The Benefit Recertification Flow custom setting determines the Omniscript guided flow that’s available to constituents on your benefit assistance site when they use the Recertify action in the Pending Recertification list view. Update the custom setting and specify the type, subtype, and name of the Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33988e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33988e63 ">To edit custom settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33988e63 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33988e63 ">To access the Benefit Recertification Flow custom setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33988e63 ">Program and Benefit Management Access</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. For Benefit Recertification Flow, click **Manage**.
3. To specify the custom setting data for the first time, click **New**. To edit existing data, click **Edit**.
4. Specify these details about the Omniscript.
    - For Type, enter Recertification.
    - For Subtype, enter Application.
    - For Language, enter English.
5. Save your changes.

Enable access to the Benefit Recertification Flow custom setting in the profile that you’re using for your Experience Cloud site users.

#### See Also

- [Benefit Assistance Site Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_assistance_comm_settings.htm&release=264.0.0&type=5 "Before you create a benefit assistance site from the Experience Cloud site template, complete the prerequisites.")