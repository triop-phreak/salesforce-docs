---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30953918ba4e77a34485021f64dc3779661df844d569585e7469713215e1199d
title: Set Up Consent Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_consent_management_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20df5dd2072f9a14d707a092cb6c5700fd7bc6f8a9fdc0d0d2725bbad54479c9
description: Configure how field users capture consent from healthcare professionals (HCPs) for each subscription and its channels. Choose which consent statuses are available, set proof requirements for the desktop site and the mobile app, and filter which subscriptions, disclaimers, and terms appear on the Consent page.
products:
  - Life Sciences
release: "264"
---
# Set Up Consent Management

Configure how field users capture consent from healthcare professionals (HCPs) for each subscription and its channels. Choose which consent statuses are available, set proof requirements for the desktop site and the mobile app, and filter which subscriptions, disclaimers, and terms appear on the Consent page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86991e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86991e66 ">To set up Consent Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86991e66 ">Life Sciences Commercial Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86991e66 ">To delete Communication Subscription Consent Compliance Snapshot
              records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86991e66 ">Can Delete Communication Subscription Consent Compliance Snapshot</td>

          </tr>
        </tbody>
      </table>

The Consent page in the Life Sciences Cloud for Customer Engagement app creates connected communication subscription records and related object data:

- Communication Subscription
- Engagement Channel Type
- Communication Subscription Channel Type
- Data Use Purpose
- Compliance Statement Definition
- Communication Subscription Consent
- Communication Subscription Consent Compliance Snapshot
- Contact Point Address
- Contact Point Phone
- Contact Point Email
- Contact Point Social
- Digital Signature

Make sure that users accessing the consent feature, such as field users, have the necessary permissions to access these objects. These objects might not be included in a standard permission set.

- `CommSubscription`
- `CommSubscriptionChannelType`
- `CommSubscriptionConsent`
- `CommSubConsentCmplSnpsht`
- `EngagementChannelType`
- `DigitalSignature`
- `DataUsePurpose`
- `ComplianceStatementDef`
- `LifeSciMarketableProduct`
- `LifeSciProductAcctRstrc`
- `HealthCareProvider`
- `ContentDocument`
- `ContentVersion`
- `ContentDocumentLink`

To avoid access or visibility issues, enable sharing with read permission for these objects in the sharing settings in Setup.

- Communication Subscription
- Engagement Channel Type
- Communication Subscription Channel Type
- Data Use Purpose
- Life Science Product Account Restriction

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

- A user can save consent with the Opt In or Opt Out status. Whether they can leave a channel as Not Asked depends on the **Allow users to select 'Not Asked' as the consent status** setting. When the setting is off, field users must set every applicable channel to Opt In or Opt Out before they save. When the setting is on, field users can leave individual channels as Not Asked, but Salesforce doesn't save a consent record when every channel is Not Asked.
- When consent is captured, Salesforce checks for an existing active `CommSubscriptionConsent` record that matches the consent giver, communication subscription channel type, and contact point. If an active match exists, Salesforce updates the record with the latest privacy status, capture date and time, and Communication Subscription Consent Compliance Snapshot reference. A record is active when `EffectiveToDate` is blank or on or after the current date.
- Locking the consent capture page prevents consent givers from leaving the consent page while the device is handed over for review or signature.

1. From the App Launcher, find and select **Admin Console**.
2. Select the **Consent Administration** tile.
3. In **Apply Settings To**, select the type of settings to configure. You can configure consent settings for the org default or specific user profiles.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note These settings use the Admin Console hierarchical framework. Before you configure them, review how precedence works and the related considerations in [Hierarchical Settings in the Admin Console](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_console_hierarchical_settings.htm&release=264.0.0&type=5 "Several Life Sciences Cloud Admin Console configurations use a hierarchical framework, so you can define settings at the org default level or override them for specific user profiles. Review how precedence works and the current considerations before you plan your configuration.").
4. In the General Settings section, configure these settings based on your requirements.
    - **Enable users to add multiple values for consent channels**
    - **Allow users to select 'Not Asked' as the consent status**
    - **Allow sales reps to lock the consent capture screen**
    - **Allow users to view the signature captured in consent's last update**
    - **Don't ask for confirmation when opting out of a subscription**
5. In Desktop Site Consent Proof Settings, specify which proof methods field users must add when they capture consent.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note
    
    - Desktop and mobile proof settings are independent, so the settings in one section don't affect the other. For each proof method in either section, select one of these options.
        - **Required**—Field users must add this proof every time they capture consent.
        - **Optional**—Field users can choose to add this proof while they capture consent. Selecting this makes it eligible for the **Require users to add at least one of the following proofs** setting.
        - **Not Required**—Field users can't add this proof.
    - When you select **Require users to add at least one of the following proofs** in a section, configure one or more proof methods as **Optional** and none as **Required**. Field users must provide any one of those Optional methods before they save consent.
    - When **Require users to add at least one of the following proofs** is off, field users must provide proof for every method configured as **Required**.
    
    1. To make sure field users add at least one proof of consent, select **Require users to add at least one of the following proofs**.
        
        This lets field users choose among acceptable methods while still requiring proof.
    2. For **Attachment**, **Document Reference**, and **Verbal Consent**, select **Required** or **Optional**.
6. In Mobile App Consent Proof Settings, specify which proof methods field users must add when they capture consent.
    1. To make sure field users add at least one proof of consent, select **Require users to add at least one of the following proofs**.
        
        This lets field users choose among acceptable methods while still requiring proof.
    2. For **Signature Requirement**, select **Required** or **Optional**.
    3. To record the location where a consent giver provides their signature, select **Capture geolocation during consent signing**.
    4. For **Attachment**, **Document Reference**, and **Verbal Consent**, select **Required** or **Optional**.
7. In the Product Restriction section, select **Show restricted products** to enable field users to view inactive subscriptions for restricted products.
8. Select the fields that filter and restrict subscriptions to specific territories.
    
    If a territory isn't available, select the account field to filter by instead.
    
    1. Configure the subscription filters.
    2. Configure the disclaimer filters.
    3. Configure the terms and conditions filters.
9. Save your changes.

- **[Configure the Capture Consent Quick Action](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_capture_consent_quick_action.htm&release=264.0.0&type=5)**  
    Streamline the Consent Management workflow and reduce the navigation time by creating a quick action and adding it to the Account or Visit record page.

#### See Also

- [Manage Subscriptions and Channels](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_manage_subscriptions_channels.htm&release=264.0.0&type=5 "Quickly create a record from an object's homepage that is necessary to use the features within Consent Management.")
- [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.")
- [Customize the Life Sciences Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.lsc_configure_customer_engagement_mobile_app_admin_console.htm&release=264.0.0&type=5 "Help your field teams manage their daily tasks efficiently using the Life Sciences Cloud Mobile app. Configure object metadata cache settings, application settings, profile-based configurations, and UI customizations to control data access, feature behavior, and the overall mobile app experience for your organization.")