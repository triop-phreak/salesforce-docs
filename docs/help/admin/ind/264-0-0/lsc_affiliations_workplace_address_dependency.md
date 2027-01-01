---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f8f276b6e5f20d7bedc2fe73aeaf121b7a94061926ce10e6aad7c2685763eec
title: Streamline Address Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_workplace_address_dependency.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_workplace_address_dependency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c72a79175a6d02ce90b50f6a247240d4c2b5ae2677f96588af33d001d12c367
description: Keep practitioner addresses up-to-date by automatically adding the primary address from their affiliated organization whenever a hard affiliation is created. This makes sure that the practitioner's workplace address is always listed, without manual updates.
products:
  - Life Sciences
release: "264"
---
# Streamline Address Management

Keep practitioner addresses up-to-date by automatically adding the primary address from their affiliated organization whenever a hard affiliation is created. This makes sure that the practitioner's workplace address is always listed, without manual updates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56198e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56198e65 ">To access search before create settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56198e65 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Make sure that the HardAffiliationHandler trigger is active.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Search Before Create** and then select **General Settings**.
3. Select **Enforce Workplace Address Dependency**.
4. Save your changes.