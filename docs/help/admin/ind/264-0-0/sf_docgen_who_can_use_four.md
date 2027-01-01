---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4325fdc812d71498eb5298a8e807a5b42ff9368b99b895067e77043066dd5233
title: Personas and Permission Set Licenses for Salesforce Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_who_can_use_four.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_who_can_use_four.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6aead1b1c3ccb46d9eb7acfa7fabb377be1796f4e67b958198b8a52f41d3dba0
description: Multiple users can leverage Salesforce Document Generation, depending on their roles and the specific features being used. Permission set licenses give users incremental access to features that aren't included in their user licenses. Users can be assigned any number of permission set licenses. Personas define what different types of users can do with Salesforce Document Generation. Each persona is mapped to specific responsibilities and permission sets that determine the level of access a user has.
products:
  - Salesforce Document Generation
release: "264"
---
# Personas and Permission Set Licenses for Salesforce Document Generation

Multiple users can leverage Salesforce Document Generation, depending on their roles and the specific features being used. Permission set licenses give users incremental access to features that aren't included in their user licenses. Users can be assigned any number of permission set licenses. Personas define what different types of users can do with Salesforce Document Generation. Each persona is mapped to specific responsibilities and permission sets that determine the level of access a user has.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- DocGen Designer: Responsible for creating and managing document templates. They typically require the DocGen Designer permission set.
- DocGen User: Users who generate documents using the document templates. They need appropriate runtime permissions and may have the DocGen User permission set.
- DocGen Runtime Community User: Digital Experience users who generate documents on Digital Experience sites.

Platform Licenses  
| Platform License | Description |
| --- | --- |
| DocGen | Enables Document Generation features in the org. |

## Create Users and Profiles

To begin, create users for Salesforce Document Generation. Then assign users the appropriate permission sets. To help you plan, refer to the personas table. When you create a user, you must also assign a profile. Profiles define default settings for users. Some organizations create their own profiles, while others choose to use profiles included with Salesforce. Remember, users can have only one profile, but can have many permission sets assigned to them.

Before you being creating users and profiles, and assigning them, we recommend checking out these resources.

- [View and Manage Users](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm&type=5&language=en_US)
- [Create or Clone Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&type=5&language=en_US)
- [View and Manage Your Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_view.htm&type=5&language=en_US)

## Salesforce Document Generation licenses

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16842e145">Persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16842e148">AddOn License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16842e151">Permission Set License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16842e154">Included Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16842e157">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d16842e145 ">
              <ul>
                <li>DocGen Designer</li>

                <li>DocGen User</li>

              </ul>
            </td>

            <td data-label="AddOn License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16842e148 ">DocGenPlus </td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16842e151 ">DocGen Designer</td>

            <td data-label="Included Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d16842e154 ">
              <ul>
                <li>DocGen Designer</li>

                <li>
                  <p>DocGen User</p>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16842e157 ">
              <p>Provides metered access to document generation. The Add-On includes 10,000 DocGen
                Designer Permission Set Licenses (PSLs). See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_docgen_metered_addon_license.htm&amp;release=264.0.0&amp;type=5" title="The DocGenPlus add-on license supports usage-based document generation for standalone Sales Cloud, Service Cloud, and Field Services offerings. The usage-based licensing applies to customers who purchased Revenue Events Starter Pack SKU starting in Winter ‘26. For every document generation request, one Revenue Event is consumed.">DocGenPlus Add-On Licenses for Salesforce Document Generation</a></p>
              <ul>
                <li>DocGen Designer allows designers to create document templates, and generate
                  documents.</li>

                <li>DocGen User allows users to generate documents.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d16842e145 ">
              <ul>
                <li>DocGen Designer</li>

                <li>DocGen User</li>

              </ul>
            </td>

            <td data-label="AddOn License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16842e148 ">DocGenDesigner </td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16842e151 ">DocGen Designer</td>

            <td data-label="Included Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d16842e154 ">
              <ul>
                <li>DocGen Designer</li>

                <li>
                  <p>DocGen User</p>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16842e157 ">
              <ul>
                <li>DocGen Designer allows designers to create document templates and generate
                  documents.</li>

                <li>DocGen User allows users to generate documents.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d16842e145 ">DocGen Community User</td>

            <td data-label="AddOn License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16842e148 ">DocGenRuntimeCC</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16842e151 ">DocGen Runtime for Community Users</td>

            <td data-label="Included Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d16842e154 ">DocGen Runtime Community User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16842e157 ">
              <p>Allows digital experience users to generate documents in Digital Experience
                sites.</p>
              <p>For new customers, starting in Winter ’26, the DocGenRuntimeCC add-on is no longer
                required to enable document generation for community users. DocGen Runtime Community access
                is included in the base Partner Community, Customer Community, and Customer Community Plus
                licenses. This is applicable to customers purchasing non-industry SKUs such as Revenue
                Cloud Add-On (RCA). For industry cloud SKUs where the DocGenRuntimeCC add-on is already
                bundled, access continues as before. The update simplifies setup and removes the need for a
                separate community add-on SKU for new customers. </p>
              <p style="margin-bottom:0;">With the introduction of Context
                Services in DocGen, the dependency on Omnistudio license becomes optional.</p>
              <p style="margin-bottom:0;">For existing
                customers, orgs that already provisioned the DocGenRuntimeCC add-on continue to retain full
                access. License remain valid, and community users can generate documents without any change
                to their current setup.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Additional Notes

DocGen access updates for Digital Experience users starting Winter ’26.

- Partner Community, Customer Community, and Customer Community Plus base licenses now include DocGen access. No separate community add-on SKUs are required for RCA and other non-industry SKUs.
- Existing Salesforce DocGen customers with Partner Community or Customer Community Plus Industry add-on SKUs retain full entitlements.
- Context Services support removes the hard dependency on Omnistudio for document generation. An Omnistudio license can still be used if already provisioned.

- **[DocGenPlus Add-On Licenses for Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_metered_addon_license.htm&release=264.0.0&type=5)**  
    The DocGenPlus add-on license supports usage-based document generation for standalone Sales Cloud, Service Cloud, and Field Services offerings. The usage-based licensing applies to customers who purchased Revenue Events Starter Pack SKU starting in Winter ‘26. For every document generation request, one Revenue Event is consumed.