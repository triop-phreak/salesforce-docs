---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf490432a2bc09a9312a7e59cb1f0ec2d90cb8b965f2b4060365b4f08dd31bf9
title: View Installed Package Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/distribution_package_detail.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.distribution_package_detail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 084d8dc6e19e3ed3a4f398f034a81b8fe696d61a13fd5bf15976a6f7987efead
description: View key details about a package installed from AppExchange, such as the number of custom apps, tabs, and objects that it uses. You can also assign licenses to users, uninstall the package, and purchase the package.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# View Installed Package Details

View key details about a package installed from AppExchange, such as the number of custom apps, tabs, and objects that it uses. You can also assign licenses to users, uninstall the package, and purchase the package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194939e81">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e81 ">To uninstall packages:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e81 ">Download AppExchange Packages</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e81 ">To manage licenses for an installed package:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e81 ">Manage Package Licenses</td>

        </tr>
      </tbody>
    </table>

To access the package detail page, from Setup, enter Installed Packages in the Quick Find box, select **Installed Packages**, and then click the name of the package that you want to view.

From this page, you can:

- Click **Uninstall** to remove the package and all its components from your Salesforce organization.
- Click **Manage Licenses** to assign available licenses to users in your organization. You can’t assign licenses in Lightning Experience. If you need to assign a license, switch to Salesforce Classic.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note If you purchased a site license or if the managed package isn’t licensed, Salesforce assigns licenses to all your users and you can’t manage licenses. Your users can use the package as long as they have the appropriate permissions.
- Optionally, click **View Dependencies** and review a list of components that rely on other components, permissions, or preferences within the package.

## Viewing Installed Packages

The installed package page lists the following package attributes (in alphabetical order):

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194939e168">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194939e171">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">Action</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 ">
              <p>Can be one of two options:</p>
              <ul>
                <li><strong class="uicontrol">Uninstall</strong></li>

                <li><strong class="uicontrol">Manage Licenses</strong></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">Allowed Licenses</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 ">The total number of licenses you purchased for this package. The value is
              ”Unlimited” if you have a site license for this package. This field is only
              displayed if the package is managed and licensed.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">Apps</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 ">The number of custom apps in the package.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">Description</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 ">A detailed description of the package.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">Expiration Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 ">The date that this license expires, based on your terms and conditions. The
              expiration date is ”Does Not Expire” if the package never expires. This field is
              displayed only if the package is managed and licensed.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">External Client Apps</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 ">A list of the external client apps that can have access to a user's Salesforce
              data after the user and the app have been verified. </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">Installed Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 ">The date of the package installation.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">Limits</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 ">If checked, the package’s custom apps, tabs, and objects count toward your
              organization’s limits.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">Namespace</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 ">The 1- to 15-character alphanumeric identifier that distinguishes a package and
              its contents from packages of other developers on AppExchange.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">Objects</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 ">The number of custom objects in the package.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">Package Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 ">The name of the package, given by the publisher.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">Publisher</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 ">The publisher of an AppExchange listing is the Salesforce user or organization
              that published the listing. This field is only displayed if the package is managed
              and licensed.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">Status</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 ">
              <p>The state of a package. Available values include:</p>
              <ul>
                <li>Trial</li>

                <li>Active</li>

                <li>Suspended</li>

                <li>Expired</li>

                <li>Free</li>

              </ul>
              <p style="margin-bottom:0;">This field is only displayed if the package is managed and licensed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">Tabs</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 ">The number of custom tabs in the package.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">Used Licenses</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 ">The total number of licenses that are already assigned to users. This field is
              only displayed if the package is managed and licensed.</td>

          </tr>
          <tr class="" id="distribution_package_detail__VersionNameRow">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e168 ">
              <samp class="parmname">Version Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e171 "> The version name for this package version. The version name is the marketing
              name for a specific release of a package. It’s more descriptive than the Version
              Number. </td>

          </tr>
        </tbody>
      </table>

## Viewing Package Details

