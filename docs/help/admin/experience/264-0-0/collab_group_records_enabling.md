---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8def3ab2b360cc4f07201e9699f325b5d2d17e460fd9a9597b0678a0fbf42d72
title: Enable Records in Chatter Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_group_records_enabling.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_group_records_enabling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e19e7ec4d6f41ca1b6a95fc5f0dee2f45fad07e0ad1a55ca31285fa9dff0991
description: By default, records are allowed in groups. But you can also customize the group publisher to include the Add Record action, so users can add records to groups.
products:
  - Experiences
release: "264"
---
# Enable Records in Chatter Groups

By default, records are allowed in groups. But you can also customize the group publisher to include the Add Record action, so users can add records to groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The Add Record action on the group publisher lets users add records to groups. Users can add account, contact, lead, opportunity, contract, campaign, case, and custom object records. The **Add Record** action isn’t available by default. But you can configure the group publisher to include it.

Consider also customizing object layouts to include the Groups related list on record detail pages. The Groups related list shows users the list of groups that are associated with the record. Customize the layout of all the standard and custom objects in your organization that support group-record relationships.

If you don’t want users to add records to groups, enter Chatter in the Quick Find box in Setup, then select Chatter Settings, and deselect **Allow records in groups in the Groups** section. Disabling the feature hides the Group Records list on the group detail page and the **Add Record** action in the group publisher.

For custom objects, you can choose which record types users can add to groups. For each custom object that you want to manage, go to the custom object detail page and, under Optional Features, select **Allow in Chatter Groups**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note Custom object records added to a group before Summer ’15, when selecting record types was added, continue to appear in the Group Records list. Be sure to enable this feature for each existing custom object that you want to allow in groups.

#### See Also

- [Customize the Chatter Group Layout and Publisher](https://help.salesforce.com/s/articleView?id=experience.collab_group_layout_customize.htm&release=264.0.0&type=5 "Add and remove fields, buttons, look-ups, and related lists to change the layout of groups.")