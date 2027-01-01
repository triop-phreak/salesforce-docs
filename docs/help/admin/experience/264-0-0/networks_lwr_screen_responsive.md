---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df27347fd2b63b218250ec06ddf2b444c245d5ce76312b5b5eb89e7d0d5590c2
title: Assign Screen-Responsive Property Values in Custom Components in Enhanced LWR Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_lwr_screen_responsive.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_lwr_screen_responsive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f77d720c85b5520a97657fd07ee9a4888cc2ca6c1d0bfcf23785961f948df830
description: Specify different values for desktop, mobile, and tablet displays for string or integer property types in custom Lightning web components in enhanced LWR sites. With screen-responsive properties, the component uses the correct property value based on the end user’s screen size.
products:
  - Experiences
release: "264"
---
# Assign Screen-Responsive Property Values in Custom Components in Enhanced LWR Sites

Specify different values for desktop, mobile, and tablet displays for string or integer property types in custom Lightning web components in enhanced LWR sites. With screen-responsive properties, the component uses the correct property value based on the end user’s screen size.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;release=264.0.0&amp;type=5">Enhanced LWR sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120309e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120309e79 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120309e79 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                  of the site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate
                  <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Screen-responsive properties are available only when the component developer has programmatically declared those properties to be screen responsive.

1. In Experience Builder, select the custom component.
    
    In the component’s property panel, an icon indicates the properties that are screen responsive.
    
    ![Section property panel, showing screen-responsive icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/screen_responsive_icon.png)
2. Specify the property value for the current screen size.
    
    By default, smaller screen sizes inherit the property values that you specify for larger screen sizes.
3. To specify a property value for a different screen size, use the menu in the navigation bar to select another view mode.
    
    ![View Mode menu in navigation bar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/view_mode_lwr.png)

#### See Also

- [_LWR Sites for Experience Builder_: Make a Custom LWR Component Screen-Size Responsive](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/get_started_responsive_properties.htm)