---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b99e4f78bb7697cf742d4ddc9d6b282ddaa4109cb0a101d6e6729990afe1defc
title: Enable Universal Call Recording in an Existing Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_byoa_enable_universal_call_recording_existing_contact_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_byoa_enable_universal_call_recording_existing_contact_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6283b6926a5aeb6154877a53bbc9b5ba403ce683701622bc57abbd89a47dc77
description: By default, the Universal Call Recording feature is disabled in Amazon Connect contact centers. To enable this feature in a Partner Telephony from Amazon Connect contact center that was created before Spring ’22, update the XML contact center definition file. Then import the XML file into your Salesforce org using the Metadata API to update the contact center setting.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Enable Universal Call Recording in an Existing Contact Center

By default, the Universal Call Recording feature is disabled in Amazon Connect contact centers. To enable this feature in a Partner Telephony from Amazon Connect contact center that was created before Spring ’22, update the XML contact center definition file. Then import the XML file into your Salesforce org using the Metadata API to update the contact center setting.

### Required Editions

This article applies to:

- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86396e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86396e69 ">To manage a contact center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86396e69 ">Salesforce Voice Contact Center Admin (Partner Telephony) AND Customized Application AND Manage Call
              Center</td>

          </tr>
        </tbody>
      </table>

1. Use the [retrieve() call in the Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm) to get the XML contact center definition file.
2. Open the XML file in a text editor.
3. In the section that contains the Amazon Connect contact center details, add the Universal Call Recording Access parameters as shown here.
    
    ```
    <sections>
        <items>
            <label>Telephony Provider</label>
            <name>reqTelephonyProvider</name>
            <value>AMAZON_CONNECT</value>
        </items>
        <items>
            <label>Instance Name</label>
            <name>reqInstanceName</name>
            <value>testhvcc00DS70000000SmT</value>
        </items>
        <items>
            <label>Universal Call Recording Access</label>
            <name>reqUniversalCallRecordingAccess</name>
            <value>true</value>
        </items>
    ...
    </sections>
    ```
4. Save the XML file.
5. Use the [deploy() call in the Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm) to deploy the updated XML file and update the contact center.