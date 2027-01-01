---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5174eb990983bd0cfc96011c8f73f0dfcd07a5d72934e33844bdc43c223b5c5
title: Create Component Variations in Enhanced LWR Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_expression_based_variations_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_expression_based_variations_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 252b05ffcdaead9542b1c4c33234630604e482264e7e0f989d325e3be51263a8
description: Use Expression-Based Component Variations to create multiple versions of your component and assign visibility rules to target specific customer groups with each variation. Component Variations gives your site more flexibility and better opportunities to cater to individual customers and create the best experience possible.
products:
  - Experiences
release: "264"
---
# Create Component Variations in Enhanced LWR Sites

Use Expression-Based Component Variations to create multiple versions of your component and assign visibility rules to target specific customer groups with each variation. Component Variations gives your site more flexibility and better opportunities to cater to individual customers and create the best experience possible.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81823e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81823e79 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81823e79 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81823e79 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81823e79 ">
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

You can create variations for any component from the Component Variations icon.

1. From Experience Builder, select a component that appears on the canvas or add a new one.
2. Click the Component Variations icon at the top of the properties panel.
3. Click **+New Component Variation**.
4. Enter a name and save your variation. Your new variation is now listed in the Draft Variations section. It remains in draft state until you add a visibility rule.
    
    You can change your component name later by selecting the settings dropdown and clicking **Edit Name**.
5. To differentiate your variation from the default component, select your variation and update the options on the Settings and Style tabs. When you’re ready to make the variation visible, go to the Visibility tab.
6. Click **+Add Visibility Rule**. Create a rule with one or several conditions. Show or hide your variation when the conditions are met.
7. Save your visibility rule. Your variation is now available in a published state and appears to site visitors when the conditions are met.
8. After you create multiple variations, prioritize them from the Variations dropdown by dragging them into the appropriate order.

Things to keep in mind:

- Each component can have up to 15 variations.
- Priority kicks in when a condition is true for more than one variation. If no conditions are true for any variation, the default component is shown.
- When a component has variations, the variations icon appears on the canvas next to the component name.
- The default component is the original version that your variations are based on. For the default component (Default) is listed next to the component name in the variations list and in the component title.