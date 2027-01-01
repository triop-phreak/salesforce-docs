---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0dd1e666ee3dd682b3c8317fe020ee80889bd70cf21c15097e83e5ef13b5bb0
title: Installing Enablement Programs from Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 766050385a8b372798b0929947ba234821cdd27f5d3ae321209e0e2b21523518
description: Quickly bring programs to life in minutes by installing programs and all their dependencies, including measures and exercise content, from second-generation managed packages.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Installing Enablement Programs from Managed Packages

Quickly bring programs to life in minutes by installing programs and all their dependencies, including measures and exercise content, from second-generation managed packages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

## Installed Components

After you install the package, these packaged records become available, but you have only limited permission to modify these files.

 
| Records | What You Can Do |
| --- | --- |
| Programs | Edit, change status, and delete |
| Measures | Change status only |
| Digital Experiences content | Change status only |

If a packaged program includes custom exercise types, the package also installs custom fields on the standard Learning Item object, custom objects, Apex classes, and Lightning web components. The package also installs Learning Item Type and Enablement Program Task Subcategory records, but these records are managed and only the package owner can modify them.

If a packaged program contains a Feedback Request exercise that uses peer and manager feedback, make sure to include the assessment survey in the package.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/images/icon_important.png)

Important Packaged programs don’t support Feedback Request exercises that use Einstein Coach.

## Receiving Updates to Programs Installed from a Package

If a package owner wants to release a new version of the package, they can upgrade program dependencies including measures, Digital Experiences content, and custom exercise components. But, you can’t receive updates for the program itself. Instead, package owners must clone a program that they previously packaged and create a version of the package that includes the cloned program.

When you install the new version of the package, both the previous and the new packaged program are available. Start using the new program included in the new package version, and discontinue the program that you had previously installed.

If the package owner deletes a program in a new version of the package, the program remains available after you install the new package version.

If the package owner deletes a measure or Digital Experiences content in a new version of the package, those records are removed after you install the new package version.

If the package owner deletes a custom exercise in a new version of the package, the custom exercise’s components remain available after you install the new package version. The components are no longer managed and you can edit or delete them.

## Uninstalling Packaged Programs

To uninstall a managed package that installed a program, first deactivate the dependencies and delete the program. See [Uninstall Packaged Enablement Programs and Dependencies](https://help.salesforce.com/s/articleView?id=sales.enablement_package_uninstall.htm&release=264.0.0&type=5 "To remove Enablement programs and all dependencies that were installed from a managed package, first deactivate the dependencies and delete the program. Then uninstall the managed package.").

Uninstalling the managed package removes all the program’s dependencies that were included in the package, including measures and content. If a packaged measure references a custom object or field, uninstalling the package also uninstalls the custom object or field.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/images/icon_warning.png)

Warning Take care when creating other measures outside of a package that reference a custom object or field installed from a package. Uninstalling the package also uninstalls the custom object or field and breaks the unpackaged measures.

#### See Also

- [Considerations for Creating and Editing Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_considerations.htm&release=264.0.0&type=5 "Work with your business operations expert and other Enablement team members to carefully identify the objects and fields you want to use for tracking job-related activity. Before you start creating or editing measures, review how you can safely modify prebuilt measures or measures that are already used in published programs. See how you can preview measures, handle invalid measures, and create more elaborate measures using related and custom objects.")
- [Managing Assessment Surveys for Feedback Request Exercises](https://help.salesforce.com/s/articleView?id=sales.enablement_feedback_request_parent.htm&release=264.0.0&type=5 "For sales programs in Lightning Experience, Enablement users can submit a link to content that they want reviewed and select peers, managers, or other sales leaders to provide feedback. For example, a sales rep records themselves practicing their pitch, uploads the recording to a video platform, and then invites experienced sales leaders to give feedback. Feedback Request exercises for peer and manager feedback use assessment surveys, which include rating and short text questions for the reviewers to complete. After the reviewers provide their feedback, Enablement users can view the feedback in the Guidance Center. Enablement admins can use feedback response analytics to gain insight about users’ behavioral changes as they progress through a program.")
- [_Object Reference for the Salesforce Platform_: LearningItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_learningitem.htm)
- [_Object Reference for the Salesforce Platform_: LearningItemType](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_learningitemtype.htm)
- [_Object Reference for the Salesforce Platform_: EnblProgramTaskSubCategory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_enblprogramtasksubcategory.htm)
- [_Sales Programs and Partner Tracks with Enablement Developer Guide_: Migrate Programs and Their Dependencies Between Orgs](https://developer.salesforce.com/docs/sales/enablement/guide/enablement-migrate.html)