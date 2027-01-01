---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db7d6c9d5156490648492ccf99217c399c5b421174118f5109b44235e64b506c
title: Add a Logo to the Consent Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_consent_management_add_logo_consent_capture_screen.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_add_logo_consent_capture_screen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9415957da9038d6fadff8a892ed80a418d6db8b59bc9de6ac1f0e45b1b77a77
description: Use static resources to upload a logo or image that you can reference in the Life Sciences Cloud for Customer Engagement app. This logo appears in the signature section when sales reps collect consent from healthcare professionals, helping your organization maintain brand consistency.
products:
  - Life Sciences
release: "264"
---
# Add a Logo to the Consent Page

Use static resources to upload a logo or image that you can reference in the Life Sciences Cloud for Customer Engagement app. This logo appears in the signature section when sales reps collect consent from healthcare professionals, helping your organization maintain brand consistency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36222e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36222e66 ">To set up and configure Consent Management features and objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36222e66 ">Life Sciences Commercial Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36222e66 ">To create static resources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36222e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, create a static resource, and enter the name as SignatureAreaLogo.
    
    See [Create a Static Resource](https://help.salesforce.com/s/articleView?id=platform.pages_static_resources_create.htm&language=en_US).
2. Configure the logo in the Life Sciences Cloud Mobile app's UI.
    1. From the App Launcher, find and select **Life Sciences Commercial**.
    2. Click **Admin Console**.
    3. In the Life Sciences Customer Engagement Setup page, click **Mobile**.
    4. In the navigation pane, click **UI Settings**.
    5. For the Filter field, select **Static Resource**.
    6. Click **New**, and enter a label for the UI.
    7. Enter a unique name for this configuration.
    8. Enter a label that describes the purpose.
        
        For example, Consent Logo for Users.
    9. Select **Static Resource** as the Mobile Type, and in the Resource Name, select the static resource that you created earlier.
        
        For example, **SignatureAreaLogo**.
    10. Select the profile this configuration applies to.
        
        For example, **System Administrator**.
    11. To activate the configuration, select **IsActive**.
    12. Save your changes.

To see the logo on the Life Sciences Cloud Mobile app, generate a metadata cache.

#### See Also

- [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.")