---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40db8be8c957304a63cd09106c54f350ebfc254fd15e2d80227d0b9cd4c176fe
title: Configure External User Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_assessments_configure_guest.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_assessments_configure_guest.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03a124aaa38a890f52b152633bf9ed988fbd6d0fa93bf0d2badca07be0fc2b20
description: Turn on external user assessments, and then select the customized Send Assessment Email template flow to use to send assessment notifications to patients. Select the default expiration date for the assessment envelopes.
products:
  - Health
release: "264"
---
# Configure External User Assessments

Turn on external user assessments, and then select the customized Send Assessment Email template flow to use to send assessment notifications to patients. Select the default expiration date for the assessment envelopes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Health Cloud Customer Community or Health Cloud Customer Community Plus license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90015e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90015e60 ">To configure assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90015e60 ">Industries Assessment permission set license</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Assessment, and select **Assessment Settings**.
2. **Turn On** External User Assessments.
3. Set the default number of days until the assessment envelope expires.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note The assessment envelope contains all the assessments that the user assigns to the patient. The user can change the default expiration date before sending the assessments, but the expiration date can’t exceed 30 days.
4. In Send Email Assessment Flow, click **Edit**.
5. Select the Send Email Assessment Flow that is customized to meet your business processes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If the Send Email Assessment Flow isn’t in the dropdown, check to see if it’s activated. See [Customize the Assessment Envelope Email Template Flow](https://help.salesforce.com/s/articleView?id=ind.hc_assessments_envelope_email_template_flow.htm&release=264.0.0&type=5 "The Send Assessment Envelope Email flow is provided as a standard flow template. You can clone the template and customize it to suit your business processes.")
6. Save your work.