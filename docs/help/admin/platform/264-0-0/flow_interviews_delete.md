---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b163c4cb6beec903f03603e467e2823ae2befd26b36b60882574cdf7d39ae302
title: Delete a Flow Interview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_interviews_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_interviews_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e17875d7b504625dd63b686f5623b3cde722477c477932d4a0888291bc083c1d
description: If you paused a flow interview and don’t plan to resume it, delete it. By removing unnecessary flow interviews, you make sure that your pending list includes only flow interviews that you still plan to act on.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Delete a Flow Interview

If you paused a flow interview and don’t plan to resume it, delete it. By removing unnecessary flow interviews, you make sure that your pending list includes only flow interviews that you still plan to act on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d272616e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d272616e62 ">To delete a flow interview:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d272616e62 ">
              <p>Run Flows</p>
              <p>OR</p>
              <p style="margin-bottom:0;">The <samp class="parmname">Flow User</samp> field is selected on
                the user's detail page</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Find the paused flow interviews. Your administrator’s configuration determines where to find them.
    
    1. To find paused flow interviews in Salesforce Classic, from the Home tab, go to the Paused Flow Interviews related list.
    2. To find paused flow interviews in the Salesforce mobile app, from the menu icon, find and select **Paused Flows**.
    3. To find paused flow interviews in the Automation app, from the App Launcher, find and select **Automation**, and then go to the Monitor tab.
    
    If you paused a flow interview and can’t find the place where you’re supposed to resume flow interviews from, contact your admin.
2. Delete the flow interview that’s no longer necessary.

#### See Also

- [Flow Interviews](https://help.salesforce.com/s/articleView?id=platform.flow_interviews.htm&release=264.0.0&type=5 "A flow interview is a running instance of a flow. A flow is an application built by your administrator that asks you for inputs and does something in Salesforce based on those inputs.")
- [Resume a Flow Interview](https://help.salesforce.com/s/articleView?id=platform.flow_interviews_resume.htm&release=264.0.0&type=5 "If you paused a flow interview, resume it after you have all the necessary information. If you pause a flow interview and the associated flow is updated before you resume, the resumed flow interview doesn’t use the updated flow. Instead, it uses the version of the flow that was active when you paused.")