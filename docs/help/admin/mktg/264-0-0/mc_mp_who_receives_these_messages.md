---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03cae88f8e0ad6d72561e4f812a0dde27176e5e3ef8e48cd2f673777a162449b
title: Who Receives These MobilePush Messages?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_who_receives_these_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_who_receives_these_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f270d86ea369f347a3e76df9aae832507e7780ec0124626951512afe92fc911
description: If contacts in MobilePush meet certain conditions, they receive push notifications .=
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Who Receives These MobilePush Messages?

If contacts in MobilePush meet certain conditions, they receive push notifications .=

- At least one device for the contact matches filtered list values including any applicable tags
- Contact’s status is Active in Marketing Cloud Engagement
- Contact enabled notifications in the app on their device
- Contact opted to receive notifications for preferences on that mobile device

Review these example cases on how the MobilePush makes an API call using the hiking tag to reach subscribers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d23919e65">Device</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d23919e68">Subscriber</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d23919e71">Opted In</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d23919e74">Status</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d23919e77">Notifications</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d23919e81">Tags</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d23919e84">Will Receive?</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Device" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e65 ">Tablet 1</td>

          <td data-label="Subscriber" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e68 ">john@example.com</td>

          <td data-label="Opted In" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e71 ">Yes</td>

          <td data-label="Status" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e74 ">Active</td>

          <td data-label="Notifications" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e77 ">Enabled</td>

          <td data-label="Tags" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e81 ">
            <ul>
              <li>Hiking</li>

              <li>Boating</li>

              <li>Fishing</li>

            </ul>
          </td>

          <td data-label="Will Receive?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e84 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Device" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e65 ">Phone 1</td>

          <td data-label="Subscriber" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e68 ">john@example.com</td>

          <td data-label="Opted In" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e71 ">Yes</td>

          <td data-label="Status" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e74 ">Active</td>

          <td data-label="Notifications" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e77 ">Enabled</td>

          <td data-label="Tags" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e81 ">
            <ul>
              <li>Boating</li>

              <li>Fishing</li>

            </ul>
          </td>

          <td data-label="Will Receive?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e84 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Device" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e65 ">Tablet 2</td>

          <td data-label="Subscriber" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e68 ">angela@example.com</td>

          <td data-label="Opted In" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e71 ">Yes</td>

          <td data-label="Status" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e74 ">Active</td>

          <td data-label="Notifications" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e77 ">Enabled</td>

          <td data-label="Tags" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e81 ">
            <ul>
              <li>Hiking</li>

            </ul>
          </td>

          <td data-label="Will Receive?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e84 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Device" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e65 ">Phone 2</td>

          <td data-label="Subscriber" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e68 ">angela@example.com</td>

          <td data-label="Opted In" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e71 ">No</td>

          <td data-label="Status" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e74 ">Deleted</td>

          <td data-label="Notifications" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e77 ">Disabled</td>

          <td data-label="Tags" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e81 ">
            <ul>
              <li>Hiking</li>

            </ul>
          </td>

          <td data-label="Will Receive?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d23919e84 ">No</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Who Receives Your Push Notification](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_who_receives_your_message.htm&release=264.0.0&type=5 "Learn how MobilePush determines which devices to send to.")