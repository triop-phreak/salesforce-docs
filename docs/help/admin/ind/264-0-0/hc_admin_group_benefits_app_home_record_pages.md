---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a41f33c4ef863008b8bd6acf2fc548ce735453892dcbdbadcd275ce153be59c
title: Set Up the Group Benefits App Home Page and Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_group_benefits_app_home_record_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app_home_record_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6418d46b4c6ca846ff3f64f0c9b2bbc1b5129ed7d3b0bc7e98a5eaff0684bcb
description: Give internal sales agents access to small group quoting and enrollment workflows by adding actions to the Action Launcher on the Group Benefits app home page and record pages. Add the Small Group Quoting and Group Benefits Enrollment OmniScripts to custom tabs on the account and opportunity pages. Add census management, enrollment, and mid-term adjustment components from the Insurance managed package to the account and quote pages.
products:
  - Health
release: "264"
---
# Set Up the Group Benefits App Home Page and Record Pages

Give internal sales agents access to small group quoting and enrollment workflows by adding actions to the Action Launcher on the Group Benefits app home page and record pages. Add the Small Group Quoting and Group Benefits Enrollment OmniScripts to custom tabs on the account and opportunity pages. Add census management, enrollment, and mid-term adjustment components from the Insurance managed package to the account and quote pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, the Insurance managed package, and the Insurance Industries Extension managed package</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d186920e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d186920e66 ">To update Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d186920e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d186920e66 ">To create an Action Launcher deployment: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d186920e66 ">Industry Service Excellence permission set</td>

          </tr>
        </tbody>
      </table>

1. Add Small Group Quoting and Group Benefits Enrollment actions to the Action Launcher on the Group Benefits app home page and on record pages.
    
    1. From Setup, in the Quick Find box, enter Action Launcher, and then click **Deployments**.
    
    1. Click **New Deployment**.
    2. Enter a name and select the **OmniScripts** action type.
    3. Select the objects used by your sales agents, such as Account and Opportunity.
    4. Find and add the Small Group Quoting and Group Benefits Enrollment actions.
    5. To add the Action Launcher component to a page, click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/gear.png), and then select **Edit Page**. Drag the Action Launcher component onto the page. In the Properties pane, in the Action Launcher Deployment field, add the deployment.
    
    You can also create a FlexCard that launches the Small Group Quoting or Group Benefits Enrollment OmniScript, and then add the FlexCard to the Group Benefits app home page. See [Set Up a FlexCard in the FlexCard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_set_up_a_flexcard_in_the_flexcard_designer_37646.htm&type=5&language=en_US).
2. Add the Small Group Quoting and Group Benefits Enrollment OmniScripts to custom tabs on the account and opportunity pages.
    1. On a record page, click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/gear.png), and then select **Edit Page**.
    2. Click the Tabs component, and then click **Add Tab**.
    3. Click the new tab. For Tab Label, select **Custom**, and then enter a custom label.
    4. Drag the OmniScript component to the tab. In the Properties pane, for Type, enter GroupBenefits. For SubType, enter SmallGroupQuoting to add the small group quoting workflow, or Enrollment to add the enrollment workflow.
3. Add enrollment and mid-term adjustment components to the account page.
    
    These components are installed with the Insurance managed package.
    
    1. From the App Launcher, find and select **Group Benefits**. Then open an account.
    2. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/gear.png), and then select **Edit Page**.
    3. Add a custom tab called Enroll Members.
        
        To add a custom tab, follow steps similar to the ones in the previous step.
    4. Drag the OmniScript component to the new tab. In the Properties pane, for Type, enter LGE. For SubType, enter enrollmentProcess.
    5. Click the Mid-Term Adjustments tab.
    6. Drag the Mid-Term Adjustments component to the canvas.
4. Add census management and mid-term adjustment components to the Quote page.
    
    These components are installed with the Insurance managed package.
    
    1. From the App Launcher, find and select **Group Benefits**. Then open a quote.
    2. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/gear.png), and then select **Edit Page**.
    3. Click the Large Group Plans tab.
    4. Drag the Insurance Group Quoting LWC component to the canvas.
    5. Click the Mid-Term Adjustments tab.
    6. Drag the Mid-Term Adjustments component to the canvas.