The installed package detail page lists the following package attributes (in alphabetical order):

 
| Attribute | Description |
| --- | --- |
| Apps | The number of custom apps in the package. |
| Description | A detailed description of the package. |
| First Installed Version Number | The first installed version of the package in your organization. This field is only displayed for managed packages. You can reference this version and any subsequent package versions that you’ve installed. If you ever report an issue with a managed package, include the version number in this field when communicating with the publisher. |
| Installed By | The name of the user that installed this package in your organization. |
| Limits | If checked, the package’s custom apps, tabs, and objects count toward your organization’s limits. |
| Modified By | The name of the last user to modify this package, including the date and time. |
| Namespace | The 1- to 15-character alphanumeric identifier that distinguishes a package and its contents from packages of other developers on AppExchange. |
| Objects | The number of custom objects in the package. |
| Package Name | The name of the package, given by the publisher. |
| Package Type | Indicates whether the package is managed or unmanaged. |
| Post Install Instructions | A link to information on configuring the package after it’s installed. As a best practice, the link points to an external URL, so you can update the information independently of the package. |
| Publisher | The publisher of an AppExchange listing is the Salesforce user or organization that published the listing. This field is only displayed if the package is managed and licensed. |
| Release Notes | A link to release notes for the package. As a best practice, link to an external URL, so you can make the information available before the release and update it independently of the package. |
| Tabs | The number of custom tabs in the package. |
| Version Name | The version name for this package version. The version name is the marketing name for a specific release of a package. It’s more descriptive than the Version Number. |
| Version Number | The version number for the latest installed package version. The format is majorNumber.minorNumber.patchNumber, such as 2.1.3. The version number represents a release of a package. The Version Name is a more descriptive name for the release. The patchNumber is generated only when you create a patch. If there’s no patchNumber, it’s assumed to be zero (0). |

## Unused Components

You can see a list of components deleted by the developer in the current version of the package. If this field is part of a managed package, it’s no longer in use and is safe to delete unless you’ve used it in custom integrations. Before deleting a custom field, you can keep a record of the data from Setup by entering Data Export in the Quick Find box, then selecting **Data Export**. After you've deleted an unused component, it appears in this list for 15 days. During that time, you can either undelete it to restore the field and all data stored in it, or delete the field permanently. When you undelete a field, some properties on the field are lost or changed. After 15 days, the field and its data are permanently deleted.

If you uninstall the package, any unused components are deleted.

The following component information is displayed (in alphabetical order):

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194939e676">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194939e679">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e676 ">
              <samp class="parmname">Action</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e679 ">
              <p>Can be one of two options:</p>
              <ul>
                <li><strong class="uicontrol">Undelete</strong></li>
                <li><strong class="uicontrol">Delete</strong></li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e676 ">
              <samp class="parmname">Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e679 ">Displays the name of the component.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e676 ">
              <samp class="parmname">Parent Object</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e679 ">Displays the name of the parent object the component is associated with. For
              example, a custom object is the parent of a custom field.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e676 ">
              <samp class="parmname">Type</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e679 ">Displays the type of component.</td>

          </tr>
        </tbody>
      </table>

## Package Components

You can see a list of the components included in the installed package. The following component information is displayed (in alphabetical order):

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194939e765">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194939e768">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e765 ">
              <samp class="parmname">Action</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e768 ">
              <p>Can be one of two options:</p>
              <ul>
                <li><strong class="uicontrol">Undelete</strong></li>
                <li><strong class="uicontrol">Delete</strong></li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e765 ">
              <samp class="parmname">Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e768 ">Displays the name of the component.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e765 ">
              <samp class="parmname">Parent Object</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e768 ">Displays the name of the parent object the component is associated with. For
              example, a custom object is the parent of a custom field.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e765 ">
              <samp class="parmname">Type</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194939e768 ">Displays the type of component.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Import Package Data After Uninstalling a Package](https://help.salesforce.com/s/articleView?id=xcloud.distribution_reimport_package_data.htm&release=264.0.0&type=5 "When you uninstall a package, Salesforce automatically creates an export file containing the package data as well as any associated notes and attachments. If you choose to install the package again, you can import this data.")
- [Manage Installed Packages](https://help.salesforce.com/s/articleView?id=xcloud.distribution_managing_packages.htm&release=264.0.0&type=5 "Manage packages installed in your Salesforce org, including assigning licenses to users, uninstalling packages, and exporting package data.")