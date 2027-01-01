---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66ce9b8cc008229a551845b93dff7dddcdb5da4b775842bcb2c7b0bbb521bd84
title: Add a QR Code to an Assessment Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/use_qr_codes_on_assessment_forms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.use_qr_codes_on_assessment_forms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c93b67f406bbebe9782bf390d95a1b029e4093427871ff07bf2d42aefb3081e
description: Include a QR code on a form to let respondents open the URL or application from their mobile device. For example, respondents can scan the QR code to open a third-party application and upload documents for identity verification and screening.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add a QR Code to an Assessment Form

Include a QR code on a form to let respondents open the URL or application from their mobile device. For example, respondents can scan the QR code to open a third-party application and upload documents for identity verification and screening.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3225e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3225e60 ">To add a Discovery Framework QR code element to an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3225e60 "><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View
                permissions information</a>.</td>

          </tr>
        </tbody>
      </table>

1. From the Omniscript Designer Build panel, under Inputs, drag the **QR Code** element onto the canvas.
2. To configure the QR Code element, click the Discovery Framework QR Code element on the canvas to open the Properties panel.
    
    ![A QR code with a callout on the words Please scan the QR code below](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/discovery_framework/images/discovery_framework_qrcode.png)
    
    This table shows the UI element on the component and the corresponding property in the Properties panel to configure.
    
     
    | UI Element | Property |
    | --- | --- |
    | The tile of the component (1) | Title |
    
    This table shows the configurations supported for the QR Code element and the corresponding properties in the Properties panel to configure.
    
     
    | Configuration | Property |
    | --- | --- |
    | The URL to attach to the QR Code | URL |
    | The preferred version for the QR image code | QR Code Image Size |
    | The preferred error correction value | Error Correction Level |

Watch this video to learn how to include a QR code on a form for a Financial Services scenario.

.

If you aren’t able to watch the view in full screen, open the video on a new tab: [![Play button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/discovery_framework/images/discovery_framework_play_button.png) Get to Know the Discovery Framework QR Code Element](https://salesforce.vidyard.com/watch/gMDd5rnZVuH1F5g9AfQMCx).