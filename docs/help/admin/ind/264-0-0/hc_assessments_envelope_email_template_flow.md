---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55bdcbcbcc3c155f6566e12125b4d08ff7a133eb4c55527dce4b0ecae298b1ca
title: Customize the Assessment Envelope Email Template Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_assessments_envelope_email_template_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_assessments_envelope_email_template_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b2191c62d206ffcd018a3b316436146fd457d931f86928e43db4f854197650a
description: The Send Assessment Envelope Email flow is provided as a standard flow template. You can clone the template and customize it to suit your business processes.
products:
  - Health
release: "264"
---
# Customize the Assessment Envelope Email Template Flow

The Send Assessment Envelope Email flow is provided as a standard flow template. You can clone the template and customize it to suit your business processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Health Cloud Customer Community or Health Cloud Customer Community Plus license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d143119e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143119e60 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143119e60 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143119e60 ">To run a flow</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143119e60 ">Run Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143119e60 ">To access flow template</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143119e60 ">Assessment Envelope</td>

          </tr>
        </tbody>
      </table>

The Send Assessment Envelope Email template flow finds an appropriate email address to send a notification to if you place the Assessment component on a Case, Account, or Contact page.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the list of templates, select **Send Assessment Envelope Email**.
4. Click **Create**.
5. Open the **Toolbox**.
6. In the Constants section click **ExperienceCloudSiteUrl**.
7. In the Value field, enter the Experience Cloud site url of the site you set up to contain the Assessments component. Replace https://updatethisurl.internal.site.com/mypage/s.
8. Click **Done**.
9. In the Text Templates section, click **EmailBody**.
10. Edit the body of the email for style and content.
11. Click **Done**.
12. Further customize the flow according to your business requirements.
13. **Save** your changes.
14. **Activate** the flow.

#### See Also

- [_Salesforce Help_: Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5&language=en_US)
- [_Salesforce Help_: How to Check Your Experience Cloud Site URL](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_cloud_slash.htm&type=5&language=en_US)