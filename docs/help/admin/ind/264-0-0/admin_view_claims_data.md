---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 511ac17336e6e917ecb816180da724e66b9c4c80deb5bd41ac3fb7a1218006f7
title: Display Claims Data (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_view_claims_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_view_claims_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4283fc96f79fad00bbd218dccb0ee268ec210644a9e4065d3c36415c409af8b
description: Enable users to see claims, claim diagnoses, and claim providers by setting tab visibility for claims and related objects.
products:
  - Health
release: "264"
---
# Display Claims Data (Managed Package Feature)

Enable users to see claims, claim diagnoses, and claim providers by setting tab visibility for claims and related objects.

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
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Make sure your organization has enough custom tabs available. Ask your Salesforce representative to confirm that **Max Custom Tabs** is set to 5 or greater.

1. In Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click the profile that needs to view claims data.
3. Click **Edit** and scroll down to **Tab Settings**.
4. Under Standard Tab Settings, select **Default On** next to Claims.
5. Under Custom Tab Settings, select **Default On** next to Claim Diagnoses, Claim Diagnoses Procedures, Claim Headers, Claim Lines, and Claim Providers.
6. Save your changes.
7. Repeat for each profile that needs to view claims data.

To check that the data is visible, log in using one of the profiles you edited, then go to the Health Cloud console and look for the new tabs.