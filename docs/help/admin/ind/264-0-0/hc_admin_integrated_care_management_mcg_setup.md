---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d23c5fc8104be509c9c07eace417fb2c762f041ef67fe5188286142577e2861e
title: Set Up Your Org for MCG Assessments and Care Guidelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_mcg_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_mcg_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ada1a4477fbc1fd7b971fd382405dc7c2dacefb3450098f44cbb43108069f075
description: To access MCG assessments and care guidelines in Integrated Care Management, enable MCG Care Guidelines, configure remote site settings, create a named credential, and create a permission set. Finally, connect Health Cloud with the MCG system by creating an integration definition.
products:
  - Health
release: "264"
---
# Set Up Your Org for MCG Assessments and Care Guidelines

To access MCG assessments and care guidelines in Integrated Care Management, enable MCG Care Guidelines, configure remote site settings, create a named credential, and create a permission set. Finally, connect Health Cloud with the MCG system by creating an integration definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63384e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63384e66 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63384e66 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63384e66 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63384e66 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63384e66 ">To configure remote settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63384e66 ">Customize Application or Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63384e66 ">To view external credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63384e66 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63384e66 ">To create named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63384e66 ">Manage Named Credentials or Customize Applications</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63384e66 ">To create Apex Defined integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63384e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To access MCG assessments and care guidelines, install Omnistudio and enable Discovery Framework. You also need API credentials from MCG.

1. Enable **MCG Care Guidelines** in Setup.
    1. From Setup, in the Quick Find box, enter Integrated Care Management Settings, and select **Integrated Care Management Settings**.
    2. Enable **MCG Care Guidelines**.
2. Configure remote site settings for your MCG site.
    1. From Setup, in the Quick Find box, enter Remote Site Settings, and select **Remote Site Settings**.
    2. Click **New Remote Site**.
    3. Enter a name and URL for your remote site.
    4. Click **Save**.
3. Create an external credential using your MCG API credentials.
    1. From Setup, in the Quick Find box, enter Named Credentials, and select **Named Credentials**.
    2. Go to the External Credentials tab and click **New**.
    3. Enter a label and name for your external credential.
    4. Select **Basic Authentication** as the authentication protocol.
    5. Click **Save**.
    6. In Principals, click **New**.
    7. Enter a parameter name and sequence number.
    8. Select **Named Principal** as the identity type.
    9. Enter your MCG API credentials as the username and password.
    10. Click **Save**.
4. Create a named credential and associate it with the external credential you created.
    1. From the Named Credentials settings page, go to the Named Credentials tab, and click **New**.
    2. Enter a label, name, and URL (API endpoint from MCG) for your named credential.
    3. From the External Credential dropdown, select the external credential you created earlier.
    4. Verify that the **Enabled for Callouts** toggle is turned on.
    5. Click **Save**.
    6. Note the name of the named credential. You enter this name when you create an integration definition later in this task.
5. Create a permission set to authorize users to make callouts to the MCG API.
    1. From Setup, in the Quick Find box, enter Permission Sets, and select **Permission Sets**.
    2. Click **New**.
    3. Enter a label and API name.
    4. Click **Save**.
    5. Next, click **External Credential Principal Access**, and click **Edit**.
    6. Move the external credential principal you created earlier to the **Enabled External Credential Principals** list.
    7. Click **Save**.
    8. Click **Manage Assignments** and assign the permission set to the authorized users.
6. Create an integration definition.
    1. From Setup, in the Quick Find box, enter **Integration Definitions**, and select **Integration Definitions**.
    2. Click **New**.
    3. Select **Apex Defined** as the type.
    4. Enter a name and developer name.
    5. Click **Next**.
    6. Find and select **healthcloudext.HealthCareICMExternalService** as the apex class.
    7. For the attribute values, specify the MCG edition and enter the named credential you created earlier.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note Integrated Care Management currently supports the 28th, 29th, and 30th editions of MCG guidelines.
    8. Click **Save**.
    9. Note the developer name of the intgration definition. You enter this name when you add MCG-related components to record pages next.

#### See Also

- [_Salesforce Help:_Configure Remote Site Settings](https://help.salesforce.com/s/articleView?id=xcloud.configuring_remoteproxy.htm&type=5&language=en_US)
- [_Salesforce Help:_Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&type=5&language=en_US)
- [_Salesforce Help:_Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US)