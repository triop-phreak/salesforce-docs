---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6bf1daec88a386b36940644413a3a447f978e3e9d3b8a3583fcc565cb65848e
title: Configure Signature Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_signature_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_signature_capture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c45083946213ad56f83580402fa8cdc268fe7681c5dd8525192e160d1900af12
description: Customize the layout, disclaimers, and branding of the signature capture page to ensure compliance when capturing electronic signatures from healthcare professionals. Ensure audit readiness by capturing an image of the entire signature page when it's signed-off.
products:
  - Life Sciences
release: "264"
---
# Configure Signature Capture

Customize the layout, disclaimers, and branding of the signature capture page to ensure compliance when capturing electronic signatures from healthcare professionals. Ensure audit readiness by capturing an image of the entire signature page when it's signed-off.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d117162e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117162e71 ">Customize field sets on the Provider Visit, Business License, Product Disbursement,
              and related objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117162e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117162e71 ">Access the Admin Console and manage compliance statement definitions for
              disclaimers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117162e71 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117162e71 ">View signature capture layouts and disclaimers during visit execution:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117162e71 ">Life Sciences Commercial User</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Verify that field users have read access to all fields added to the signature page layout.

1. To customize the signature header, edit the **Visit Signature Fields** field set on the **Provider Visit** and **Business License** objects.
    
    The signature page always shows `Visit.PlaceId` and `DigitalSignature.SignedDate`. All other fields on the signature header come from the **Visit Signature Fields** field set on the **Provider Visit** and **Business License** objects.
    
    These limitations apply when you add fields to the field set:
    
    - The signature page supports only direct fields on **Provider Visit** or **Business License**. Nested fields—for example, `ShippingAddress.CustomFormulaField__c`—don't appear.
    - **Business License** fields appear only when you turn on the corresponding license type.
    - To show a shipping address, add `ShippingAddressId` to the field set, or create a formula field on **Provider Visit** that resolves to the shipping address text you want to show.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The fields that appear can vary between users because of profile-specific metadata caches. After you update field sets, generate the metadata cache to keep the fields consistent for all users.
2. To configure activity table columns, edit the **Visit Signature Fields** field set on the transaction and product objects.
    
    Add up to five fields per row from these objects:
    
    - **Product Disbursement** and **Life Science Marketable Product** for sample drops.
    - **Provider Visit Requested Sample** and **Life Science Marketable Product** for Direct to Practitioner requests.
    - **Provider Visit Product Detailing** for product discussions.
3. Optional: Dynamically show signature disclaimers.
    1. From the App Launcher, find and select **Life Sciences Commercial**, and then click **Admin Console** | **Consent Administration**.
    2. In the Disclaimer Filtering Fields section, set the **Account Territory Fields** and **Account Territory** to filter signature disclaimers.
4. From the App Launcher, find and select **Compliance Statement Definitions**.
5. Click **New** and create a disclaimer record. If you configured signature disclaimers to appear dynamically, adjust the Jurisdiction Type and Jurisdiction Countries to match what you selected in **Consent Administration** | **Disclaimer Filtering Fields**.
    
    - **Module Type**: Visit.
    - **Statement Type**: Disclaimer.
    - **Statement Text**: Enter the legal text for the signature page.
    - **Display Order**: Enter the sequence for multiple paragraphs. For example, 1 so that this disclaimer text appears first.
    - **Filter Attribute Values**: Add optional text on which to filter disclaimers, for example a language code such as fr-FR. Separate multiple filters with semicolons (:).
    - Select the **Jurisdiction Type** and **Jurisdiction Countries**.
6. Share the compliance statement records with the relevant users or territories.
7. Configure the Company Logo.
    1. Upload your logo as a Static Resource named SignatureAreaLogo.
    2. Set Cache Control to Public.
8. Enable the signature page snapshot.
    1. From the App Launcher, find and select **Life Sciences Commercial**, and then click **Admin Console** | **Visit Administration** | **Visit Settings**.
    2. Select **Capture signature page snapshot**.
9. Generate the metadata cache. See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Life Sciences Cloud Signature Page for Visit feature (the “Visit Signature Page Feature”) is solely intended to help Customers’ field representatives provide quality services by enabling review, collection, and documentation of HCPs’ signatures when they receive prescription samples or other related materials. Customers must comply with all applicable pharmaceutical, healthcare, and medicinal product-related laws in their use of the Visit Signature Page Feature. In connection therewith, it is solely Customer’s responsibility to: (i) ensure that any legally required disclaimers or notifications are made available, viewable, and/or accessible by HCPs prior to, or concurrently with, acknowledging their terms; and (ii) implement the appropriate disclaimer templates and configurations consistent with Customer’s use case and related compliance obligations.