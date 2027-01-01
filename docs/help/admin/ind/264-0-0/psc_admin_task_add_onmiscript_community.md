---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4f107897094b1bdf875434cd590eae0c57238c25a305d74a515b969763daddc
title: Add Omniscript Forms to an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_task_add_onmiscript_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_task_add_onmiscript_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5222c66fbac1918002d0ff201304a1124adeb8121bccd4e1ad1418f0e5a45f4e
description: Add the Omniscript Lightning component to a Public Sector site so that constituents can complete online applications using dynamic forms.
products:
  - Public Sector
release: "264"
---
# Add Omniscript Forms to an Experience Cloud Site

Add the Omniscript Lightning component to a Public Sector site so that constituents can complete online applications using dynamic forms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10224e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10224e63 ">To create, customize, and publish Experience Cloud sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10224e63 ">View Setup and Configuration AND Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, search for Digital Experiences and then select **All Sites**.
2. Next to your site name, click **Builder**.
3. Create or go to the page where you want to add an Omniscript form.
4. Click ![The Components icon, which is a lightning bolt](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/components_icon.png), and drag the **Omniscript** component onto the content area of the page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note If you don't see the Omniscript component, check your Content Security Policy level. You may need to change it from Strict to Relaxed. For information, see [Select a Security Level in Experience Builder Sites](https://help.salesforce.com/s/articleView?id=experience.networks_security_csp_scriptlevel.htm&type=5&language=en_US).
5. To identify which Omniscript to use in the component, in the properties panel, select the Type, SubType, and Language that you specified when you created the Omniscript form.
6. Repeat to add other forms to your site as necessary.
7. Preview your changes and publish them when you're finished.

#### See Also

- [Add Your Omniscript to an Experience Cloud Page](https://help.salesforce.com/s/articleView?id=xcloud.os_add_your_omniscript_to_an_experience_page_19992.htm&type=5&language=en_US)