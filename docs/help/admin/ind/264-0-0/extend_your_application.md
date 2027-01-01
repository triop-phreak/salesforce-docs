---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc00cfecc50d2bd0345394b36bb52988e42a9ecce44e43fc1bf286738dfe13ae
title: Extend Your Integration App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/extend_your_application.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.extend_your_application.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6ca9b6d19905de25db054d6996ce5091803b83e475dbf5bf5261191965c7b5e
description: After deploying an integration app in your MuleSoft instance, you can extend the app in MuleSoft Anypoint Studio to meet your end-to-end business needs.
products:
  - Industry Solutions
  - MuleSoft
release: "264"
---
# Extend Your Integration App

After deploying an integration app in your MuleSoft instance, you can extend the app in MuleSoft Anypoint Studio to meet your end-to-end business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d875e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d875e54 ">To extend the integration app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d875e54 ">
              <p>Salesforce Administrator profile</p>
              <p>AND</p>
              <p style="margin-bottom:0;">MuleSoft Administrator profile</p>
            </td>

          </tr>
        </tbody>
      </table>

Ensure that the integration app is deployed in your MuleSoft instance.

1. Log in to MuleSoft Runtime Manager.
2. From the Applications menu, open the deployed app.
3. Click the **Settings** menu.
4. To download the app, click the .jar file in Application File.
5. In MuleSoft Anypoint Studio, click **File** | **Import**.
6. Select **Anypoint Studio** | **Packaged mule application (.jar)**.
7. Click **Next**.
8. To upload the app in Anypoint Studio, select the downloaded .jar file.

The app is now available in the Package Explorer menu. You can now extend the app based on your business needs. For more information on extending the app, see [MuleSoft Help](https://docs.mulesoft.com/).