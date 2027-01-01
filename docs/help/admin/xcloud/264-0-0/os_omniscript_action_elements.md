---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71230a8d7995b0753bef29e59d288fb845d28be0613f91344ea2870cfae10b94
title: Omniscript Action Elements (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscript_action_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_action_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9948c8118f33a6985874e96f950b3f7e6ab272d79cf0c0548e8e34b1a4bb7a3
description: For the managed package runtime, this table provides information about Omniscript action elements.
products:
  - Omnistudio
release: "264"
---
# Omniscript Action Elements (Managed Package)

For the managed package runtime, this table provides information about Omniscript action elements.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Use unique names for Omniscript elements and Omnistudio Data Mapper response nodes.

To download the component HTML Templates, see [Omniscript Element Reference (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_element_reference.htm&release=264.0.0&type=5 "For the managed package runtime, this guide contains explanations of the different elements that can be added to an Omniscript, such as Omnistudio Data Mapper actions. Each element uses an extendable Lightning web component or customizable HTML template. There are separate templates used for Lightning Player and Classic Player. Classic Player is no longer supported, however, Classic templates for Summer 17 and v15 are still available.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d270919e66">
            <p style="margin-bottom:0;">Element Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d270919e72">
            <p style="margin-bottom:0;">Element Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d270919e78">
            <p style="margin-bottom:0;">Template</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d270919e84">
            <p style="margin-bottom:0;">Reference</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">Calculation Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The Calculation Action element calls the Vlocity Calculation Service and
              Data Mapper; it returns results to Omniscript.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p>vlcRemoteAction.html</p>
            <p style="margin-bottom:0;">vlcRemoteActionBtn.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Integrating Omniscript with Vlocity Calculations</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">Data Mapper Extract Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The Data Mapper Extract Action element makes a Data Mapper outbound call to
              populate an Omniscript with data from SFDC objects. Inputs Data Mapper
              Interface name and input parameters.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p>vlcRemoteAction.html</p>
            <p style="margin-bottom:0;">vlcRemoteActionBtn.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Data Mapper Extract Action</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">Data Mapper Post Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The Data Mapper Post Action commits data from Omniscript to SFDC objects.
              Inputs Data Mapper Interface name, Data JSON of Omniscript, and filesMap.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p>vlcRemoteAction.html</p>
            <p style="margin-bottom:0;">vlcRemoteActionBtn.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Data Mapper Action</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">Data Mapper Transform Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The Data Mapper Transform Action sends the full Omniscript Data JSON to Data
              Mapper and returns the mapping from the Data Mapper.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p>vlcRemoteAction.html</p>
            <p style="margin-bottom:0;">vlcRemoteActionBtn.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Omniscript Data Mapper Transform Action </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">Delete</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">Deletes specified records from an sObject. Objects are specified by Id, and
              best practice is to use a merge field to refer to an Id or a list of Ids in
              the data JSON.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p>vlcRemoteAction.html</p>
            <p style="margin-bottom:0;">vlcRemoteActionBtn.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p>If the data JSON contains a list of accounts like this:</p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>  {
    "Account": [
      {
        "accId": ["001f400000EPQ8o", "001f400000BAkbn"]
      }
    ]
  }	</code></pre>
            <p>You can delete it by specifying the following merge field in the Path to Id
              field: %Account:accId%</p>
            <p style="margin-bottom:0;">To specify messages to be displayed to users when the operation succeeds or
              fails, set the corresponding fields in the Error Messages section.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">DocuSign Envelope Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The DocuSign Envelope Action element sends an email that contains the
              prefilled documents for signing or reviewing. It can be sent to one or more
              recipients.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p>vlcRemoteAction.html</p>
            <p style="margin-bottom:0;">vlcRemoteActionBtn.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Using the DocuSign Envelope Action to Email Documents Signature </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">DocuSign Signature Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The DocuSign Signature Action element displays a modal containing a DocuSign
              document. The Omniscript user can sign the document directly from the modal
              and download a PDF of the signed document.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p>vlcRemoteAction.html</p>
            <p style="margin-bottom:0;">vlcRemoteActionBtn.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Using the DocuSign Signature Action to Sign Documents From Within an
              Omniscript </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;" id="os_omniscript_action_elements__UUID-42907245-b2d6-ff12-baf6-ef89432b5ef8_para-idm693142846330928"><a name="os_omniscript_action_elements__UUID-42907245-b2d6-ff12-baf6-ef89432b5ef8_para-idm693142846330928"><!-- --></a>Done
              Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The Done Action ends and Omniscript. It returns the user either to where the
              script was launched or a custom URL.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p style="margin-bottom:0;">vlcDoneAction.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Omniscript Done Action </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">Email Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The Email Action uses the <a href="https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_sendemail.htm" target="_blank">Salesforce Email API</a> to either send
              an email template to the email address of a User, Lead or Contact or send an
              email body defined in the action configuration to any email address.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p>vlcRemoteAction.html</p>
            <p style="margin-bottom:0;">vlcRemoteActionBtn.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Omniscript Email Action </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">Integration Procedure Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The Integration Procedure Action element allows multiple actions to be run
              as a headless service (lacking a UI) through JavaScript or Apex Service.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p>vlcRemoteAction.html</p>
            <p style="margin-bottom:0;">vlcRemoteActionBtn.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Integration Procedures </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">Navigate Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">Navigate to another page or component using the Navigate Action.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p style="margin-bottom:0;">Omniscript ReadMe Reference</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Navigate Action </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">Matrix Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The Matrix Action calls a matrix through an Omniscript.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p>vlcRemoteAction.html</p>
            <p style="margin-bottom:0;">vlcRemoteActionBtn.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Omniscript Matrix Action</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">PDF Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The PDF Action element inputs Data JSON to Data Mapper Transform. It returns
              a filled PDF based on Omniscript elements.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p>vlcRemoteAction.html</p>
            <p style="margin-bottom:0;">vlcRemoteActionBtn.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Add a PDF Action to an Omniscript</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">Post to Object Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The Post to Object Action component commits an entire Omniscript to
              Application custom object. Inputs full JSON of Omniscript and filesMap.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p>vlcRemoteAction.html</p>
            <p style="margin-bottom:0;">vlcObjectPostActionBtn.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Omniscript Post to Object Action </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">Remote Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The Remote Action element calls an Apex class that implements
              VlocityOpenInterface. Inputs Data JSON of the Omniscript.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p>vlcRemoteAction.html</p>
            <p style="margin-bottom:0;">vlcRemoteActionBtn.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Omniscript Remote Action </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">HTTP Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The HTTP Action calls an HTTP API that allows Apex, Named Credentials,
              SOAP/XML, or Web. Inputs Data JSON of the Omniscript.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p>vlcRemoteAction.html</p>
            <p style="margin-bottom:0;">vlcRemoteActionBtn.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">HTTP Action </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">Review Action</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The Review Action component navigates to a redirect page containing Data
              JSON of the Omniscript.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p>vlcRemoteAction.html</p>
            <p style="margin-bottom:0;">vlcRemoteActionBtn.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Omniscript Review Action </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">Set Errors</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">The Set Errors element handles failures from users of the Omniscript.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p style="margin-bottom:0;">vlcEmpty.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Set Errors in an Omniscript </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e66 ">
            <p style="margin-bottom:0;">Set Values</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e72 ">
            <p style="margin-bottom:0;">Set Values handles values of elements on a hidden node, current, or future
              step.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e78 ">
            <p style="margin-bottom:0;">vlcEmpty.html</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d270919e84 ">
            <p style="margin-bottom:0;">Set Values in an Omniscript </p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Common Action Element Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_common_action_element_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Action elements can be either rendered as a button when placed in a Step or Block or run remotely if placed between steps. In either case, you can specify a redirect page, where the user can proceed to the next Step or Action, or if a button, back to the source Step.
- **[Calculation Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_calculation_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, call a Vlocity Calculation Procedure directly from an Omniscript using the Calculation Action.
- **[Omnistudio Data Mapper Extract Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_extract_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, invoke a Data Mapper Extract to retrieve data from one or more related Salesforce objects. You can also use formulas and complex field mappings.
- **[Omnistudio Data Mapper Post Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_post_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, a Data Mapper Post Action invokes a Data Mapper Load to write data to one or more Salesforce objects.
- **[Omnistudio Data Mapper Transform Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_transform_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, invoke a Data Mapper Transform to restructure, rename, and convert data. Unlike Data Mapper Extracts and Loads, Transforms do not read or write Salesforce data.
- **[Omnistudio Data Mapper Turbo Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_turbo_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, beginning with Vlocity Insurance and Health Spring '20, Invoke a Data Mapper Turbo Extract to retrieve data from a single Salesforce object. Unlike a standard Data Mapper Extract, a Data Mapper Turbo Extract doesn't support formulas or complex field mappings.
- **[Delete Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_delete_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to delete one or more sObject records by using the Delete Action. Use an Object's Record Id to determine which record to delete. Vlocity recommends using a merge field in the Path to Id field that refers to an Id or a list of Ids in the data JSON.
- **[DocuSign Envelope Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_docusign_envelope_action_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, this page contains information on DocuSign Envelope Action Properties.
- **[DocuSign Signature Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_docusign_signature_action_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, this page contains information on DocuSign Signature Action Properties.
- **[Done Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_done_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Done Action ends the Omniscript and returns the user either to where the script was launched or a custom URL. This page explains the settings to configure for the Done Action.
- **[Email Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_email_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Omniscript Email Action uses the Salesforce Email API to either send an email template to the email address of a User, Lead, or Contact or to send an email body defined in the action configuration to any email address.
- **[HTTP Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_http_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, call internal and external web services from Omniscript without coding or making Salesforce API calls using the HTTP Action.
- **[Integration Procedure Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, invoke an Integration Procedure to retrieve Salesforce data and external data.
- **[Navigate Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, navigate to various Salesforce experiences from Omniscript using the Navigate Action element.
- **[Matrix Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_matrix_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Omniscript Matrix Action enables you to retrieve a value from a calculation matrix by specifying the required input parameters.
- **[Remote Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_remote_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, call Apex classes from Omniscript using the Remote Action element.
- **[Review Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_review_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Skip Elements—Hides Steps, Blocks, or individual Elements from the Review page. To configure this element:
- **[Set Errors Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_errors_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, this page contains information on Set Errors Action Properties.
- **[Set Values Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_values_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, this page contains information on Set Values Properties.