---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86d6820a46412b8a361763de4b110651a75fa971920f6dfb019209b76000a6f5
title: Configure a Third-Party Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_third_party_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_third_party_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fa2cca89a5f802a9440869b0a3b9f1824abcc5f4beb05f563f81b9b320bf2cd
description: By integrating with third-party products, you can synchronize user information that you collect and store in other applications to deliver real-time personalized experiences across channels. Specifically, this type of integration focuses on tracking incoming clicks from external, or third party, campaigns but not impressions.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Configure a Third-Party Integration

By integrating with third-party products, you can synchronize user information that you collect and store in other applications to deliver real-time personalized experiences across channels. Specifically, this type of integration focuses on tracking incoming clicks from external, or third party, campaigns but not impressions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11840e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11840e38 ">To configure a third-party integration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11840e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. From the **Channels & Campaigns** section of the main navigation, select **Third-Party > Integration Setup**.
2. Select the application with which you want to integrate.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Applications that have a green checkmark are already integrated. If the application you want to integrate with isn’t listed, click **Add Custom Product** and add it.
3. In the **Campaign Match Configuration** section, click the dropdown and select the parameter type: **Landing Page URL**, **Landing Page URL Query Parameter**, **Referrer URL**, or **Referrer URL Query Parameter**.
    1. For Landing Page URL and Referrer URL, select **equals**, **contains**, **exists**, or **matches regex**, and then enter the URL (either a partial, full, or regular expression).
    2. For Landing Page URL Query Parameter and Referrer URL Query Parameter, enter the parameter name (the default is utm\_source) and configure the additional fields.
4. Edit and delete parameter mappings as needed to meet your integration needs. A list of default parameter mappings is provided.
5. To add a parameter mapping, click **Add Parameter Mapping**.
    1. From the dropdown, select a query parameter type and enter a name for it in the following field.
    2. From the next dropdown, select a Personalization target type and enter the target field name that it maps to.
    3. Click **OK**.
6. Add other parameter mappings as necessary.
7. Save your work.