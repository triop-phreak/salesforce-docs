---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 065bd5e3d40901a919382cdefcfc533447686e40df6a7dbff03a67e499441ca9
title: Add the Small Group Quoting Workflow from Health Cloud to an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_group_benefits_app_quote_experience.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app_quote_experience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf03e72e01ed99d7bd9ad884199161d90a1cd7fa49ae77bcdbc36b2eec75610f
description: Add the small group quoting workflow to the portals used by your external insurance agents and brokers.
products:
  - Health
release: "264"
---
# Add the Small Group Quoting Workflow from Health Cloud to an Experience Cloud Site

Add the small group quoting workflow to the portals used by your external insurance agents and brokers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, the Insurance managed package, and the Insurance Industries Extension managed package</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d196941e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d196941e66 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d196941e66 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND View Setup and Configuration
                AND
                an experience
                admin, publisher, or builder in that site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d196941e66 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d196941e66 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND an experience admin or publisher in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

The Enrollment OmniScript for Group Benefits isn’t supported on Experience Cloud sites.

You can add the Small Group Quoting OmniScript from Health Cloud to an Experience Cloud site you created from scratch or to a site you created based on the Broker Experience template available with Insurance.

Before you add the Small Group Quoting OmniScript to your site, you must create a version of it without the step that calls the Document Generation OmniScript. Experience Cloud sites don’t support nested OmniScripts. In your new version, in the GroupQuoteCreated step, remove the Create a Quote Document navigation action that calls the Document Generation OmniScript. Or, to give Experience Cloud users the option to create a quote document, incorporate steps from the Document Generation OmniScript directly into the new version of the Small Group Quoting OmniScript.

1. In Experience Builder, on your Experience Cloud site, create a separate standard page for the small group quoting workflow.
2. Drag the OmniScript component from the Components panel onto each page.
    
       
    | WORKFLOW | TYPE | SUBTYPE | LANGUAGE |
    | --- | --- | --- | --- |
    | Small Group Quoting | GroupBenefits | The SubType of your custom SmallGroupQuoting OmniScript | Multi-Language |
3. In Page Settings for each page, for the Page Access property, select **Requires Login**.
4. Click **Publish**.