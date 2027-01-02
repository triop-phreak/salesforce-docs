---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85da0784ff2302245823c1f8ca20917ae8a3830c1c51cacf5aecdeeba5eeac6c
title: CSS Overrides Migration for the Panels Container
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-panel-css.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-panel-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94ff818e01327a30c9d382df8dff6bf9fa7045875a9a7c3189b04a66c5ff7361
products:
  - Experiences
---

# CSS Overrides Migration for the Panels Container

If you plan to continue using custom CSS overrides, migrate them forward after you update the template.

This topic identifies selector changes.

**note:** -   Use custom CSS sparingly since template updates don’t always support customizations.
-   Custom CSS is now shared across all your site pages. If you used custom CSS for Login pages, copy it and close the CSS editor. Then navigate to a non-Login page, reopen the editor, and add the custom CSS.

## Panels Container

<sfdocstbl><table>
<col>
</col>
<col>
</col>
<thead>
  <tr>
    <th>
      Previous Selector
    </th>
    <th>
      New Selector
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      <p>
        <code>.uiPanelManager2</code>
      </p>
      <p>
        <code>.onePanelManager</code>
      </p>
      <p>
        <code>.siteforcePanelManager</code>
      </p>
    </td>
    <td>
      <code>.comm-panels-container</code>
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

