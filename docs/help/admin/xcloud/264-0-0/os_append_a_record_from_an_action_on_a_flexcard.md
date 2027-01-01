---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdefcdcd8aee8d631eed4661380ae37def8635e362606e544d40c14289c2ed4f
title: Append a Record from an Action on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_append_a_record_from_an_action_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_append_a_record_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd68e66dfef9c78a7bb1c9d3646c12ee94028a49304a8e933756b5c1df31c867
description: For the managed package runtime, reduce the time to render a large list of records using the Append Record action. Instead of using the Update Datasource action to update a record, which renders the whole card again, use Append Record to add additional data tp the end of the record.
products:
  - Omnistudio
release: "264"
---
# Append a Record from an Action on a Flexcard (Managed Package)

For the managed package runtime, reduce the time to render a large list of records using the Append Record action. Instead of using the Update Datasource action to update a record, which renders the whole card again, use Append Record to add additional data tp the end of the record.

When trying to render a large list of records, use the Append Record action when your record size exceeds 10 MB or is more than 140 records. This action increases your Flexcard’s performance considerably. If you use the Update Datasource action to update a large list of records, it takes a considerable amount of time to render the whole card again.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From the Flexcard Designer, drag an **Action** element into a state.
2. Select **Card** from the **Action Type** dropdown.
3. From the **Type** dropdown, select **Append Record**.
4. Choose whether to check **Append Directly to Records**.
    - To add the new data directly to the records array, keep **Append Directly to Records** selected and enter the new data as a merge field in the **Value** field.
    - To add the data to an existing JSON node, deselect **Append Directly to Records**. In the **Key** enter the name of an existing JSON node. In the **Value** input field, enter the new data as a merge field.
5. (Optional) To configure other options common among all action properties, see [Flexcards Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_properties.htm&release=264.0.0&type=5 "For the managed package runtime, Action element properties are configurable from the Properties panel in the Flexcard Designer when you select an Action element. With the Action element, create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_example.png)

Example

Let’s say you want to enable your customer service reps to view a list of contacts for each account on a Flexcard with multiple accounts listed. On your Flexcard is a list of Accounts. Each account has an action element with two actions. The first action is a data action that fetches the contacts and saves it to the JSON node contacts. The second action is the Append Record action.In the Append Record Action, to add the new records directly to the records array, keep **Append Directly to Records** selected. In the **Value** field, enter {contacts} as the data fetched from the data action.

To save the new data to an existing JSON node, deselect **Append Directly to Records**. In the **Key** field, enter the name of a node that exists in your data JSON, such as contactslist. In the **Value** field, enter {contacts} as the data fetched from the data action.

What’s next: To style your action element, click **Style** to open the Style panel, and see [Flexcards Action Style Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_style_properties.htm&release=264.0.0&type=5 "For the managed package runtime, configure style properties specific to the Action element from the Style panel in the Flexcard Designer.").