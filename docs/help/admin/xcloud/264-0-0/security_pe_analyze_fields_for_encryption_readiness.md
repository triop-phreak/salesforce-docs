---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bdb41e298c7ab02b604e942e8e16ee4ef3b458e4b402558e3af96ae63a5fef8
title: Analyze Fields for Encryption Readiness
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_analyze_fields_for_encryption_readiness.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_analyze_fields_for_encryption_readiness.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42cf6d996ae8546e939f1d6ce35568d2f8fee3b48fa35893297741ae0721c30f
description: Assess the impact of encrypting individual fields with Field-Level Encryption (FLE). If a field is referenced by functions elsewhere in your Salesforce org, FLE can sometimes disrupt those functions. The field analyzer flags any encryption schemes that are blocked by existing configurations. Analyzing a field is required before you can encrypt it.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Analyze Fields for Encryption Readiness

Assess the impact of encrypting individual fields with Field-Level Encryption (FLE). If a field is referenced by functions elsewhere in your Salesforce org, FLE can sometimes disrupt those functions. The field analyzer flags any encryption schemes that are blocked by existing configurations. Analyzing a field is required before you can encrypt it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95165e81">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95165e81 ">To view setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95165e81 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95165e81 ">To encrypt files:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95165e81 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note At this time, you can view encryption blockers only. To view impacts besides blockers, such as list views and report filters that can break due to encryption, use the analyzer in the Shield Extension managed package.

To analyze one or more fields:

1. From the App Launcher, find and select **Shield**.
2. Go to the **Platform Encryption** tab, and then click **Field-Level Encryption**.
3. Select the fields that you want to analyze. You have a limit of 100 fields.
4. Click **Analyze Fields**.
5. Close the confirmation window, or click **Cancel Analysis** if you want to stop the request.
    
    Salesforce runs the analysis in the background. You receive an email notification when the process completes.
6. When you’re notified that the analysis is completed, return to the Field-Level Encryption page and check the Result column for each field.
    1. A checkmark icon indicates that no blockers were found. You can proceed with turning on FLE.
    2. A lock icon indicates that certain encryption schemes are blocked by other configurations in your org. To use a blocked encryption scheme, first resolve the blocker by modifying the associated configuration.
7. Review the specific blockers for each field as needed.
    1. Click the dropdown menu for a field.
    2. Click **Review Blockers**.
    3. In the Blocked Encryption Schemes column, see which schemes are blocked.
    4. To access a specific configuration that’s producing a conflict, use the link provided in the Where to Fix column.

For help resolving encryption blockers, see [Fix Compatibility and Configuration Problems](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_validation_errors.htm&release=264.0.0&type=5 "When you select fields or files to encrypt with Shield Platform Encryption, Salesforce automatically checks for potential side effects. The validation service then warns you if any existing settings may pose a risk to data access or your normal use of Salesforce. You have some options for how to clear up these problems.").

If the encryption scheme that you want to apply is available, and you’ve reviewed all relevant impacts, you’re ready to turn on FLE.

See Also

[Change the Encryption Scheme for Standard and Custom Fields](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_change_fle_scheme.htm&release=264.0.0&type=5 "After you turn on Field-Level Encryption (FLE) for a field, you can change the encryption scheme at any time.")