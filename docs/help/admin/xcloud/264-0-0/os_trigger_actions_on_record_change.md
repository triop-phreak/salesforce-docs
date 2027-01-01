---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 738628b0cd46bf99bcd82023f0cc10da127da3d0cc900127722fce6891907c50
title: Trigger Actions on Record Change (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_trigger_actions_on_record_change.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_trigger_actions_on_record_change.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 477e5c43845dac6006bb412b88c02e1a09627f6a4574dc8459c1bf05178cdfd0
description: For the managed package runtime, from an Event Listener, enable a Flexcard to listen for changes on a record the Flexcard is on, then trigger actions.
products:
  - Omnistudio
release: "264"
---
# Trigger Actions on Record Change (Managed Package)

For the managed package runtime, from an Event Listener, enable a Flexcard to listen for changes on a record the Flexcard is on, then trigger actions.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44467e46">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e46 ">
              <p style="margin-bottom:0;">Available beginning Spring '22.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Flexcards home tab, click a version of a Flexcard to open the designer. Or create a new Flexcard. See [Create a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, configure basic settings and data source options when creating a Flexcard in the Flexcard Designer. After creating a Flexcard you can update additional options and start building your user experience.").
2. In the Setup panel, click **\+ Add New** in the **Event Listener** section.
3. Select Record Change from the **Event Type** dropdown.
4. In **RecordId**, enter the record Id to listen for. The Id must be on the same page of the Flexcard. Enter {recordId} or manually enter a record Id.
5. Select the record type from the **SObjects** dropdown.
6. (Optional) **Fields** dropdown in the future will enable you to copy field values onto the card when the record changes.
7. To configure one or more actions from the **Actions** section, see [Flexcards Actions Reference (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_actions_reference.htm&release=264.0.0&type=5 "For the managed package runtime, select from multiple ways to execute an action from a Flexcard. Create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.").
8. Click **Save**.