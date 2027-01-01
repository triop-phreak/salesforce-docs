---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d3289022aadfb741b3d1988748e6bb1d574850e8920a65f798eb6b8624dd0b9
title: Considerations and Guidelines for Creating Paths
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/path_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.path_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a25797de144932203475739d357208ab1a0cd2ffb7a201171731c16c100708f
description: Before creating paths for your users, review the considerations and guidelines for paths.
products:
  - Sales Cloud
release: "264"
---
# Considerations and Guidelines for Creating Paths

Before creating paths for your users, review the considerations and guidelines for paths.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Packages, Key Fields, and Guidance for Success

- When you configure key fields and success guidance in a path, kanban views configured for the same object, record type, and picklist also show the information.
- Each object can have one path per record type. There is no limit to the number of paths that you can create per org.
- If your org has a large combination of objects, record types, and picklists, path creation can take a couple of minutes.
- To translate Guidance for Success content, use the Path Step Rich Text component in Translation Workbench.
- You can’t include images in path packages.
- You can’t package custom values in standard picklist fields on paths.
- Path appears for records where the running user has permission to view the record, record type, and all fields used in the path.

## Celebrations (Confetti Animations)

- When you configure celebrations in a path, the confetti animation is also triggered in kanban views configured for the same object, record type, and picklist.
- Celebrations don’t work on the lead status Converted.
- Celebrations don’t support field values with a comma in the API name. Delete the comma from the API name or re-create the value. A comma in the _label_ for a field value is OK.

## Editing and Validation

- The record type and owner fields aren’t editable in the Key Fields panel. To transfer ownership, users must use the Details tab. To change the record type, they must use the Change Record Type action.
- If a path exists for a record type that you delete, the path is also deleted.
- You can’t use the page layout to require different fields in different steps. However, you can set up validation rules based on a path step.
- Validation messages appear as page-level messages even if you configure the rules to show them near the fields.
- If the Opportunity Stage field is in use in field dependencies, all Stage values are shown when selecting the last stage Closed, instead of showing only Closed/Won and Closed/Lost options.
- When you add a Path component to a dynamic form, a field’s configuration on the page layout overrides the UI Behavior value selected for it on the dynamic form. For example, Opportunity Information Description is set as required on the Opportunity page layout but has a UI Behavior value of None on the dynamic form. The Path component treats the Opportunity Information Description field as required.

#### See Also

- [Create a Path](https://help.salesforce.com/s/articleView?id=sales.path_create.htm&release=264.0.0&type=5 "Create one path for each available combination of object, picklist, and record type for supported objects. And help your teams celebrate their successes by tossing virtual confetti when reps reach designated path steps.")
- [Considerations for Using Kanban Views](https://help.salesforce.com/s/articleView?id=xcloud.kanban_considerations.htm&type=5&language=en_US)
- [Considerations and Guidelines for Administering Kanban](https://help.salesforce.com/s/articleView?id=xcloud.kanban_considerations_admin.htm&type=5&language=en_US)
- [Metadata Available for Translation](https://help.salesforce.com/s/articleView?id=platform.translatable_customizations.htm&type=5&language=en_US)