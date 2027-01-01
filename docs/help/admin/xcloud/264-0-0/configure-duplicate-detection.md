---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89b97d2cdfcb21200af3a6f6b66eb2351889e7a0f643fdea712a271b1e338ce6
title: Configure Duplicate Detection for Deal Registrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/configure-duplicate-detection.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.configure-duplicate-detection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14f0deb32085386895575aa936383c0bea146e86e4c789fc25f5583c7ffcbfad
description: Update the standard lead duplicate rule so channel managers can review duplicate deals without blocking partner submissions.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Configure Duplicate Detection for Deal Registrations

Update the standard lead duplicate rule so channel managers can review duplicate deals without blocking partner submissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Partner Cloud with Deal Registration for Partners enabled in Salesforce Go.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d1966e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1966e58 ">Edit duplicate rules in Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1966e58 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Complete channel manager page set up. Then add the Potential Duplicates component to the Lead record page.

1. In Setup, open **Duplicate Rules** and select **Standard Lead Duplicate Rule**.
2. Click **Edit**.
3. Under **Action on Create**, clear **Alert** and **Block**.
4. Keep the duplicate rule active and save your changes.
5. Submit a test deal that matches an existing lead, and verify that the duplicate appears in Potential Duplicates for channel managers.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_warning.png)

Warning Do not deactivate the duplicate rule. Deactivation prevents duplicate detection and leaves the Potential Duplicates component empty.