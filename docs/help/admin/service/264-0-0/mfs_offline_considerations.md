---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15402946ab1b401a2dd2736440243f18597add393db9d30bc7c18ce95706f0aa
title: Offline Considerations in the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_offline_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_offline_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c778ddc80d5dbeb0ff71e9452fb6e8725e1db8c0d6d22b6b456ff96ccf61482
description: Your field service workers’ productivity doesn't have to stop when there's no connectivity. Learn how to use the Field Service mobile app when offline.
products:
  - Field Service
release: "264"
---
# Offline Considerations in the Field Service Mobile App

Your field service workers’ productivity doesn't have to stop when there's no connectivity. Learn how to use the Field Service mobile app when offline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

The Field Service mobile app can work effectively when offline. You may notice some slight differences. For example, when you create an object offline, it doesn’t display fully until your device syncs with the server.

The following topics describe how to prepare the mobile app for offline use, and what features work differently when offline.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88127e82">Topic</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88127e85">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d88127e82 ">Offline Priming</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88127e85 ">Before using the app offline, sync the app while online. To learn more, see <a href="https://help.salesforce.com/s/articleView?id=service.mfs_offline_parent.htm&amp;release=264.0.0&amp;type=5" title="Equip your workforce with the Field Service mobile app’s offline capability so that they can complete tasks regardless of network availability.">Offline Priming</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d88127e82 ">Initial Field Values</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88127e85 ">The initial values shown in a field can be different when offline. To learn more, see
            <a href="https://help.salesforce.com/s/articleView?id=service.mfs_field_values.htm&amp;release=264.0.0&amp;type=5" title="The initial value shown in a field when running a quick action depends on several factors.">Initial Field Values</a>.
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d88127e82 ">Flows</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88127e85 ">Flows cannot retrieve additional information beyond what’s available in the cache.
            Offline execution may prevent some lookups from returning all the expected information. You
            can encounter an error in this situation.</td>

        </tr>
        <tr class="">
          <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d88127e82 ">Date/Time </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88127e85 ">
            <ul>
              <li>Date/Time fields sync to the server when the app comes back online. The date and time
                does not reflect the date and time when the record was created and/or updated.</li>

              <li>To reflect the actual creation or updated date and time, contact Field Service Support
                to enable the option Accurate Record Dates for Offline for your org. </li>

              <li>If you use the 'NOW()' function with your Date/Time fields, the value still reflects the
                date and time the record synced to the server instead of the current date and time.</li>

              <li>To keep the offline date/time value when a service appointment record is updated on the
                app, save the LastModifiedDate value to another date/time field in the same service
                appointment record. </li>

              <li>The Date column in the service appointment History tab does not reflect the offline
                date/time that update was made on the&nbsp;app&nbsp;if a consecutive update is triggered. To retain
                the offline date/time value&nbsp;in such a case, save the LastModifiedDate value of that service
                appointment record to another date/time field in the same service appointment record.</li>

              <li>When the backdating date/time values feature is changed in Field Service mobile
                settings, logged in users can either clear metadata or log out and back in to
                apply the changes. If backdating is enabled: Offline create/update actions
                (mutations) by users logged in before the change can have inaccurate offline
                datetimes on their records. Mutations can include flows, quick actions, LWCs,
                record edits, mobile extensions, and other methods that create or update
                Salesforce records. If backdating is disabled: Offline create/update actions
                (mutations) by users logged in before the change causes errors. The server rejects
                them. </li>

              <li>If the device clock is out of sync and set to a future time, users may see
                errors such as "CreatedDate in future" or "LastModifiedDate in future" when
                offline records sync to the server. To resolve these errors, correct the device
                time, disable Audit Fields permissions for the affected objects, or contact Field
                Service Support to enable the FieldServicePerm02 permission.</li>

              <li>When the FieldServicePerm02 permission is enabled, future date and time values
                from offline records are automatically overwritten with the current server time
                when syncing.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d88127e82 ">Search Results</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88127e85 ">To access search results offline with Briefcase, first search when online to cache
            records.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Work with Offline Priming in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_offline_parent.htm&release=264.0.0&type=5 "Equip your workforce with the Field Service mobile app’s offline capability so that they can complete tasks regardless of network availability.")
- [Initial Field Values in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_field_values.htm&release=264.0.0&type=5 "The initial value shown in a field when running a quick action depends on several factors.")