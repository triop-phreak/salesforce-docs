---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8b2ee89efb5d999b483d1d6825b7c586b860115363b8dd47d4b70106fa96a87
title: Briefcase Builder and Packaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/briefcase_builder_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f36e69b87b90fa85e5b07efe5d8d22c174c66f1392d236cb02af1ef9fbd982ea
description: Install and manage packages containing briefcases.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Briefcase Builder and Packaging

Install and manage packages containing briefcases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Consuming Briefcase Builder Packages

For briefcases that you install, upgrade, or uninstall from a package, keep these considerations in mind.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d672e68">Feature</th>
          <th class="slds-cell-wrap" scope="col" id="d672e71">Supported Behavior</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Feature" headers="d672e68">Activate and Deactivate Briefcase </td>
          <td class="slds-cell-wrap" data-label="Supported Behavior" headers="d672e71">Admin can activate or deactivate a briefcase installed from a managed
            package.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Feature" headers="d672e68">Related Record Priming (RRP) </td>
          <td class="slds-cell-wrap" data-label="Supported Behavior" headers="d672e71">
            <p>Briefcase Builder packaging now supports RRP.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Feature" headers="d672e68">Briefcase Rules</td>
          <td class="slds-cell-wrap" data-label="Supported Behavior" headers="d672e71">Briefcase rules can’t be modified in a briefcase installed from a managed
            package.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Feature" headers="d672e68">Selected Apps (also called Connected Apps)</td>
          <td class="slds-cell-wrap" data-label="Supported Behavior" headers="d672e71">Selected apps aren’t retained when a briefcase is packaged and distributed across
            orgs.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Feature" headers="d672e68">Assignment Users and Groups</td>
          <td class="slds-cell-wrap" data-label="Supported Behavior" headers="d672e71">User or group assignments aren’t retained when a briefcase is packaged and
            distributed across orgs.</td>
        </tr>
      </tbody></table>

- The only way to delete a briefcase installed from a managed package is to uninstall the entire package.
- You can have no more than 5 active briefcases for a total of 10 briefcases, or the package fails to install.
- Automatic renaming: Briefcase Builder doesn’t support resolving naming conflicts during an unmanaged install.
- Filters: If you use specific Custom Object IDs for filtering, you can’t successfully create a package.