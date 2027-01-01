---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea25eb9dee6311c8682de7169df875300653960bc12f805f3a24ba3a6aff3796
title: Create a Context Service Transform Plug-In
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_transform_plugin_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b395a5470aded15d278d41241df7d475991e5503b6995ecbc7ddaa5b1e7ed27
description: Build hierarchies, group related records, or perform custom calculations by creating a custom Apex class that transforms token data before document generation.
products:
  - Salesforce Document Generation
release: "264"
---
# Create a Context Service Transform Plug-In

Build hierarchies, group related records, or perform custom calculations by creating a custom Apex class that transforms token data before document generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18546e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18546e73 ">To create a transform plug-in:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18546e73 ">DocGen Designer</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Define and validate the context definition and mapping. See [Context Service for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_docgen_one.htm&type=5&language=en_US).
- Understand the JSON structure of the token data returned by the context service.
- Make sure that you’ve mapped all referenced attributes.

1. Create an Apex class that implements ind\_docgen\_api.OpenInterface.
2. For invokeMethod, route the the transformTokenData method name.
3. Read the TokenData value from the input map.
4. Transform the token data.
5. Write the transformed TokenData value to the output map.
6. Deploy your Apex class.

Make sure that the document template uses the context service as the token mapping method. See [Associate a Transform Plug-In with a Document Template](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_associate.htm&release=264.0.0&type=5 "Configure a document template to use a custom Apex transform plug-in during document generation. Document generation calls the transform plug-in automatically at run time.").

- **[Transform Plug-In Requirements](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_requirements.htm&release=264.0.0&type=5)**  
    Review required and optional configuration for the context service transform plug-in.
- **[Required Input and Output Parameters](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_req_parameters.htm&release=264.0.0&type=5)**  
    Understand the input and output contract for the Context Service transform plug-in.