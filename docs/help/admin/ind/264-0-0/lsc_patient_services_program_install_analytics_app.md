---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 005a55598549f3dc1ecef3d2c27a4281953e98479e70149d755941ee35c9cf61
title: Install Patient Support Programs Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_patient_services_program_install_analytics_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_patient_services_program_install_analytics_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6f7a0e5ca12d9735d1ccad3a577f16b026888392ee27e42238efc367c677bde
description: After your Patient Support Program Analytics data is ingested into Data 360, you’re ready to install the app to help you get insights on all your patient support programs in Life Sciences Cloud.
products:
  - Life Sciences
release: "264"
---
# Install Patient Support Programs Analytics App

After your Patient Support Program Analytics data is ingested into Data 360, you’re ready to install the app to help you get insights on all your patient support programs in Life Sciences Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71167e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71167e68 ">To install Patient Support Program Analytics apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71167e68 ">
              <p>Data Cloud Architect</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Any admin or design time user permission set in Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Life Sciences, and then select **Patient Support Program Analytics Setup**.
2. Under Patient Support Programs Analytics, select **Dataspace**, and click **Install**.

If the installation fails, use an API tool to delete the app and repeat the steps in [Set Up Patient Support Programs Analytics](https://help.salesforce.com/s/articleView?id=ind.lsc_set_up_patient_services_analytics.htm&release=264.0.0&type=5 "To access dashboards and analytics for all patient support programs in Life Sciences Cloud, set up Patient Support Programs Analytics.").

To retrieve the ID of the app you want to delete, first, send a `GET` request to `/services/data/{version}/app-framework/apps`. Then, use that ID to send a `DELETE` request to `/services/data/{version}/app-framework/apps/{id}`.