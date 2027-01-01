---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 361e5b8359b13175648b941eec5b2cd172164156fe133c94814bc8238218a447
title: Configure Consent Export Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_consent_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_consent_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5da0e007dbbc1da1a6570254b85f124678a5bf9023a4d762e8ff1ce8a279815
description: Configure where Global Consent Manager exports consent records, and enable export to your Amazon S3 bucket.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Configure Consent Export Settings

Configure where Global Consent Manager exports consent records, and enable export to your Amazon S3 bucket.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d18527e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18527e66 ">To configure consent export settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18527e66 ">Manage Global Consent</td>

          </tr>
        </tbody>
      </table>

Before you configure export settings, set up an [AWS Signature v4 External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_awssig4_ext_cred.htm&type=5&language=en_US) in Salesforce that authenticates to your Amazon S3 bucket. Also create a permission set that includes External Credential Principal Access and the Manage Global Consent user permission, and assign it to your admin user.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)

Note When configuring the External Credential, use the External ID shown on the Consent Export Settings page for the STS External ID field.

Global Consent Manager exports consent records as CSV files to your Amazon S3 bucket. Each file is written to a path keyed by prefix, Global Consent Definition ID, date, and timestamp, in the form `[prefix]/[consentDefinitionId]/MM-DD-YYYY/[timestamp][UUID].csv`.

1. From Setup, under **Global Consent Manager**, select **Consent Export Settings**.
2. In the **Destination** section, for **Named Credential**, select the named credential that authenticates to your AWS account.
3. For **S3 Bucket**, enter the name of the bucket where Global Consent Manager exports consent records.
    
    The named credential needs write permission for this bucket.
4. For **S3 Prefix**, enter a path within the bucket where Global Consent Manager writes the export files.
5. Click **Save**.
    
    Enable export only after you save the configuration.
6. In the **Activation** section, turn on **Consent Data Export**.

In the **Status** section, monitor the status of the consent data export.

#### See Also

- [Review the Consent Audit Log](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_audit.htm&type=5&language=en_US)