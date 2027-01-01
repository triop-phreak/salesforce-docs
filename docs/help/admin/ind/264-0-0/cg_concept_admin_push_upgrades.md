---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a9a562a16261f52dc2fddad725f1b0cfa2b2832f6fc5475098817fd724e7bf2
title: Get Automatic Push Upgrades for Consumer Goods Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_push_upgrades.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_push_upgrades.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d91ec29a4a9dc4f1da4c4ff3243e48cf32eab0d52fd9b4adb993ba898f8ea8e8
description: Salesforce automatically updates your Consumer Goods Cloud (CG Cloud) managed packages ‌with push upgrades. Keep your managed packages up to date by receiving the newest version, which includes the latest features, security standards, and issue fixes. Preview and test updates in a sandbox environment before deploying them to your production org.
products:
  - Consumer Goods
release: "264"
---
# Get Automatic Push Upgrades for Consumer Goods Cloud

Salesforce automatically updates your Consumer Goods Cloud (CG Cloud) managed packages ‌with push upgrades. Keep your managed packages up to date by receiving the newest version, which includes the latest features, security standards, and issue fixes. Preview and test updates in a sandbox environment before deploying them to your production org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Starting CG Cloud Winter ’26, preview and test the CG Cloud managed packages in your preview sandbox. Push upgrades help you prepare for production org upgrades by providing early access to upcoming releases. You can preview new releases in your sandbox and complete internal testing before upgrading your production org. Implement test automation or perform regression testing of relevant business processes, which includes customizations and integrations.

For the CG Cloud Winter ’26 release, existing customers may choose to participate in the push upgrade process. Participation is recommended. Reach out to your Account Executive to sign up for the push upgrade program Voluntary Early Participation Program (VEPP).

For the list of major release packages, see the [Consumer Goods Release Calendar](https://help.salesforce.com/s/articleView?id=002192961&type=1&language=en_US).

For latest patch release packages, see [Patch Releases](https://help.salesforce.com/s/articleView?id=ind.cg_reference_patch_releases.htm&type=5&language=en_US). Contact Salesforce Customer Support if you need help with installation links for previous versions.

## Push Upgrade Benefits

Discover how push upgrades can transform your operations and provide you with a head start on new features and improvements.

- Minimize risks and lower support costs: Keep your systems to date to prevent issues arising from outdated versions.
- Streamline and simplify updates: Receive critical bug fixes and security patches quickly and easily.
- Efficient update management: Move closer to a continuous delivery model for smoother operations.

## Prerequisites to Get Automatic Push Upgrades

- Sign up for the VEPP propgram to participate in the push upgrade process. For information on how to get push upgrades in your sandbox, contact Salesforce Customer Support.
- Be on the latest patch: Make sure your CG Cloud managed package is on the latest patch of the major release for CG Cloud managed package. Follow the instructions in the [Upgrade process](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_upgrade_package.htm&type=5&language=en_US). If you’re using Trade Promotion Management (TPM), see [TPM Upgrade](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_manage_package_upgrade.htm&type=5&language=en_US).
- Migrate to managed permission sets: Use managed permission sets for seamless user assignments. Managed permission sets establish conflict-free and error-free push upgrades and make sure that the required permissions are installed for new and changed objects. See [Assign Permission Sets to Managed Package Users](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_offline_app_permsets.htm&type=5&language=en_US) and [Permission Sets for TPM Users](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_permission_sets_users.htm&type=5&language=en_US).
- Smart UI for TPM: If you're using TPM, you must use the standard [Smart UI](https://help.salesforce.com/s/articleView?id=ind.smart_ui.htm&type=5&language=en_US). If you have an older version of the custom Smart UI, you must manually upgrade it.
- Sequential and manual upgrade for Retail Execution: When you’re manually upgrading to the latest version, follow a sequential upgrade path. Apply static resource changes after each upgrade. If you’re upgrading across multiple releases (say, Winter ’25 to Summer ’25), complete the post-upgrade steps for each intermediate release (Winter ’25, Spring ’25, and Summer ’25)
- Prepare for features and products that are no longer available: Review the [Salesforce Release Notes](https://help.salesforce.com/s/articleView?id=release-notes.rn_consumer_goods_cloud.htm&language=en_US) to find out about features and products that are no longer available. Make any changes you need based on those communications.

## Push Upgrade Best Practices

- After a push upgrade, manually adopt any modified unmanaged permission sets, as noted in the Salesforce Release Notes.
- Retail Execution
    - Customer Goods (CG) Cloud Visual Studio (VS) Code Based Modeler is backward-compatible and independent from the CG managed packages. To avoid errors, we recommend using the latest version.
    - Design contract changes must be manually applied and aren’t automatically upgraded.
    - To upgrade the CG Cloud mobile app, download the latest version from the Apple App Store or Google Play Store.
    - Sign up for TestFlight to preview the latest mobile app on a physical device. During the preview, the latest managed package might require the same major version of the mobile or Modeler content. You can preview the Modeler NPM CLI, including the mobile framework, when the sandboxes are available. Use the simulator app in VS Code Based Modeler to test the simulated UI of the mobile app on the available platforms on a tablet or mobile device.
- Trade Promotion Management
    - Consumer Goods Cloud Processing Services is backward-compatible and independent from the CG managed packages. However, we recommend that you use the latest version to avoid unforeseen errors. The latest version of the processing service is available for preview with a sandbox upgrade to the core release. See [Consumer Goods Cloud Processing Service Preview](https://help.salesforce.com/s/articleView?id=ind.tpm_processing_service_preview.htm&type=5&language=en_US).

## Validating Push Upgrades

Check the package version and installation date on your org under Installed Packages in Setup. For pull upgrades, the name of the admin who installed the latest version is shown. For push upgrades, the Installed By field on the package shows the user as Salesforce.

#### See Also

- [Sandbox Previews](https://trailhead.salesforce.com/content/learn/modules/sf_releases/sf-releases-sandbox-preview)
- [Salesforce Release Process](https://trailhead.salesforce.com/content/learn/modules/sf_releases/sf_releases_start)
- [Automate and Get Seamless Managed Package Upgrades](https://help.salesforce.com/s/articleView?id=release-notes.rn_cg_push_upgrades.htm&language=en_US)