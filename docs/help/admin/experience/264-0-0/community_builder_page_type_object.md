---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9d85d809e92ecdad895512685eb577f9513284f90954e5d59753c3c92932155
title: Show CRM Data in Your Aura or LWR Site Using Object Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_page_type_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_page_type_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3d708cca7fcdfef9eac4b76b7dacc32fcf62c7f2849f65a854d133d749802ed
description: In Aura and LWR sites, you can use object pages to show CRM data. Object pages include a record detail page, a record list page, and a related list page. Each page provides different views and details about object data.
products:
  - Experiences
release: "264"
---
# Show CRM Data in Your Aura or LWR Site Using Object Pages

In Aura and LWR sites, you can use object pages to show CRM data. Object pages include a record detail page, a record list page, and a related list page. Each page provides different views and details about object data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR and Aura sites</a></td></tr></tbody></table>

Create and assign an object page for every object that you share on your site. If you don’t assign an object page, users land on a generic object page when they click a link to CRM data on your site.

The three standard object pages are:

- Record Detail: This page shows details about an individual record for your object.
- Record List: This page shows the list of records for the object.
- Related Record List: This page shows a list of records for an object related to the primary object. For example, the related record list page for the Account object contains records for the Contact object.

To customize object pages in Aura sites, you can use several components, including [Record Banner](https://help.salesforce.com/s/articleView?id=experience.rss_record_headline.htm&release=264.0.0&type=5 "The Record Banner component shows the record name, key record highlights, and action buttons that allow users to edit or delete the record."), [Record Detail](https://help.salesforce.com/s/articleView?id=experience.rss_record_detail.htm&release=264.0.0&type=5 "Add the Record Detail component to a record detail or a custom page to show record information stored in Salesforce. This component is a great way to share information with site members who need it most, such as partners."), [Record Information Tabs](https://help.salesforce.com/s/articleView?id=experience.rss_record_information.htm&release=264.0.0&type=5 "The Record Information Tabs component allows the user to display record information using tabs for Record Details, Related Records, Feed, and Activity Timeline."), [Record List](https://help.salesforce.com/s/articleView?id=experience.rss_record_list_view.htm&release=264.0.0&type=5 "The Record List component shows a list of records on the Record List page. Users can view records, switch between record list views, and create records directly from the list view. If a user has no access to a particular list view, they see the Recently Used list view instead."), and [Record Related List](https://help.salesforce.com/s/articleView?id=experience.rss_record_related_list.htm&release=264.0.0&type=5 "The Record Related List component shows a list of all records that are related to a record. For example, if you’re looking at an account, you can see a related list of contacts, opportunities, and activity history for that account. Use the Record Related List component on a generic Record Detail page or on a custom page to show a list of related records. Members can create records from the list and from lookups.").

To customize object pages in your LWR site, you can use the Record Detail (Beta) component.