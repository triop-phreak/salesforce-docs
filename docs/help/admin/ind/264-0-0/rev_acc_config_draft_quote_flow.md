---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1d7ac8c63d97218d02808bb53a55e055d9faecfcd580ae72dc956f6ca816385
title: Customize the Send Email with Draft Quote PDF Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_config_draft_quote_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_config_draft_quote_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fa567fd082c3cb641561639eb28e2d74b7d3f0aaef9dbccbae51b0b13d53548
description: Customize the flow to use the email templates and quote PDF templates specific to your requirements.
products:
  - Revenue Cloud
release: "264"
---
# Customize the Send Email with Draft Quote PDF Flow

Customize the flow to use the email templates and quote PDF templates specific to your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d33574e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33574e79 ">To create, edit, and activate the screen flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33574e79 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33574e79 ">To edit an HTML Classic email template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33574e79 ">Edit HTML Templates</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33574e79 ">To edit a Visualforce email template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33574e79 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [View and Edit Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.admin_viewing_emailtemplates.htm&type=5&language=en_US)
- [Create, Preview, and Activate Quote Templates](https://help.salesforce.com/s/articleView?id=sales.quotes_template_create.htm&type=5&language=en_US)
- [Activate or Deactivate a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_activate.htm&type=5&language=en_US)

## Configure the Email Template for Draft Quote Sharing

Before configuring the template, install the Draft Quote Sharing bundle. To change only the default subject or message, edit the email template included with the bundle and verify the updated content from Email Draft Quote. Changing the included template doesn't require updating the flow. To use a different template, prepare the template with the subject and message for your sales process and record its developer name. Use the permissions required for the template's type. To set the template in the flow, complete these steps.

1. From Setup, search for and select **Flows**.
2. Open Send Email with Draft Quote PDF in Flow Builder, and then save it as a new version.
3. Open the Review Draft Quote Email screen, and then select the **Send Draft Quote** component.
4. In Email Template Developer Name, enter the developer name for the required email template.
    
    Leave the field blank to use the default email template.
5. Save your changes.
6. Test the flow with a representative quote and activate the tested version.
    
    Verify the subject, message, and resolved merge fields. Confirm that the To field is prefilled and the quote PDF is attached. Sales reps can still edit the individual email before sending.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

A sales team uses an email template with a standard greeting and instructions for reviewing the quote. Setting that template's developer name in the flow supplies the same starting message for each email.

## Configure the Quote PDF Template for Draft Quote Sharing

Before configuring the template, install the Draft Quote Sharing bundle. Then from Setup, prepare and activate a Salesforce Classic quote template in Quote Templates and record its name.

1. From Setup, search for and select **Flows**.
2. Open Send Email with Draft Quote PDF in Flow Builder, and then save it as a new version.
3. Open the Review Draft Quote Email screen, and then select the **Send Draft Quote** component.
4. In Quote Template Name, enter the classic quote template name. To use the default template, leave the field blank.
5. Save your changes.
6. Test the flow with a representative quote, and then activate the tested version.
    
    Before each test, change the test quote or one of its line items so that the action generates a new PDF version. Review the attached PDF to verify the document's fields and layout. If you retain a blank input with multiple active templates, test the PDF generated from each supported template.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example A sales team that sells cloud services uses a quote template that includes its subscription terms. Setting the template name in the flow applies that layout without asking sales reps to select a template.