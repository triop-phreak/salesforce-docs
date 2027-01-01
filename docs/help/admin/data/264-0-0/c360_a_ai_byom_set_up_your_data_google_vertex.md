---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56df61f5f6a1c67a5676ee042cb12f906eaf3051835420c3446ba12ce510b7d5
title: Set Up Your Data in Vertex AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_byom_set_up_your_data_google_vertex.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_byom_set_up_your_data_google_vertex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 279ce1a646ab2005ad602bcb1bcc27abc07a761e752204bb26e446bbe956f6e0
description: Access Salesforce data in a Google Cloud Vertex AI notebook using a Python connector. The user-friendly interface lets you quickly query your data in Data 360 so you can extract the data that you need into Python.
products:
  - Data 360
release: "264"
---
# Set Up Your Data in Vertex AI

Access Salesforce data in a Google Cloud Vertex AI notebook using a Python connector. The user-friendly interface lets you quickly query your data in Data 360 so you can extract the data that you need into Python.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153230e62">USER PERMISSIONS
              NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d153230e62 ">Allow users to manage models in AI Models</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153230e62 ">Enables you to create, update, and delete models in AI Models.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153230e92">PERMISSION SETS </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d153230e92 ">Data Cloud Architect</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153230e92 ">Admin-level access to all AI Models features, including the ability to create,
              update, delete, and activate models.</td>

          </tr>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d153230e92 ">Data Cloud User</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153230e92 ">Restricted access to use a model, including getting predictions and
              improvements derived from a model.</td>

          </tr>
        </tbody>
      </table>

1. In Vertex AI Workbench, install the CDP Python Connector to access Data 360 objects in and ingest Salesforce data into Vertex AI.
2. As part of the Python Connector configuration, create an external client app or connected app.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)
    
    Important Creating connected apps is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.
    
    See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.
3. Authenticate to securely access your data using one of these methods.
    - Google Service Account Credential
    - API Key
4. In Data 360, connect to your Salesforce data source in Vertex AI to query the dataset. For example, to get your email engagement data, access the Email Engagement object in Marketing Cloud Engagement.
5. To consume the inferences in Data 360, upload the Python file to your notebook.
6. To get your model endpoint, go to the Vertex AI dashboard in the Online Prediction section. Note the URL as you need these details to connect your model with Salesforce.

#### See Also

- [_Salesforce Developer_: CDP Python Connector](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_python_connector.htm)
- [_Salesforce Help_: Create a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create.htm&type=5&language=en_US)