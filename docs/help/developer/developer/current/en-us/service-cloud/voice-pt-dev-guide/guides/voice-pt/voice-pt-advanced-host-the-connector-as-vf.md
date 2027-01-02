---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c4572bf8892ef2a5f0f1c767d9e127bf6dbc2b0f0e683e7121be25934794fa0
title: Host the Connector as a Visualforce Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-advanced-host-the-connector-as-vf.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-host-the-connector-as-vf.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 522160acd5e8c4db9c931bd099b3566417767a845949d1e9a1b9939c6beb26e1
products:
  - Service Cloud Voice
---

# Host the Connector as a Visualforce Page

You can also host your connector as a Visualforce page in Salesforce and package it.

1.  Inside your connector, call this command:

    ```nolang
    // Generates files at dist/ for the connector
    $ npm run build:dev
    // (you can use npm run build:prod to generate minified js files)
    ```

2.  Add these files to `main/default/staticresources` in the Salesforce DX project.
3.  Make sure you have the corresponding `-meta.xml` files for the resources added in `staticresources`. For help adding static resources, see [Salesforce DX Project Structure and Source Format](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_source_file_format.htm)**.**
4.  Create a connector Visualforce page inside `scv-external-telephony-quickstart/force-app/main/default/pages/` as follows:

    ```nolang
    <apex:page>
    <apex:includeScript value="{!$Resource.REPLACE_WITH_CONNECTOR_RESOURCE_NAME}"/>
    </apex:page>
    ```

5.  Update adapterUrl and reqAdapterUrl to /apex/`<namespace>`\_\_`<connector visual force page name>` in the ConversationVendorInfo file of your Salesforce DX project.
6.  Create and install a new package version.

**note:** For different calls to SCRT2 such as transcription, call recording, and create voice call (salesforce-scrt.com/telephony/v1 ), you need a standalone server which can receive requests from the Visualforce page connector and call SCRT2 using JWT.

Alternatively, you can use the Apex web service. The Visualforce page connector can call the Apex web service, which can call the SCRT2 endpoints with a valid JWT token for voice call creation and transcription. For information on Apex Web Services, see [Exposing Apex Classes as REST Web Services](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_rest.htm).
