---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96edda6b8d5b7fb7629e49c1115798c245771f9863c1ea7773597b24f0bcabda
title: Resume a Flow Interview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_interviews_resume.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_interviews_resume.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ac41b0f5eb825cad0a42eb7874724eb64b95b3f58ac59ca54a68811a8edb223
description: If you paused a flow interview, resume it after you have all the necessary information. If you pause a flow interview and the associated flow is updated before you resume, the resumed flow interview doesn’t use the updated flow. Instead, it uses the version of the flow that was active when you paused.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Resume a Flow Interview

If you paused a flow interview, resume it after you have all the necessary information. If you pause a flow interview and the associated flow is updated before you resume, the resumed flow interview doesn’t use the updated flow. Instead, it uses the version of the flow that was active when you paused.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d73786e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73786e62 ">To resume a flow interview:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73786e62 ">
              <p>Run Flows</p>
              <p>OR</p>
              <p style="margin-bottom:0;">The <samp class="parmname">Flow User</samp> field is selected on
                the user's detail page</p>
            </td>

          </tr>
        </tbody>
      </table>

If you entered values before you paused, all valid values are restored to those fields when you resume. If you don’t see something that you entered before you paused, that value was invalid and the flow didn’t save it. For example, if you enter “Acme, Inc.” for a field that only accepts numbers and then pause, that field is blank when you resume the flow interview.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_warning.png)

Warning When you resume a flow interview, that flow interview is removed from your Paused Flow Interviews list. If you resume a flow interview and then change your mind, click **Pause**. If you close the flow interview before pausing, you can’t resume the flow interview later.

1. Find the paused flow interviews. Your administrator’s configuration determines where to find them.
    1. To find paused flow interviews on an Experience Builder site page, from the Components panel, drag the Paused Flows component onto the page.
    2. To find paused flow interviews in Salesforce Classic, from the Home tab, go to the Paused Flow Interviews related list.
    3. To find paused flow interviews in the Salesforce mobile app, from the menu icon, find and select **Paused Flows**.
    4. To find paused flow interviews in the Automation app, from the App Launcher, find and select **Automation**, and then go to the Monitor tab.
2. Resume the paused flow interview.