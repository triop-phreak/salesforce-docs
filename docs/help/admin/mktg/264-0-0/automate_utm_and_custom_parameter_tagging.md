---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecb9dbc545c1537f9b43605b1991f2f92e97107196ca73393d7243c17e71d4f7
title: Configure UTM and Custom Parameters for Your Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/automate_utm_and_custom_parameter_tagging.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.automate_utm_and_custom_parameter_tagging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 312b410b7a12668ed0ada2370c18db3c3bf882a129c191518ea29859191fc41d
description: Configure Urchin Tracking Module (UTM) and custom tracking parameters for your links. Add fallback values so links remain tagged when editors don't enter values for individual links.
products:
  - Marketing
release: "264"
---
# Configure UTM and Custom Parameters for Your Links

Configure Urchin Tracking Module (UTM) and custom tracking parameters for your links. Add fallback values so links remain tagged when editors don't enter values for individual links.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Next <strong>Growth</strong> and <strong>Advanced</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5976e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5976e68 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5976e68 ">
              <p>Marketing Cloud Manager permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>

          </tr>
        </tbody>
      </table>

Tracking parameters tell analytics tools where traffic comes from and which campaigns drive engagement. Configure default values for links in your business unit, and add fallback values when editors don't enter link-specific values.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note Even if you don't plan to set up business units, enabling business units is a necessary prerequisite for this feature. To enable business units, from Setup, under **Marketing Cloud**, go to **Business Units**, and then select **Enable Business Units**.

1. From **Setup**, under **Marketing Cloud**, go to **Web Tracking**, and then select **Manage Link Parameters**.
2. Set values for the standard parameters: **Medium**, **Source**, **Campaign**, **Content**, and **Term**.
3. For each parameter, enter a fallback value to use when the parameter value is empty.
    
    Fallback values keep links tagged when an editor doesn't enter a specific value for a link.
4. To track values that the standard parameters don't cover, select **Add Custom Parameters**.
5. Save your changes.